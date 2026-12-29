/* Course Creation Wizard. Config comes from window.CCW_CONFIG (add_popup.html.erb). */

(function () {
  var ccw_selected_type = null;
  var ccw_selected_method = null;
  var ccw_selected_import_format = null;
  var ccw_selected_scorm_completion = null;
  var ccw_current_step = 1;

  // ---- (Re)initialisation ----

  // The markup is re-rendered on every popup open but this closure is not, so state
  // must be reset here or it desyncs from the fresh DOM. Touching the step classes
  // would animate an already-active panel, so reset state only.
  function ccw_init() {
    ccw_nav_lock_until = 0;
    ccw_selected_type = null;
    ccw_selected_method = null;
    ccw_selected_import_format = null;
    ccw_selected_scorm_completion = null;
    ccw_current_step = 1;

    $('.ccw-step').each(function () {
      var isFirst = this.id === 'ccw-step-1';
      $(this).attr('aria-hidden', isFirst ? null : 'true').prop('inert', !isFirst);
    });
  }

  // Swallow clicks while the 300ms panel fade runs, or a double-click picks a card on the incoming step.
  let ccw_nav_lock_until = 0;
  function ccw_nav_locked() { return Date.now() < ccw_nav_lock_until; }

  // ---- Card selection --------------------------------------------------------

  // Steps 1, 2, 2b and 2c have no Continue button: picking a card is the navigation.
  function ccw_select_type(card) {
    if (ccw_nav_locked()) return;
    $('#ccw-step-1 .ccw-card').removeClass('active').attr('aria-pressed', 'false');
    $(card).addClass('active').attr('aria-pressed', 'true');
    ccw_selected_type = $(card).attr('data-ccw-type');
    ccw_go_step(2);
  }

  function ccw_select_method(card) {
    if (ccw_nav_locked()) return;
    $('#ccw-step-2 .ccw-card').removeClass('active').attr('aria-pressed', 'false');
    $(card).addClass('active').attr('aria-pressed', 'true');
    ccw_selected_method = $(card).attr('data-ccw-method');
    ccw_go_step(3);
  }

  // Also resets the panel: clearing state alone leaves 2c showing a selection we no longer hold.
  function ccw_clear_scorm_completion() {
    ccw_selected_scorm_completion = null;
    $('#ccw-step-2c .ccw-card').removeClass('active').attr('aria-pressed', 'false');
  }

  function ccw_select_import_format(card) {
    if (ccw_nav_locked()) return;
    $('#ccw-step-2b .ccw-card').removeClass('active').attr('aria-pressed', 'false');
    $(card).addClass('active').attr('aria-pressed', 'true');
    ccw_selected_import_format = $(card).attr('data-ccw-import');
    if (ccw_selected_import_format !== 'scorm') ccw_clear_scorm_completion();
    ccw_go_step(3);
  }

  function ccw_select_scorm_completion(card) {
    if (ccw_nav_locked()) return;
    $('#ccw-step-2c .ccw-card').removeClass('active').attr('aria-pressed', 'false');
    $(card).addClass('active').attr('aria-pressed', 'true');
    ccw_selected_scorm_completion = $(card).attr('data-ccw-scorm-completion');
    ccw_go_step(3);
  }

  // ---- Step navigation -------------------------------------------------------

  // Fractional so 2b/2c sort between 2 and 3; sharing slot 3 would animate backward.
  function ccw_order(step) {
    if (step === '2b') return 2.5;
    if (step === '2c') return 2.7;
    return step;
  }

  function ccw_step_3_back_target() {
    if (ccw_selected_method === 'import' && ccw_selected_import_format === 'scorm') return '2c';
    return ccw_selected_method === 'import' ? '2b' : 2;
  }

  function ccw_go_step_3_back() {
    ccw_go_step(ccw_step_3_back_target());
  }

  // #ccw-container is overflow:auto on both axes and nothing scrolls it back after a focus.
  function ccw_reset_scroll() {
    var box = document.getElementById('ccw-container');
    if (!box) return;
    box.scrollLeft = 0;
    box.scrollTop = 0;
  }

  // The reset also covers Safari below 15, which ignores preventScroll and scrolls anyway.
  function ccw_focus(el) {
    if (!el) return;
    el.focus({preventScroll: true});
    ccw_reset_scroll();
  }

  // Without this, marking the old panel inert leaves focus stranded on <body>.
  function ccw_focus_step_target(target_step, $target) {
    if (target_step === 3) {
      if (typeof is_mobile_app_mode === 'function' && is_mobile_app_mode()) return;
      var name = document.getElementById('klass_name');
      if (!name) return;
      ccw_focus(name);
      if (name.value) {
        try { name.setSelectionRange(name.value.length, name.value.length); } catch (e) {}
      }
      return;
    }
    var $card = $target.find('.ccw-card.active').first();
    if (!$card.length) $card = $target.find('.ccw-card').first();
    ccw_focus($card[0]);
  }

  function ccw_go_step(target_step) {
    if (ccw_nav_locked()) return;
    $('#ccw-container #alerts').empty().hide();

    // $.facebox swaps content in the existing modal; $.facebox.open would stack a second one.
    if (ccw_current_step === 1 && target_step === 2) {
      if (ccw_selected_type === 'template')      { $.facebox({'ajax': '/class_templates/new?path=false'}); return; }
      if (ccw_selected_type === 'path')          { $.facebox({'ajax': '/class_instances/new?path=true'}); return; }
      if (ccw_selected_type === 'path_template') { $.facebox({'ajax': '/class_templates/new?path=true'}); return; }
      if (ccw_selected_type === 'copy')          { $.facebox({'ajax': '/existing_class_selector/add'}); return; }
    }

    if (ccw_current_step === 2 && target_step === 3 && ccw_selected_method === 'import') {
      target_step = '2b';
    }

    if (ccw_current_step === '2b' && target_step === 3 && ccw_selected_import_format === 'scorm') {
      target_step = '2c';
    }

    $('#ccw-stepper').show();

    ccw_nav_lock_until = Date.now() + 300;

    var is_forward = ccw_order(target_step) > ccw_order(ccw_current_step);

    // Deactivate every panel, not just ccw_current_step: if the pointer drifts from the
    // DOM two panels stack in-flow and grow the popup. CSS only hides them visually, so
    // inert/aria-hidden is what actually takes them out of the tab order.
    $('.ccw-step').each(function () {
      if (this.id === 'ccw-step-' + target_step) return;
      $(this).removeClass('ccw-step--active ccw-step--before ccw-step--after')
             .addClass(is_forward ? 'ccw-step--after' : 'ccw-step--before')
             .attr('aria-hidden', 'true')
             .prop('inert', true);
    });

    var $target = $('#ccw-step-' + target_step);
    $target.removeClass('ccw-step--before ccw-step--after')
           .removeAttr('aria-hidden')
           .prop('inert', false);
    $target[0].offsetHeight;
    $target.addClass('ccw-step--active');

    ccw_current_step = target_step;
    ccw_update_stepper(target_step);
    ccw_reset_scroll();

    setTimeout(function () { ccw_focus_step_target(target_step, $target); }, 350);
  }

  function ccw_update_stepper(active_step) {
    if (active_step === '2b' || active_step === '2c') active_step = 2;

    for (var i = 1; i <= 3; i++) {
      var $step   = $('#ccw-stepper-' + i);
      var $circle = $step.find('.ccw-stepper-circle');
      $step.removeClass('ccw-stepper-step--active ccw-stepper-step--completed');

      // The class and the checkmark glyph are both invisible to a screen reader.
      $step.removeAttr('aria-current');

      if (i < active_step) {
        $step.addClass('ccw-stepper-step--completed');
        // The glyph is decorative, so the number and the completed state both need text.
        var completed = (window.CCW_CONFIG || {}).stepCompleted || 'Completed';
        $circle.empty()
               .append($('<span aria-hidden="true"></span>').html('&#10003;'))
               .append($('<span class="visuallyhidden"></span>').text(i + ' ' + completed));
      } else if (i === active_step) {
        $step.addClass('ccw-stepper-step--active').attr('aria-current', 'step');
        $circle.text(i);
      } else {
        $circle.text(i);
      }
    }

    for (var j = 1; j <= 2; j++) {
      var $line = $('#ccw-stepper-line-' + j);
      if (j < active_step) {
        $line.addClass('ccw-stepper-line--active');
      } else {
        $line.removeClass('ccw-stepper-line--active');
      }
    }
  }

  // ---- Error display ---------------------------------------------------------

  function ccw_show_errors(messages) {
    var $alert = $('<div class="error alert_block" role="alert"><div class="alert_flex"><div class="alert_icon"><i class="error inverted" aria-hidden="true"></i></div><p></p></div></div>');
    $alert.find('p').text(messages.join(', '));
    $('#ccw-container #alerts').empty().append($alert).show();
  }

  function ccw_generic_error() {
    return (window.CCW_CONFIG || {}).createFailedError || 'The course could not be created. Please try again.';
  }

  // render_ccw_errors answers 200, so anything reaching here is a 500 with an HTML body.
  function ccw_handle_ajax_error(xhr, $btn) {
    var shown = false;
    try {
      var json = JSON.parse(xhr.responseText);
      if (json.errors && json.errors.length) {
        ccw_show_errors(json.errors);
        shown = true;
      }
    } catch (e) {}
    if (!shown) ccw_show_errors([ccw_generic_error()]);
    if ($btn) $btn.prop('disabled', false);
  }

  // ---- Form submission -------------------------------------------------------

  $(document).on('submit', '#ccw_class_form', function () {
    var $form  = $(this);
    var $btn   = $form.find('button[type="submit"]');
    var config = window.CCW_CONFIG || {};

    var tagErrors = [];
    $form.find('.tag-group-required').each(function () {
      if ($(this).val().length === 0) tagErrors.push($(this).attr('id'));
    });
    if (tagErrors.length > 0) {
      ccw_show_errors([config.requiredTagsError || 'Please select the required tags.']);
      $('#' + tagErrors[0]).focus();
      return false;
    }

    // Picking the AI card is the only opt-in. Clear first: a failed AI submit leaves
    // the field behind, and neither manual nor the import uploader's serialize may inherit it.
    $form.find('input[name="add_anchor"].ccw-ai-anchor').remove();

    if (ccw_selected_method === 'import') {
      var name = $('#klass_name').val();
      if (!name || !name.trim()) {
        ccw_show_errors([config.courseNameRequiredError || 'Please enter a course name.']);
        $('#klass_name').focus();
        return false;
      }
      // early catch required topic for imports
      const $topic = $('#topic');
      const topic  = $topic.val();
      if ($topic.length && (!topic || topic === '0')) {
        ccw_show_errors([config.topicRequiredError || 'Please select a topic.']);
        $topic.focus();
        return false;
      }
      $btn.prop('disabled', true);
      ccw_open_import_uploader();
      return false;
    }

    $btn.prop('disabled', true);
    if (ccw_selected_method === 'ai' && config.aiAnchor) {
      $form.append('<input type="hidden" name="add_anchor" class="ccw-ai-anchor" value="' + config.aiAnchor + '" />');
    }

    $form.ajaxSubmit({
      dataType: 'json',
      success: function (json) {
        if (json.errors && json.errors.length) {
          ccw_show_errors(json.errors);
          $btn.prop('disabled', false);
        } else if (json.url) {
          // Navigating instead would re-read the fragment without bypass, which
          // faceboxes CreateClassCopilot.alt_action over the new course (FRE-3654).
          if (json.url.indexOf('#copilot_') !== -1) {
            // Opens in place; deliberately no navigation.
            try {
              Excalibur.Ai.check_url(json.url, true);
              $.facebox.close();
            } catch (e) {
              window.location.href = json.url;
            }
          } else {
            window.location.href = json.url;
          }
        } else {
          $btn.prop('disabled', false);
        }
      },
      error: function (xhr) {
        ccw_handle_ajax_error(xhr, $btn);
      }
    });
    return false;
  });

  // ---- Import flow (blob-first) ----------------------------------------------

  // Blob-first: the uploader form commits course and import together, so an
  // abandoned upload leaves no orphan course.
  function ccw_open_import_uploader() {
    var stashed = $('#ccw_class_form').serializeArray();
    var resourceMap = {
      'scorm':      'Scorm',
      'moodle':     'MoodleImport',
      'blackboard': 'BlackboardImport',
      'ccf':        'CcfImport'
    };
    var dataJson = {
      resource:    resourceMap[ccw_selected_import_format],
      only_file:   true,
      location:    'CcwImport',
      custom_name: 'attachment_url'
    };
    var url = '/uploader/index/0?data_json=' + encodeURIComponent(JSON.stringify(dataJson));

    $(document).one('afterReveal.facebox', function () { ccw_inject_import_fields(stashed); });
    $.facebox.close();
    // Reopen once the close animation clears the shared facebox element.
    setTimeout(function () { $.facebox({'ajax': url}); }, 350);
  }

  function ccw_inject_import_fields(stashed) {
    var $form = $('#file_uploader_form');
    if (!$form.length) return;

    $.each(stashed, function (i, field) {
      if (!$form.find('[name="' + field.name + '"]').length) {
        $('<input type="hidden">').attr('name', field.name).val(field.value).appendTo($form);
      }
    });
    $('<input type="hidden" name="ccw_import_format">').val(ccw_selected_import_format).appendTo($form);
    if (ccw_selected_scorm_completion) {
      $('<input type="hidden" name="ccw_scorm_completion">').val(ccw_selected_scorm_completion).appendTo($form);
    }

    $form.off('submit').on('submit', function () {
      var $button = $form.find('button');
      $button.attr('disabled', '');
      $form.ajaxSubmit({
        success: function (data) {
          var json;
          try {
            json = typeof data === 'string' ? JSON.parse(data) : data;
          } catch (e) {
            $.facebox(data);
            $button.prop('disabled', false);
            return;
          }

          if (json.errors && json.errors.length) {
            ccw_show_import_errors($form, json.errors);
            $button.prop('disabled', false);
          } else if (json.url) {
            window.location.href = json.url;
          } else {
            $button.prop('disabled', false);
          }
        },
        error: function (xhr) {
          var json;
          try {
            json = JSON.parse(xhr.responseText);
          } catch (e) {}
          var messages = (json && json.errors && json.errors.length) ? json.errors : [ccw_generic_error()];
          ccw_show_import_errors($form, messages);
          $button.prop('disabled', false);
        }
      });
      return false;
    });
  }

  function ccw_show_import_errors($form, messages) {
    var $alert = $('<div class="error alert_block" role="alert"><div class="alert_flex"><div class="alert_icon"><i class="error inverted" aria-hidden="true"></i></div><p></p></div></div>');
    $alert.find('p').text(messages.join(', '));
    $form.find('.ccw-import-errors').remove();
    $('<div class="ccw-import-errors"></div>').append($alert).prependTo($form);
  }

  // ---- Expose globals required by inline onclick= attributes in add_popup.html.erb

  window.ccw_init                 = ccw_init;
  window.ccw_select_type          = ccw_select_type;
  window.ccw_select_method        = ccw_select_method;
  window.ccw_select_import_format = ccw_select_import_format;
  window.ccw_select_scorm_completion = ccw_select_scorm_completion;
  window.ccw_go_step              = ccw_go_step;
  window.ccw_go_step_3_back       = ccw_go_step_3_back;
}());
