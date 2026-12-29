class ConditionalFilterManager {
  constructor() {
    this._filters = new Map();
    this._currentId = null;
    this._quickFilterLoading = false;
    this._unsavedGroups = new Map();
    // Triggers currently swapped out for the open quick-search UI. They are out
    // of the DOM, so pruneStaleFilters must not read them as stale.
    this._detachedTriggers = new Map();
    // newest results request per results URL
    this._latestResults = new Map();
  }

  initFilter(id, options) {
    this.pruneStaleFilters({ keepCurrent: true });

    this.setFilterOptions(id, options);
  }

  // drop registrations whose trigger element is no longer in the DOM (Excalibur replaced the page)
  pruneStaleFilters(opts = {}) {
    for (const key of Array.from(this._filters.keys())) {
      if (opts.keepCurrent && key === this._currentId) { continue; }
      if (this._detachedTriggers.has(key)) { continue; }
      if (!document.getElementById(key)) { this.removeFilter(key); }
    }
  }

  removeFilter(id) {
    this._filters.delete(id);
    this._unsavedGroups.delete(id);
    this._detachedTriggers.delete(id);

    if (this._currentId === id) { this._currentId = null; }
  }

  openEditor(id, filterId) {
    const options = this.filterOptions(id);

    if (!options.type) {
      $.alert({ content: this.label('error', 'An error occurred. Please try again.', id) });
      console.error('Error opening filter editor: no options registered for', id);
      return;
    }

    const filterID = filterId || options.filter_id;
    let url = '/conditional_filter/editor';
    this._currentId = id;

    if (filterID) {
      url += `/${filterID}`;
    }
    url += `?type=${encodeURIComponent(options.type)}`;

    const unsaved = this._unsavedGroups.get(id);
    if (!filterID && unsaved && unsaved.length) {
      const data = encodeURIComponent(this.serializeData(unsaved));

      // keep the request line well under the usual 8 KB proxy/Rack limit.
      if (data.length > 6000) {
        console.warn('Unsaved filter rules too large for the editor URL, opening empty editor.');
      } else {
        url += `&data=${data}`;
      }
    }

    if ($('#modal-1').is(':visible')) {
      $.facebox.open({ ajax: url });
    } else {
      $.facebox({ ajax: url });
    }
  }

  openQuickFilter(id) {
    const self = this;
    const options = this.filterOptions(id);

    if (!options.type) {
      console.error('Error opening quick filter: no options registered for', id);
      return;
    }

    // Swap the trigger itself for the search UI rather than refilling whatever
    // element happens to contain it: the legacy ribbon wraps each action in its
    // own <li>, but in the action toolbar the trigger sits directly in the group
    // alongside every other action, which emptying would destroy.
    const $trigger = $(`#${id}`);

    if (!$trigger.length) {
      return;
    }

    this._currentId = id;

    const inputId = `quick_search_input_${id}`;

    const filterLabel = this.label('filter', 'Filter', id);

    const $wrap = $('<span class="quick_search"></span>');
    const $input = $('<input type="text" class="quick_search">')
      .attr('id', inputId)
      .attr('aria-label', filterLabel)
      .attr('placeholder', options.placeholder || '');
    const $filterButton = $('<button type="button" aria-haspopup="true" aria-expanded="false" class="quick-filter-button"><i class="filter single" aria-hidden="true"></i></button>')
      .attr('aria-label', this.label('show_filters', 'Show available filters', id));
    const $closeButton = $('<button type="button" class="quick-close-button"><i class="xCrossSmall single" aria-hidden="true"></i></button>')
      .attr('aria-label', this.label('close_filter', 'Close quick filter', id));

    $wrap.append(
      $('<i class="search single" aria-hidden="true"></i>'),
      $('<label class="high_contrast_only_inline mx-1"></label>').attr('for', inputId).text(filterLabel),
      $input,
      $filterButton,
      $closeButton
    );

    // Keep the trigger out of the document while the search UI stands in for it,
    // but hold the node so closing can put the original back.
    $trigger.after($wrap).detach();
    this._detachedTriggers.set(id, $trigger);

    const dropdownEvent = 'click.condFilterDropdown';

    const closeDropdown = function () {
      $(document).off(dropdownEvent);
      $wrap.find('ul').remove();
      $filterButton.attr('aria-expanded', 'false');
    };

    const closeQuickFilter = function () {
      const quickSearched = options.quick_search_applied;

      // a search still loading would filter the list again after the box closes
      if (quickSearched && self._quickFilterLoading) {
        $.alert({ content: self.label('loading', 'Please wait, a filter is still loading', id) });
        return;
      }

      closeDropdown();

      // only a list the quick search filtered reloads; typewatch drops a search still waiting to run
      $input.val('');
      typewatch(function () {
        if (quickSearched) {
          self.performQuickSearch(options, $input);
        }
      }, 0);

      // Put the original trigger node back where the search UI sits, so the
      // surrounding actions keep their order, and hand focus back to it.
      $wrap.replaceWith($trigger);
      self._detachedTriggers.delete(id);
      $trigger.focus();
    };

    // close event handler
    $closeButton.on('click.condFilter', closeQuickFilter);

    // open event handler
    $filterButton.on('click.condFilter', function () {
      closeDropdown();

      $.get('/conditional_filter/available_filters',
        {
          conditional_filter: true,
          type: options.type
        },
        function (html) {
          $wrap.append(html);
          $filterButton.attr('aria-expanded', 'true');
          $wrap.find('ul.quick-filter-dropdown li:first-child').find('a, button').first().focus();

          $(document).off(dropdownEvent).on(dropdownEvent, function (event) {
            if (!$(event.target).closest('.quick-filter-dropdown, .quick-filter-button').length) {
              closeDropdown();
            }
          });
        });
    });

    // key event handler
    $wrap.on('keydown.condFilter', function (event) {
      if (event.key !== 'Escape') { return; }

      event.stopPropagation();

      if ($wrap.find('ul.quick-filter-dropdown').length) {
        closeDropdown();
        $filterButton.focus();
      } else {
        closeQuickFilter();
      }
    });

    $input.on('keyup.condFilter', function () {
      typewatch(function () {
        self.performQuickSearch(options, $input);
      }, 700);
    }).on('keypress.condFilter', function (event) {
      event.key === 'Enter' && event.preventDefault();
    });

    $input.focus();
  }

  quickApply(filterId) {
    if (this._quickFilterLoading) {
      $.alert({ content: this.label('loading', 'Please wait, a filter is still loading') });
      return;
    }

    const self = this;
    const options = this.currentFilterOptions();

    if (!options.results_url) {
      console.error('Cannot apply filter: no options registered for', this.currentFilterId());
      return;
    }

    this._quickFilterLoading = true;

    $.ajax({
      url: '/conditional_filter/get_filter_data/' + filterId,
      dataType: 'json',
      data: { type: options.type }
    }).done(function (response) {
      const groups = self.parseResponseGroups(response.data);
      if (groups.length === 0) { self._quickFilterLoading = false; return; }

      const filterName = response.name || null;
      const params = self.buildFilterParams(options, groups, { filterName: filterName, filterId: filterId });

      self.getResults(options.results_url, params, (html) => {
        self.renderResults($(options.results_container), html, params, options);
      }).always(function () {
        self._quickFilterLoading = false;
      });
    }).fail(function () {
      self._quickFilterLoading = false;
    });
  }

  performQuickSearch(options, $input) {
    if (this._quickFilterLoading) {
      $.alert({ content: this.label('loading', 'Please wait, a filter is still loading') });
      return;
    }

    const self = this;
    const $field = ($input && $input.length) ? $input : $('input.quick_search').first();
    const value = ($field.val() || '').trim();

    this._quickFilterLoading = true;

    options.filter = (value === '') ? null : this.serializeData([{
      "attribute": options.quick_search_attribute,
      "condition": "contains",
      "value": value
    }]);
    options.quick_search_applied = (value !== '');
    options.active_bar = null;

    const params = this.currentParams(options);

    this.getResults(options.results_url, params, (html) => {
      self.renderResults($(options.results_container), html, params, options);
    }).always(function () {
      self._quickFilterLoading = false;
    });
  }

  filterOptions(id) {
    return this._filters.get(id) || {};
  }

  filterIds() {
    return Array.from(this._filters.keys());
  }

  // labels come from FilterHelper#conditional_filter_labels; the fallback only covers a missing registration
  label(key, fallback, id) {
    const labels = this.filterOptions(id === undefined ? this.currentFilterId() : id).labels || {};

    return labels[key] || fallback;
  }

  currentFilterId() {
    return this._currentId;
  }

  currentFilterOptions() {
    return this.filterOptions(this.currentFilterId());
  }

  setFilterOptions(id, options) {
    options.id = id;
    this._filters.set(id, options);
  }

  // only the newest request per results URL renders; the filter bar comes from the filter state, not the response
  getResults(url, params = {}, callback, onError) {
    const self = this;
    const request = {};
    this._latestResults.set(url, request);

    return $.get(url, params)
      .done(function (html) {
        if (callback && self._latestResults.get(url) === request) { callback(html); }
      })
      .fail(function () {
        if (onError) { onError(); }
      });
  }

  renderResults($container, html, params, options) {
    const self = this;
    const filterOptions = options || this.currentFilterOptions();

    if ($container.find('.action-toolbar').length) {
      Excalibur.Location_tools.no_render_jobj(html, function ($html) {
        window.ListStateBar.syncSortHalf($container[0], $html[0]);

        if ($html.find('table').length && $container.children('.list-empty-message').length && !$container.find('table').length) {
          self.insertFirstResults($container, $html);
          window.ListStateBar.refresh();
        } else if ($html.find('table').length) {
          $container.find('table').replaceWith($html.find('table'));
          window.ListStateBar.refresh();
          self.syncSearchNavigation($container, $html.find('.search-navigation').first());
        } else if ($html.find('> p').length === 1) {
          $container.find('table').empty().append($html);
          $container.find('.search-navigation').remove();
        } else {
          self.replaceResults($container, html);
        }
      });
    } else {
      self.replaceResults($container, html);
    }

    const $form = $container.find('form.tableForm');
    $form.find('input[name="filter"]').remove();

    if (params && params.filter) {
      const $table = $form.find('table');

      if ($table.length) {
        $('<input type="hidden" name="filter">').val(params.filter).insertBefore($table);
      }
    }

    this.setPrintOptions(params);
    this.activateFeatures(filterOptions);
    this.syncActiveBar(filterOptions);
    Excalibur.Location_tools.execute_inline_scripts(html);
  }

  // undefined: no filter action yet, so the page keeps its own bar
  syncActiveBar(options) {
    if (options.active_bar === undefined) { return; }

    const bar = options.active_bar;

    if (bar) {
      this.showActiveBar(options, bar.groups, bar.filterName || null, bar.filterId || null, bar.ruleSummaries);
    } else {
      this.clearActiveBar(this.barId(options));
    }
  }

  barId(options) {
    return (options && options.id !== undefined) ? options.id : this.currentFilterId();
  }

  setPrintOptions(params) {
    const printButtons = $('#mainContent, header').find('[onclick*="print_this_page"]');

    if (!printButtons.length) {
      return;
    }

    const printParams = $.extend({}, params);
    delete printParams.ajax_request;
    printButtons.attr('onclick', `print_this_page(${this.serializeData(printParams)})`);
  }

  // a page that opened with nothing to list marks its empty message (.list-empty-message), which makes way for the
  // results' form, table and pager; pages without the mark keep the replace-the-table path
  insertFirstResults($container, $html) {
    const $results = $html.find('form.tableForm').first();

    $container.children('.list-empty-message').remove();
    $container.find('.search-navigation').remove();

    if ($results.length) {
      $container.append($results);
    } else {
      $container.append($html.find('table').first());
    }

    if (!$container.find('.search-navigation').length) {
      $container.append($html.find('.search-navigation').first());
    }
  }

  replaceResults($container, html) {
    $container.html(html);
    window.ListStateBar.syncSortHalf($container[0], $container[0]);
  }

  syncSearchNavigation($container, $newNav) {
    const $existingNav = $container.find('.search-navigation').first();

    if ($existingNav.length && $newNav.length) {
      $existingNav.replaceWith($newNav);
    } else if (!$existingNav.length && $newNav.length) {
      $container.find('table').first().after($newNav);
    } else if ($existingNav.length && !$newNav.length) {
      $existingNav.remove();
    }
  }

  activateFeatures(options) {
    update_checkboxes();
    enable_user_popups();
    update_min_height();
    this.navigationActions(options);
    // responsive table
    $('table[class*=inline_table_below_]').each(function () {
      responsive_cell_headers(this);
    });
  }

  navigationActions(filterOptions) {
    const self = this;
    const options = filterOptions || this.currentFilterOptions();
    const selector = '.search-navigation a, a.sort-by, a.asc, a.desc, a.list-sort';
    const $container = $(options.results_container);
    const stateBar = $container.length ? window.ListStateBar.barFor($container[0]) : null;
    // The state bar's Reset sort keeps the filter too.
    const $scope = stateBar ? $container.add(stateBar) : $container;

    $scope.find(selector).addClass('bypass-ajax');
    // Delegated, so later links (the bar's reset) are caught; stopPropagation keeps Excalibur's router off them.
    $scope.off('click.condFilterNav').on('click.condFilterNav', selector, function (event) {
      event.preventDefault();

      if (stateBar) { event.stopPropagation(); }

      const customParams = self.parseHrefParams($(this).attr('href'));

      // send the list's current filter, not the one the link was rendered with (none set yet: keep the link's)
      if (options.filter !== undefined) { delete customParams.filter; }

      if (customParams.sort !== undefined) {
        options.sort = customParams.sort;
      }

      const params = $.extend(self.currentParams(options), customParams, { ajax_request: true });

      self.getResults(options.results_url, params, (html) => {
        self.renderResults($(options.results_container), html, params, options);
      });
    });
  }

  parseHrefParams(href) {
    const params = {};
    const query = (href || '').split('?')[1];

    if (!query) { return params; }

    const decode = function (part) {
      try {
        return decodeURIComponent(part.replace(/\+/g, '%20'));
      } catch (error) {
        return part;
      }
    };

    query.replace(/([^=&]+)=([^&]*)/g, function (m, key, value) {
      params[decode(key)] = decode(value);
    });

    return params;
  }

  parseResponseGroups(data) {
    if (!Array.isArray(data) || data.length === 0) { return []; }
    if (Array.isArray(data[0])) { return data; }
    return [data];
  }

  // bar: what the filter bar shows for these groups (filterName, filterId, ruleSummaries)
  buildFilterParams(options, groups, bar = {}) {
    const filtered = Boolean(groups && groups.length > 0);

    options.filter = filtered ? this.serializeData(groups) : null;
    options.active_bar = filtered ? $.extend({ groups: groups }, bar) : null;
    options.quick_search_applied = false;

    return this.currentParams(options);
  }

  currentParams(options) {
    const params = $.extend({}, options.query_data || {}, { ajax_request: true });

    if (options.filter) { params.filter = options.filter; }
    if (options.limit) { params.limit = options.limit; }
    if (options.sort) { params.sort = options.sort; }

    return params;
  }

  serializeData(data) {
    return JSON.stringify(data);
  }

  // The classic bar, for pages without a list state bar (anything but a list that opted into list sort).
  showLegacyActiveBar(options, groups, filterName, filterId) {
    const barId = this.barId(options);

    this.clearActiveBar(barId);

    if (!groups || groups.length === 0) { return; }

    // keep unsaved rules around so the edit button can repopulate the builder
    if (!filterId) { this._unsavedGroups.set(barId, groups); }

    const self = this;
    const total = groups.reduce(function (sum, g) { return sum + g.length; }, 0);
    const labelText = filterName || (total === 1
      ? this.label('one_active', '1 filter active', barId)
      : total + ' ' + this.label('many_active', 'filters active', barId));

    const $bar = $(
      '<div class="fm-active-bar">' +
      '<button class="fm-active-bar__edit not-btn" type="button">' +
      '<i class="filter single" aria-hidden="true"></i>' +
      '<span class="fm-active-bar__name"></span>' +
      '<i class="edit" aria-hidden="true"></i>' +
      '</button>' +
      '<button class="fm-active-bar__clear not-btn" type="button"><i class="xCrossSmall" aria-hidden="true"></i></button>' +
      '</div>'
    );

    $bar.find('.fm-active-bar__edit').attr('aria-label', this.label('edit_filter', 'Edit filter', barId));
    $bar.find('.fm-active-bar__clear').attr('aria-label', this.label('clear_filter', 'Clear filter', barId));
    $bar.attr('data-for', String(barId));
    $bar.find('.fm-active-bar__name').text(labelText);

    $bar.find('.fm-active-bar__edit').on('click', function () {
      self.openEditor(barId, filterId || null);
    });

    $bar.find('.fm-active-bar__clear').on('click', function () {
      const params = self.buildFilterParams(options, null);

      self.clearActiveBar(barId);
      self.getResults(options.results_url, params, (html) => {
        self.renderResults($(options.results_container), html, params, options);
      });
    });

    $(options.results_container).before($bar);
  }

  // ruleSummaries come from the editor, one per rule of a single AND group: only it can read the labels its
  // selects show. A saved filter reads back as its name, and OR groups as a count.
  showActiveBar(options, groups, filterName, filterId, ruleSummaries) {
    const resultsContainer = $(options.results_container)[0];

    if (!(resultsContainer && window.ListStateBar && window.ListStateBar.filterSlot(resultsContainer))) {
      this.showLegacyActiveBar(options, groups, filterName, filterId);
      return;
    }

    const barId = this.barId(options);

    this.clearActiveBar(barId);

    if (!groups || groups.length === 0) { return; }

    // keep unsaved rules around so the edit button can repopulate the builder
    if (!filterId) { this._unsavedGroups.set(barId, groups); }

    const self = this;
    const total = groups.reduce(function (sum, g) { return sum + g.length; }, 0);
    let pills = [];

    if (filterName) {
      pills = [{ column: filterName, detail: '' }];
    } else if (ruleSummaries && ruleSummaries.length === total) {
      pills = ruleSummaries;
    } else if (total === 1) {
      pills = [{ column: this.label('one_active', '1 filter active', barId), detail: '' }];
    } else {
      pills = [{ column: total + ' ' + this.label('many_active', 'filters active', barId), detail: '' }];
    }

    const $bar = $(
      '<div class="fm-active-bar">' +
      '<div class="fm-active-bar__text">' +
      '<span class="list-state-bar__label">' +
      '<i class="filter single list-state-bar__icon" aria-hidden="true"></i>' +
      '<strong class="fm-active-bar__status"></strong>' +
      '</span>' +
      '<ol class="list-state-pills" role="list"></ol>' +
      '</div>' +
      '<button class="fm-active-bar__reset not-btn" type="button"></button>' +
      '</div>'
    );

    $bar.attr('data-for', String(barId));
    $bar.find('.fm-active-bar__status').text(this.label('filtered_by', 'Filtered by', barId) + ':');
    $bar.find('.list-state-pills').attr('aria-label', this.label('filters', 'Filters', barId));
    $bar.find('.fm-active-bar__reset').text(this.label('clear_filter', 'Clear filter', barId));

    pills.forEach(function (pill, index) {
      const name = (pill.column + ' ' + pill.detail).trim();
      const $pill = $(
        '<li class="list-state-pill">' +
        '<strong class="list-state-pill__column"></strong>' +
        '<button class="fm-active-bar__edit list-state-pill__icon-button not-btn" type="button">' +
        '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false">' +
        '<path d="M8.5 3.5l2 2M2.5 11.5l.5-2.5 6.5-6.5 2 2-6.5 6.5z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>' +
        '</svg>' +
        '</button>' +
        '<button class="fm-active-bar__clear list-state-pill__icon-button list-state-pill__remove not-btn" type="button">' +
        '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false">' +
        '<path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/>' +
        '</svg>' +
        '</button>' +
        '</li>'
      );

      // A pill never wraps, so a long one is cut short on screen: the tooltip keeps the whole of it readable.
      $pill.attr('title', name);
      $pill.find('.list-state-pill__column').text(pill.column);

      if (pill.detail) {
        // the space keeps the column and condition apart for screen readers; the pill's gap only spaces them on screen
        $pill.find('.list-state-pill__column').after(' ', $('<span class="list-state-pill__detail"></span>').text(pill.detail));
      }

      $pill.find('.fm-active-bar__edit').attr('aria-label', self.label('edit_filter', 'Edit filter', barId) + ': ' + name);
      $pill.find('.fm-active-bar__clear').attr('aria-label', self.label('remove_filter', 'Remove filter', barId) + ': ' + name);

      $pill.find('.fm-active-bar__edit').on('click', function () {
        self.openEditor(barId, filterId || null);
      });

      $pill.find('.fm-active-bar__clear').on('click', function () {
        if (pills.length === 1) {
          self.clearFilter(options, barId);
        } else {
          self.removeRule(options, groups, pills, index);
        }
      });

      $bar.find('.list-state-pills').append($pill);
    });

    $bar.find('.fm-active-bar__reset').on('click', function () {
      self.clearFilter(options, barId);
    });

    const container = $(options.results_container)[0];
    const slot = container && window.ListStateBar.filterSlot(container);

    if (slot) {
      $(slot).append($bar);
    } else {
      $(options.results_container).before($bar);
    }
  }

  clearFilter(options, barId) {
    const self = this;
    const params = this.buildFilterParams(options, null);

    this.clearActiveBar(barId);
    this.getResults(options.results_url, params, (html) => {
      self.renderResults($(options.results_container), html, params, options);
    });
  }

  // Pills are per rule only for a single group, so the rule's index in that group is its pill's index.
  removeRule(options, groups, pills, index) {
    const self = this;
    const remainingGroups = [groups[0].filter(function (rule, ruleIndex) { return ruleIndex !== index; })];
    const remainingPills = pills.filter(function (pill, pillIndex) { return pillIndex !== index; });
    const params = this.buildFilterParams(options, remainingGroups, { ruleSummaries: remainingPills });

    this.getResults(options.results_url, params, (html) => {
      self.renderResults($(options.results_container), html, params, options);

      const $bar = $(`.fm-active-bar[data-for="${String(self.barId(options))}"]`);
      const $next = $bar.find('.fm-active-bar__clear').eq(Math.min(index, remainingPills.length - 1));

      $next.focus();
    });
  }

  clearActiveBar(id) {
    const barId = (id === undefined) ? this.currentFilterId() : id;

    this._unsavedGroups.delete(barId);
    $(`.fm-active-bar[data-for="${String(barId)}"]`).remove();
  }
}

