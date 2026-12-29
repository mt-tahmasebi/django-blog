/**
 * List sort (ListSortHelper): moves a refreshed state bar's sort half into the page's bar, and marks stuck
 * sticky headers (.list-sort--stuck) so CSS can draw the hairline and widen the grey over the card padding.
 * A horizontal scroller around a table that fits is released (.list-sort-scroller--fits): it stops the header sticking.
 * A list too wide for its card keeps its scroller, so its header can't stick to the page: a header-only copy
 * (.list-sort-copy) outside the scroller shows over the real one once that has gone under the top bar. The browser pins
 * the copy; this script builds it, keeps it aligned with the table's sideways scroll and hands its clicks to the real header.
 * Headers stick below the top bar's measured height (--list-sort-top): on tablets the bar grows past --evo-topbar-height.
 */
(function() {
  'use strict';

  const BAR = '.list-state-bar';
  const SORT_HALF = '.list-state-bar__sort';
  const STICKY_TABLE = 'table:has(th.list-sort-header)';
  const FITS = 'list-sort-scroller--fits';
  const COPY = 'list-sort-copy';
  const COPIED = 'list-sort--copied';
  // A styled checkbox is clicked through its label.
  const CONTROLS = 'a, input, label';
  const STUCK = 'list-sort--stuck';
  const RESULTS = '#SearchResultsWrapper';
  const LIST_FORM = `${RESULTS} form.tableForm`;
  const TOP_BAR = '#wrapper > header';
  const SECTION_HEADER = '#fixedSectionHeader';
  const checkedTables = new WeakSet();
  // A Map, not a WeakMap: stale copies are found by walking it, and each check drops them.
  const copies = new Map();

  // A wide list's header copy sits between the bar and the results.
  function barFor(container) {
    let previous = container.previousElementSibling;

    if (previous && previous.matches(`.${COPY}`)) {
      previous = previous.previousElementSibling;
    }

    if (previous && previous.matches(BAR)) {
      return previous;
    }

    return null;
  }

  function filterSlot(container) {
    const bar = barFor(container);

    if (!bar) {
      return null;
    }

    return bar.querySelector('.list-state-bar__filter');
  }

  // The response may be detached or already in the container; its own bar is dropped either way.
  function syncSortHalf(container, response) {
    const responseBar = response.querySelector(BAR);

    if (!responseBar) {
      return;
    }

    const bar = barFor(container);

    if (bar) {
      bar.querySelector(SORT_HALF).replaceWith(responseBar.querySelector(SORT_HALF));
    }

    responseBar.remove();
  }

  function listTables() {
    return Array.from(document.querySelectorAll(STICKY_TABLE)).filter(function(table) {
      return !table.closest(`.${COPY}`);
    });
  }

  // Not sticky on phones, where the table reflows into cards.
  function markStuckTables() {
    listTables().forEach(function(table) {
      const copy = copies.get(table);

      if (copy) {
        placeCopy(table, copy);
        return;
      }

      const header = table.querySelector('th.list-sort-header');
      const style = window.getComputedStyle(header);
      const headerTop = header.getBoundingClientRect().top;
      const atOffset = (style.position === 'sticky') && (Math.abs(headerTop - parseFloat(style.top)) < 1);
      const stuck = atOffset && (table.getBoundingClientRect().top < headerTop - 1);

      if (stuck) {
        setReach(table, header);
      }

      table.classList.toggle(STUCK, stuck);
    });
  }

  function topBarOffset(element) {
    const style = window.getComputedStyle(element);

    return parseFloat(style.getPropertyValue('--list-sort-top') || style.getPropertyValue('--evo-topbar-height'));
  }

  // The browser pins the copy; it shows once the real row has gone under the top bar. Near the table's end it is
  // pushed up with the last row, where a sticky header would leave with its table.
  function placeCopy(table, copy) {
    const top = topBarOffset(table);
    const rowRect = table.querySelector('tr').getBoundingClientRect();
    const tableBottom = table.getBoundingClientRect().bottom;
    const under = rowRect.top < top - 0.5;
    const shift = under ? Math.min(0, tableBottom - top - rowRect.height) : 0;
    const stuck = under && (shift > -rowRect.height);
    const value = `${shift}px`;

    if (copy.wrapper.style.getPropertyValue('--list-sort-copy-shift') !== value) {
      copy.wrapper.style.setProperty('--list-sort-copy-shift', value);
    }

    if (stuck) {
      const card = cardOf(table).getBoundingClientRect();
      const wrapper = copy.wrapper.getBoundingClientRect();

      copy.wrapper.style.setProperty('--list-sort-reach-left', `${Math.max(0, wrapper.left - card.left)}px`);
      copy.wrapper.style.setProperty('--list-sort-reach-right', `${Math.max(0, card.right - wrapper.right)}px`);
    }

    copy.wrapper.classList.toggle(`${COPY}--stuck`, stuck);
    copy.copyTable.classList.toggle(STUCK, stuck);
  }

  function setReach(table, header) {
    const card = cardOf(table);
    const rowRect = header.parentElement.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    table.style.setProperty('--list-sort-reach-left', `${Math.max(0, rowRect.left - cardRect.left)}px`);
    table.style.setProperty('--list-sort-reach-right', `${Math.max(0, cardRect.right - rowRect.right)}px`);
  }

  // The nearest painted ancestor, widened to the outermost one of the same colour (padding can sit on nested wrappers).
  function cardOf(table) {
    let card = table.parentElement;

    while (card.parentElement && isTransparent(card)) {
      card = card.parentElement;
    }

    const surface = window.getComputedStyle(card).backgroundColor;

    while (card.parentElement && (window.getComputedStyle(card.parentElement).backgroundColor === surface)) {
      card = card.parentElement;
    }

    return card;
  }

  function isTransparent(element) {
    const color = window.getComputedStyle(element).backgroundColor;

    return (color === 'transparent') || (color === 'rgba(0, 0, 0, 0)');
  }

  // A vertical scroller (a dialog body) is left alone: the header sticks inside it on purpose.
  // A list form too narrow for its table keeps its scroller, and its header gets a copy outside it.
  function releaseFittingScrollers(table) {
    const header = table.querySelector('th.list-sort-header');
    let element = table.parentElement;
    let scroller = null;

    // Read without the copy's own unsticking, which fitCopy puts back.
    table.classList.remove(COPIED);

    const sticky = window.getComputedStyle(header).position === 'sticky';

    while (element && element !== document.body) {
      element.classList.remove(FITS);

      const overflowX = window.getComputedStyle(element).overflowX;
      const scrollsSideways = (overflowX === 'auto') || (overflowX === 'scroll');
      const fitsWidth = element.scrollWidth <= element.clientWidth;
      const fits = fitsWidth && (element.scrollHeight <= element.clientHeight);

      if (scrollsSideways && fits) {
        element.classList.add(FITS);
      }

      if (scrollsSideways && !fitsWidth && sticky && element.matches(LIST_FORM)) {
        scroller = element;
      }

      element = element.parentElement;
    }

    if (scroller) {
      fitCopy(table, scroller);
    } else {
      removeCopy(table);
    }

    checkedTables.add(table);
  }

  // The real row stays the one a keyboard or a screen reader uses. The copy sits outside the results, where filter
  // scripts look up "the" table and its pagination with $container.find('table').
  function buildCopy(table, form) {
    const wrapper = document.createElement('div');
    const clip = document.createElement('div');
    const copyTable = document.createElement('table');
    const head = document.createElement('thead');
    const row = headerRow(table).cloneNode(true);

    row.removeAttribute('style');
    row.querySelectorAll('[id], [for], [name], [onclick], [aria-describedby], a, input').forEach(function(element) {
      ['id', 'for', 'name', 'onclick', 'aria-describedby'].forEach(function(name) {
        element.removeAttribute(name);
      });

      if (element.matches('a, input')) {
        element.setAttribute('tabindex', '-1');
      }
    });

    wrapper.className = COPY;
    wrapper.setAttribute('aria-hidden', 'true');
    clip.className = `${COPY}__clip`;
    copyTable.className = table.className;
    copyTable.classList.add(`${COPY}__table`);
    copyTable.classList.remove(STUCK);
    head.appendChild(row);
    copyTable.appendChild(head);
    clip.appendChild(copyTable);
    wrapper.appendChild(clip);
    form.closest(RESULTS).before(wrapper);

    const copy = {wrapper: wrapper, copyTable: copyTable, form: form, realTable: table};

    copy.onScroll = function() {
      copyTable.style.transform = `translateX(${-form.scrollLeft}px)`;
    };
    // Scripts set checkboxes without a change event, and a page-level handler may run after this one: mirrored a frame later.
    copy.onChange = function() {
      window.requestAnimationFrame(function() {
        mirrorInputs(table, copyTable);
      });
    };
    // No focus lands in the hidden copy; the real control takes the click.
    wrapper.addEventListener('mousedown', function(event) {
      event.preventDefault();
    });
    wrapper.addEventListener('click', function(event) {
      forwardClick(table, event);
    });
    form.addEventListener('scroll', copy.onScroll, {passive: true});
    form.addEventListener('change', copy.onChange);
    form.addEventListener('click', copy.onChange);
    copies.set(table, copy);

    return copy;
  }

  // Measured with the copy unpinned: its zero-height wrapper then rests just above the results.
  function fitCopy(table, form) {
    let copy = copies.get(table);

    if (copy && copy.form !== form) {
      dropCopy(copy);
      copy = null;
    }

    copy = copy || buildCopy(table, form);

    const wrapper = copy.wrapper;
    const realCells = headerRow(table).children;
    const copyCells = headerRow(copy.copyTable).children;
    const tableStyle = window.getComputedStyle(table);

    table.classList.add(COPIED);
    table.classList.remove(STUCK);
    wrapper.classList.add(`${COPY}--measuring`);
    copy.copyTable.style.transform = '';

    const wrapperRect = wrapper.getBoundingClientRect();
    const formRect = form.getBoundingClientRect();
    const rowRect = headerRow(table).getBoundingClientRect();

    copy.copyTable.style.borderCollapse = tableStyle.borderCollapse;
    copy.copyTable.style.borderSpacing = tableStyle.borderSpacing;
    Array.from(realCells).forEach(function(cell, index) {
      copyCells[index].style.width = `${cell.getBoundingClientRect().width}px`;
    });
    copy.copyTable.style.width = `${rowRect.width}px`;
    copy.copyTable.style.left = `${rowRect.left - formRect.left + form.scrollLeft}px`;

    // Whatever the theme gives a table outside a form (padding, spacing) is evened out against the real first cell.
    const drift = realCells[0].getBoundingClientRect().left + form.scrollLeft - copyCells[0].getBoundingClientRect().left;

    copy.copyTable.style.left = `${parseFloat(copy.copyTable.style.left) + drift}px`;
    wrapper.style.setProperty('--list-sort-copy-top', `${rowRect.top - wrapperRect.top}px`);
    wrapper.style.setProperty('--list-sort-copy-height', `${rowRect.height}px`);
    wrapper.style.setProperty('--list-sort-copy-left', `${formRect.left + form.clientLeft - wrapperRect.left}px`);
    wrapper.style.setProperty('--list-sort-copy-width', `${form.clientWidth}px`);
    wrapper.classList.remove(`${COPY}--measuring`);
    copy.onScroll();
    mirrorInputs(table, copy.copyTable);
  }

  function removeCopy(table) {
    const copy = copies.get(table);

    if (copy) {
      dropCopy(copy);
    }
  }

  function dropCopy(copy) {
    copy.form.removeEventListener('scroll', copy.onScroll);
    copy.form.removeEventListener('change', copy.onChange);
    copy.form.removeEventListener('click', copy.onChange);
    copy.wrapper.remove();
    copy.realTable.classList.remove(COPIED);
    copies.delete(copy.realTable);
  }

  // A filter refresh replaces every table in the results, the copy's own too, or empties the real one when nothing
  // matches. A copy whose list is gone or has lost its sortable header goes with it, and so does any copy left unowned.
  function removeStaleCopies() {
    copies.forEach(function(copy) {
      const live = copy.realTable.isConnected && copy.copyTable.isConnected && copy.realTable.matches(STICKY_TABLE);

      if (!live) {
        dropCopy(copy);
      }
    });

    const owned = new Set(Array.from(copies.values(), function(copy) {
      return copy.wrapper;
    }));

    document.querySelectorAll(`.${COPY}`).forEach(function(wrapper) {
      if (!owned.has(wrapper)) {
        wrapper.remove();
      }
    });
  }

  function headerRow(table) {
    return table.querySelector('tr');
  }

  function mirrorInputs(table, copyTable) {
    const copyInputs = headerRow(copyTable).querySelectorAll('input');

    headerRow(table).querySelectorAll('input').forEach(function(input, index) {
      if (copyInputs[index]) {
        copyInputs[index].checked = input.checked;
      }
    });
  }

  // The real control does the work, so a sort keeps its filter refresh and select all its toggle_all. The copy's own
  // click stops here: the results' delegated sort handler would otherwise send the same sort again.
  function forwardClick(table, event) {
    const cell = event.target.closest('th');
    const control = event.target.closest(CONTROLS);

    event.stopPropagation();

    if (!cell || !control) {
      return;
    }

    event.preventDefault();

    const realCell = headerRow(table).children[Array.from(cell.parentElement.children).indexOf(cell)];
    const index = Array.from(cell.querySelectorAll(CONTROLS)).indexOf(control);
    const realControl = realCell && realCell.querySelectorAll(CONTROLS)[index];

    // A label's own click would focus its checkbox and scroll the page back to it.
    const target = (realControl && realControl.matches('label')) ? realControl.control : realControl;

    if (target) {
      target.click();
    }
  }

  // Excalibur page swaps and filter refreshes bring new tables, so they are found on scroll.
  // Each is then watched, with its list form, for width changes the window doesn't see (images, the side menu).
  function checkNewTables() {
    removeStaleCopies();
    listTables().forEach(function(table) {
      if (checkedTables.has(table)) {
        return;
      }

      releaseFittingScrollers(table);
      sizeWatcher.observe(table);

      const form = table.closest(LIST_FORM);

      if (form) {
        sizeWatcher.observe(form);
      }
    });
  }

  function recheckTables() {
    checkNewTables();
    listTables().forEach(releaseFittingScrollers);
    markStuckTables();
  }

  // For a script that has just swapped a list's table in (a filter or sort refresh).
  function refresh() {
    checkNewTables();
    markStuckTables();
  }

  // The list_sort feature flag puts this class on <body>; without it the page has nothing to track.
  function onNextFrame(callback) {
    let frameRequested = false;

    return function() {
      if (frameRequested || !document.body.classList.contains('list_sort')) {
        return;
      }

      frameRequested = true;

      window.requestAnimationFrame(function() {
        frameRequested = false;
        callback();
      });
    };
  }

  // Captured, so scrolling inside any scrollable element counts, not only the window.
  document.addEventListener('scroll', onNextFrame(function() {
    checkNewTables();
    markStuckTables();
  }), { capture: true, passive: true });

  const recheckOnNextFrame = onNextFrame(recheckTables);
  // A table a refresh has replaced is reported at zero size once; letting it go frees its rows.
  const sizeWatcher = new ResizeObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.target.isConnected) {
        sizeWatcher.unobserve(entry.target);
      }
    });

    recheckOnNextFrame();
  });

  window.addEventListener('resize', recheckOnNextFrame);

  // A separate property: the bar's own height comes from --evo-topbar-height on desktop. A page's sticky tab bar
  // (#fixedSectionHeader, e.g. an assessment's tabs) sits below the top bar, so headers stick below it instead.
  function measureTopBar(topBar) {
    let height = topBar.getBoundingClientRect().height;
    const sectionHeader = document.querySelector(SECTION_HEADER);

    if (sectionHeader && (getComputedStyle(sectionHeader).position === 'sticky')) {
      const sectionTop = parseFloat(getComputedStyle(sectionHeader).top);

      if (Number.isFinite(sectionTop)) {
        height = Math.max(height, sectionTop + sectionHeader.getBoundingClientRect().height);
      }
    }

    const value = `${height}px`;

    if (document.body.style.getPropertyValue('--list-sort-top') !== value) {
      document.body.style.setProperty('--list-sort-top', value);
    }
  }

  function watchTopBar() {
    const topBar = document.querySelector(TOP_BAR);

    if (!topBar || !document.body.classList.contains('list_sort')) {
      return;
    }

    measureTopBar(topBar);

    const observer = new ResizeObserver(function() {
      measureTopBar(topBar);
      recheckOnNextFrame();
    });

    observer.observe(topBar, { box: 'border-box' });

    const sectionHeader = document.querySelector(SECTION_HEADER);

    if (sectionHeader) {
      observer.observe(sectionHeader, { box: 'border-box' });
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    watchTopBar();
    checkNewTables();
  });

  window.ListStateBar = {
    barFor: barFor,
    filterSlot: filterSlot,
    syncSortHalf: syncSortHalf,
    refresh: refresh
  };
})();
