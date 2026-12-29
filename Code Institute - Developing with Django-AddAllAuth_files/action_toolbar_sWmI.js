/**
 * Action Toolbar Component
 * Handles overflow menu and responsive behavior with an accessible disclosure dropdown.
 * With flex-wrap, items that wrap to a new line are moved into the overflow menu.
 */
(function() {
  'use strict';

  var WRAP_THRESHOLD_PX = 5;
  var MAX_PULL_TO_FIT_TRIGGER = 3; // Max items to move so the "..." trigger fits on first row (legacy behavior)
  var OVERFLOW_MAX_WIDTH_PX = 1025;

  // Tracked so document click/keydown handling can be delegated through a single
  // pair of listeners instead of one per toolbar instance (AJAX-refreshed tables
  // create many instances; per-instance document listeners are never removed).
  var instances = [];
  var documentListenersBound = false;

  // getClientRects() is empty for anything not rendered (display:none on the node
  // or an ancestor), which getBoundingClientRect can't distinguish from a real
  // element sitting at the viewport origin.
  function isRendered(node) {
    return node.getClientRects().length > 0;
  }

  // Row test by overlap, not by top edge: .action-toolbar centres its children,
  // so a shorter or taller item on the first row has a different top and would
  // read as wrapped. A wrapped item starts below the whole first row.
  function startsBelow(rect, rowRect) {
    return rect.top > rowRect.bottom - WRAP_THRESHOLD_PX;
  }

  function liveInstances() {
    instances = instances.filter(function(instance) {
      if (document.body.contains(instance.toolbar)) {
        return true;
      }
      instance.destroy();
      return false;
    });
    return instances;
  }

  function bindDocumentListenersOnce() {
    if (documentListenersBound) {
      return;
    }
    documentListenersBound = true;
    document.addEventListener('click', function(e) {
      liveInstances().forEach(function(instance) {
        instance.handleOutsideClick(e);
      });
    });
    document.addEventListener('keydown', function(e) {
      liveInstances().forEach(function(instance) {
        instance.handleKeydown(e);
      });
    });
  }

  function ActionToolbar(element) {
    if (element.__actionToolbar) {
      return;
    }
    element.__actionToolbar = this;

    this.toolbar = element;
    this.group = element.querySelector('.action-toolbar__group');
    this.overflow = element.querySelector('[data-overflow-menu]');
    this.overflowTrigger = this.overflow ? this.overflow.querySelector('button') : null;
    this.overflowMenu = this.overflow ? this.overflow.querySelector('.action-menu') : null;

    if (this.overflow && this.overflowTrigger && this.overflowMenu) {
      this.init();
    }
  }

  ActionToolbar.prototype.init = function() {
    var self = this;
    this.overflowTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      self.toggleMenu();
    });

    instances.push(this);
    bindDocumentListenersOnce();

    if (window.ResizeObserver) {
      // checkOverflow() moves items, which resizes the observed toolbar and
      // re-triggers this callback. Measuring only the width and ignoring
      // our own height changes keeps it from oscillating forever.
      this.resizeObserver = new ResizeObserver(function() {
        var width = self.toolbar.offsetWidth;
        if (width === self._lastObservedWidth) {
          return;
        }
        self._lastObservedWidth = width;
        self.scheduleCheckOverflow();
      });
      this.resizeObserver.observe(this.toolbar);
    }

    this._onWindowResize = function() {
      self.scheduleCheckOverflow();
    };
    window.addEventListener('resize', this._onWindowResize);

    // Run overflow logic after layout is ready
    this.scheduleCheckOverflow();
  };

  ActionToolbar.prototype.destroy = function() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
      this._onWindowResize = null;
    }
    if (this.toolbar) {
      this.toolbar.__actionToolbar = null;
    }
  };

  ActionToolbar.prototype.scheduleCheckOverflow = function() {
    var self = this;
    // A resize is the first event a detached toolbar still hears, so use it to
    // sweep instances whose markup was replaced since the last document event.
    liveInstances();
    if (window.requestAnimationFrame) {
      requestAnimationFrame(function() {
        self.checkOverflow();
      });
    } else {
      setTimeout(function() {
        self.checkOverflow();
      }, 0);
    }
  };

  /** Restore all items from overflow menu back into the group (for re-measure). */
  ActionToolbar.prototype.restoreItemsToGroup = function() {
    var menu = this.overflowMenu;
    var group = this.group;
    if (!menu || !group) {
      return;
    }
    // Re-insert by source position, not append: a hidden item skipped by the
    // overflow pass stays in the group, so appending would put it ahead of the
    // visible items that followed it once something later .show()s it.
    var children = Array.prototype.slice.call(menu.children);
    children.forEach(function(node) {
      node.classList.remove('action-menu__item');
      var before = null;
      for (var i = 0; i < group.children.length; i++) {
        if (group.children[i].__toolbarOrder > node.__toolbarOrder) {
          before = group.children[i];
          break;
        }
      }
      group.insertBefore(node, before);
    });
  };

  // Stamped after every restore, while the group is back in source order.
  ActionToolbar.prototype.recordSourceOrder = function() {
    var children = this.group.children;
    for (var i = 0; i < children.length; i++) {
      children[i].__toolbarOrder = i;
    }
  };

  // Detaching a focused child blurs it to <body> and re-inserting does not bring
  // focus back, so hand it to the trigger like the Escape handler does.
  ActionToolbar.prototype.teardownMenu = function() {
    var hadFocus = !this.overflowMenu.hidden &&
                   this.overflowMenu.contains(document.activeElement);
    this.restoreItemsToGroup();
    this.closeMenu();
    if (hadFocus) {
      this.overflowTrigger.focus();
    }
  };

  /** Move an item into the overflow container (appended). It keeps its own role; we don't impose menuitem semantics. */
  ActionToolbar.prototype.moveItemToMenu = function(node) {
    node.classList.add('action-menu__item');
    this.overflowMenu.appendChild(node);
  };

  /** Move a toolbar item to the overflow container as the first item (prepend). Used when pulling so the "..." trigger fits on row 1. */
  ActionToolbar.prototype.prependItemToMenu = function(node) {
    node.classList.add('action-menu__item');
    var first = this.overflowMenu.firstChild;
    this.overflowMenu.insertBefore(node, first);
  };

  /**
   * Detect which items have wrapped (second row+) and move them into the overflow menu.
   * 1) Move all wrapped items into the menu.
   * 2) If the "..." trigger is still on a new line, repeatedly move the last visible item into the menu (up to MAX_PULL_TO_FIT_TRIGGER) so the trigger fits on the first row.
   */
  ActionToolbar.prototype.checkOverflow = function() {
    if (!this.group || !this.overflowMenu || !this.overflowTrigger) {
      return;
    }

    // A skip based on the toolbar's own rendered width, not the viewport: a
    // toolbar sitting in a narrow container (.rightColumn, a <td>) can still
    // wrap on a wide viewport, since flex-wrap applies unconditionally.
    var toolbarWidth = this.toolbar.getBoundingClientRect().width;
    if (toolbarWidth > OVERFLOW_MAX_WIDTH_PX) {
      this.teardownMenu();
      this.toolbar.classList.remove('action-toolbar--has-overflow');
      return;
    }

    this.teardownMenu();
    this.recordSourceOrder();

    var groupChildren = Array.prototype.slice.call(this.group.children);
    if (groupChildren.length === 0) {
      this.toolbar.classList.remove('action-toolbar--has-overflow');
      return;
    }

    // Force reflow so getBoundingClientRect reflects current layout
    this.toolbar.offsetHeight;

    // An unrendered element measures as an all-zero rect, so a hidden first item
    // (options.add ... :hide => true emits style="display:none") would put the
    // row baseline at 0 and make every visible item look wrapped.
    var visible = groupChildren.filter(isRendered);
    if (visible.length === 0) {
      this.toolbar.classList.remove('action-toolbar--has-overflow');
      return;
    }

    var firstRect = visible[0].getBoundingClientRect();
    var hasOverflow = false;

    // 1) Move all items that wrapped to the overflow menu.
    // Measure before moving: a move reflows the row, so measuring mid-pass strands
    // an item from the middle and restore re-appends it at the end, permanently
    // reordering the DOM and the tab order.
    var firstWrapped = -1;
    for (var i = 0; i < groupChildren.length; i++) {
      var node = groupChildren[i];
      if (!isRendered(node)) {
        continue;
      }
      if (startsBelow(node.getBoundingClientRect(), firstRect)) {
        firstWrapped = i;
        break;
      }
    }

    // Wrapping follows source order, so the whole suffix belongs in the menu.
    // Hidden nodes stay put: the menu is display:none, so a later .show() on one
    // moved here would never become visible.
    if (firstWrapped !== -1) {
      var wrapped = groupChildren.splice(firstWrapped, groupChildren.length - firstWrapped);
      for (var w = 0; w < wrapped.length; w++) {
        if (isRendered(wrapped[w])) {
          this.moveItemToMenu(wrapped[w]);
        }
      }
      hasOverflow = true;
    }

    // 2) If the "..." trigger is still on a new line, pull last visible item(s) into the menu so the trigger fits on row 1 (legacy behavior).
    // The trigger's container is display:none until .action-toolbar--has-overflow is
    // set, and a hidden element measures as all zeros -- so reveal it before measuring,
    // then drop the class again below if nothing ended up in the menu.
    this.toolbar.classList.add('action-toolbar--has-overflow');
    this.toolbar.offsetHeight;

    var pullCount = 0;
    while (pullCount < MAX_PULL_TO_FIT_TRIGGER) {
      var stillVisible = Array.prototype.filter.call(this.group.children, isRendered);
      if (stillVisible.length === 0) {
        break;
      }
      // WHY: compare against the group's bottom, not its first item's: a tall
      // item (the inline quick search) makes the centred trigger sit lower
      // without wrapping, which read as wrapped and pulled every item into the menu.
      if (!startsBelow(this.overflowTrigger.getBoundingClientRect(), this.group.getBoundingClientRect())) {
        break;
      }
      var lastInGroup = stillVisible[stillVisible.length - 1];
      this.prependItemToMenu(lastInGroup);
      hasOverflow = true;
      pullCount++;
      this.toolbar.offsetHeight;
    }

    this.toolbar.classList.toggle('action-toolbar--has-overflow', hasOverflow);
  };

  ActionToolbar.prototype.toggleMenu = function() {
    var isExpanded = this.overflowTrigger.getAttribute('aria-expanded') === 'true';
    this.overflowTrigger.setAttribute('aria-expanded', !isExpanded);
    this.overflowMenu.hidden = isExpanded;

    if (!isExpanded) {
      this.positionMenu();
      var firstFocusable = this.overflowMenu.querySelector('button, a');
      if (firstFocusable) {
        firstFocusable.focus();
      }
    }
  };

  // The menu hangs off the trigger's inline-end edge. When the trigger sits near
  // the viewport edge -- the usual case in RTL on mobile, where it is the
  // leftmost control -- that pushes the menu off-screen, so anchor it to the
  // other edge instead.
  ActionToolbar.prototype.positionMenu = function() {
    var menu = this.overflowMenu;
    menu.classList.remove('action-menu--flipped');
    var rect = menu.getBoundingClientRect();
    var viewportWidth = document.documentElement.clientWidth;
    if (rect.left < 0 || rect.right > viewportWidth) {
      menu.classList.add('action-menu--flipped');
    }
  };

  ActionToolbar.prototype.closeMenu = function() {
    this.overflowTrigger.setAttribute('aria-expanded', 'false');
    this.overflowMenu.hidden = true;
  };

  ActionToolbar.prototype.handleOutsideClick = function(e) {
    if (this.overflowMenu.hidden) {
      return;
    }
    if (!this.overflow.contains(e.target)) {
      this.closeMenu();
    }
  };

  ActionToolbar.prototype.handleKeydown = function(e) {
    // Bound to document: only act when this toolbar's menu is open, else Escape elsewhere steals focus.
    if (e.key === 'Escape' && !this.overflowMenu.hidden) {
      this.closeMenu();
      if (this.overflowTrigger) {
        this.overflowTrigger.focus();
      }
    }
  };

  function initActionToolbars(root) {
    var scope = root || document;
    if (scope.nodeType === Node.ELEMENT_NODE && scope.classList.contains('action-toolbar')) {
      new ActionToolbar(scope);
    }
    var toolbars = scope.querySelectorAll ? scope.querySelectorAll('.action-toolbar') : [];
    for (var i = 0; i < toolbars.length; i++) {
      new ActionToolbar(toolbars[i]);
    }
  }

  // on_ready is one-shot per page load, but filters.js and other AJAX paths
  // replace .action-toolbar wholesale; without this the new markup keeps the
  // overflow trigger hidden and items just wrap. Mirrors components/tabnav.js.
  function observeNewToolbars() {
    if (!window.MutationObserver) {
      return;
    }
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        Array.prototype.forEach.call(mutation.addedNodes, function(node) {
          if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
          }
          initActionToolbars(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function start() {
    initActionToolbars();
    observeNewToolbars();
  }

  if (typeof on_ready === 'function') {
    on_ready(start);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