function insertSelectedFilter(response) {
  const filterContainer = $('#filter-rule-holder');
  const currentFilterId = window.conditionalFilterManager.currentFilterId();

  if (currentFilterId === null) {
    console.error('Cannot store the selected filter: no filter is currently open');
    return;
  }

  let filterOptions = window.conditionalFilterManager.currentFilterOptions();
  filterContainer.text(response.name);
  filterOptions.filter_id = response.id;
  window.conditionalFilterManager.setFilterOptions(currentFilterId, filterOptions);
  $(`#${currentFilterId}-remove`).show();
}

function removeSelectedFilter(id) {
  let filterOptions = window.conditionalFilterManager.filterOptions(id);

  if (!filterOptions.remove_url) {
    console.error('Cannot remove filter: no remove_url registered for', id);
    return;
  }

  $.ajax({
    url: filterOptions.remove_url,
    method: 'POST',
    success: function(result) {
      // remove_slide_filter answers failures with a 200, so the error callback never fires for them
      if (result && result.status !== 'ok') {
        $.alert({content: result.message || window.conditionalFilterManager.label('error', 'An error occurred. Please try again.', id)});
        return;
      }

      const filterContainer = $('#filter-rule-holder');
      filterContainer.text(filterContainer.data('empty'));
      filterOptions.filter_id = null;
      window.conditionalFilterManager.setFilterOptions(id, filterOptions);
      $(`#${id}-remove`).hide();
    },
    error: function (response) {
      $.alert({content: response.responseJSON?.message || window.conditionalFilterManager.label('error', 'An error occurred. Please try again.', id)});
    }
  });
}

window.ConditionalFilterManager = ConditionalFilterManager;

if (typeof window.conditionalFilterManager === 'undefined') {
  window.conditionalFilterManager = new ConditionalFilterManager();
}

// Excalibur swaps page content without a full reload, so registered options can outlive their trigger.
$(window).off('loadcomplete.condFilter').on('loadcomplete.condFilter', function () {
  window.conditionalFilterManager.pruneStaleFilters();
});
