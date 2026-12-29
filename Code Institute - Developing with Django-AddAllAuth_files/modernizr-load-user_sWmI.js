if(!(is_mobile_app_mode() && window.innerWidth > 768)){
	Modernizr.load([
        {
		// Polyfill placeholder support for browsers without it
		test: Modernizr.placeholder,
		nope: '/javascripts/plugins/jquery.placeholder.js',
		complete : function () {
				if(typeof $('input').placeholder == 'function') {
					$('input').placeholder();
				}
			}
		}
	]);
}

// Responsive Adjustments
var busy_loading_menu = false,
    menu_scripts_loaded = false,
    mobile_menu_on = false,
    ajax_menu_loaded = false;
		page_title_updated = false;

var rightOptions_padding_side = ($('html').attr('dir') != 'RTL') ? 'padding-right' : 'padding-left';
var tabnav_padding_start = parseInt($('#centreColumn .tabnav').css(rightOptions_padding_side));

function responsive_update() {
	if(!(is_mobile_app_mode() && globalWindowWidth > 768)){

		// Back to Top link
		if (($('#wrapper').outerHeight() > $(window).height()) && (globalWindowWidth < 768)) {
			$('html:not(.ie8) a.back-to-top').css('display','block');
		} else {
			$('html:not(.ie8) a.back-to-top').css('display','none');
		}

		fix_mobile_title_wrapping();

		//remove large width attributes for table columns in small resolutions
		$('table:not(.notFixed) th, table:not(.notFixed) td').each(function(){
			if(globalWindowWidth < 480){
				if(typeof $(this).attr('width') != 'undefined' && parseInt($(this).attr('width')) > 80){
					$(this).attr('desktop-width', $(this).attr('width'));
					if(parseInt($(this).attr('width')) < 300){
						$(this).attr('width', '25%');
					}else{
						$(this).removeAttr('width');
					}
				}
			}else{
				if(typeof $(this).attr('desktop-width') != 'undefined'){
					$(this).attr('width', $(this).attr('desktop-width'));
					$(this).removeAttr('desktop-width');
				}
			}
		});

	//fix colspan where necesary
		$('table.fixColspan td').each(function(){
			if($(this).siblings('td').length == 0 && typeof $(this).attr('colspan') != 'undefined'){
				if(globalWindowWidth < 768){
					$(this).attr('desktop-colspan', $(this).attr('colspan'));
					$(this).attr('colspan', $(this).parent().next().children('td:visible').length);
				}else{
					if($(this).attr('desktop-colspan') != 'undefined'){
						$(this).attr('colspan', $(this).attr('desktop-colspan'));
						$(this).removeAttr('desktop-colspan');
					}
				}
			}
		});
	}

	//move alerts
  	if(globalWindowWidth < 768){
			//move alerts after subheading
			if($('.pageHeading').prevAll('#alerts').length > 0){
				$('.pageHeading').first().after($('#centreColumn #alerts, #centreColumn div.info, #centreColumn div.warning, #centreColumn div.error'));
				$('#centreColumn div.info, #centreColumn div.warning, #centreColumn div.error').each(function(){
					if(!/display:( |)none/i.test($(this).attr('style'))){
						$(this).show();
					}
				});
			}

			//adjust tabnav padding if there are rightOptions
		if($('#centreColumn .tabnav').siblings('.optionsRight').length && $('#centreColumn .tabnav').parent('.inline_tabs_options').length == 0) {
				$('#centreColumn .tabnav').css(rightOptions_padding_side, '7px');
			}

	}else{
			//move alerts before subheading
			if($('.pageHeading').nextAll('#alerts').length > 0){
				$('.pageHeading').first().before($('#centreColumn > #alerts, #centreColumn > div.info, #centreColumn > div.warning, #centreColumn > div.error'));
				$('#centreColumn > div.info, #centreColumn > div.warning, #centreColumn > div.error').each(function(){
					if(!/display:( |)none/i.test($(this).attr('style'))){
						$(this).show();
					}
				});
			}

			//add padding to tabnav if there are rightOptions
			if($('#centreColumn .tabnav').siblings('.optionsRight').length && $('#centreColumn .tabnav').parent('.inline_tabs_options').length == 0) {
				$('#centreColumn .tabnav').css(rightOptions_padding_side, $('#centreColumn .tabnav').siblings('.optionsRight').outerWidth() + tabnav_padding_start);
			}
  	}

	//remove extra page headings
  if($('.pageHeading').length > 1 && $('#fixedSectionHeader').length == 0){
		$('.pageHeading').each(function(index){
			if(index > 0){
				$(this).children('h2:not(.evo-page-heading)').remove();
				$(this).children('h1, h2.evo-page-heading').first().before('<div class="clearfix"></div>');
				$(this).children('h1, h2.evo-page-heading').first().unwrap();
			}
		});
	}

	//adjust tabnav padding based on right options
	$('.tabsRight').each(function(){
		if($(this).siblings('.tabnav').length){
			$(this).siblings('.tabnav').css(rightOptions_padding_side, $(this).outerWidth());
		}else if($(this).parent().siblings('.tabnav').length){
			$(this).parent().siblings('.tabnav').css(rightOptions_padding_side, $(this).outerWidth());
		}
	});

	var hasRotated = false;
	//set colspan for the last row
	if($('table.fixColspan tr:last-child td:first-child').length > 0 && typeof $('table.fixColspan tr:last-child td:first-child').attr('colspan') != 'undefined'){
		var $last_row = $('table.fixColspan tr:last-child td:first-child').first();
		var $period_row = $('table.fixColspan tr td:only-child').parent().prev().children('td[colspan]:first-child');
		var mobile_colspan = $('table.fixColspan input').length > 0 ? 3 : 2;
		if(typeof $last_row.attr('desktop-colspan') == 'undefined'){
  			$last_row.attr('desktop-colspan', $last_row.attr('colspan'));
		}
		if($period_row.length){
			$period_row.each(function(){
				if(typeof $(this).attr('desktop-colspan') == 'undefined'){
					$(this).attr('desktop-colspan', $(this).attr('colspan'));
				}
			});
		}
  		if(globalWindowWidth <= 768){
  			$last_row.attr('colspan', mobile_colspan);
  			if($period_row.length){
  				$period_row.attr('colspan', mobile_colspan);
  			}
  			hasRotated = true;
  		}else{
			$last_row.attr('colspan', $last_row.attr('desktop-colspan'));
  			if($period_row.length && hasRotated){
  				$period_row.attr('colspan', $period_row.attr('desktop-colspan'));
  			}
  		}
	}

	if(!page_title_updated){
		if(typeof title_text_override != 'undefined') {
			updatePageTitle(title_text_override);
		} else {
			updatePageTitle();
		}
		page_title_updated = true;
	}

	Response.create([
		 {
			prop: "device-pixel-ratio",
			prefix: "pixel-density-"
		 },{
			prop: "width",
			breakpoints: [0, 320, 560, 980]
		 }
	]);
}

// THarray maps one slot per body cell; a colspan=N header must occupy N of them
// or every later label shifts and mislabels real data.
function responsive_cell_headers(table) {
  try {
    var THarray = [];
    var ths = table.getElementsByTagName("th");
    for (var i = 0; i < ths.length; i++) {
      var source = ths[i];
      if (source.getElementsByTagName('a').length > 0) {
        source = source.getElementsByTagName('a').item(0);
      }
      var span = parseInt(ths[i].getAttribute('colspan'), 10);
      // Label the span's last cell: "Name" over avatar+name belongs on the text.
      for (var pad = 1; pad < (span > 0 ? span : 1); pad++) {
        THarray.push(null);
      }
      // A blank th (e.g. the select-all checkbox) must not emit a bare ": " label.
      var label = responsive_cell_header_label(source);
      THarray.push(label === '' ? null : label);
    }
    var styleElm = document.createElement("style"), styleSheet;
    document.head.appendChild(styleElm);
    styleSheet = styleElm.sheet;
    var randomClass = 'rc' + Math.random().toString(36).substring(7); // when generated if first letter is numeric, insertRule throws error so appending rc.
    $(table).addClass(randomClass);
    for (var i = 0; i < THarray.length; i++) {
      if (THarray[i] === null) continue;
      styleSheet.insertRule(
        '.' + randomClass + ' td:nth-child(' + (i + 1) + ')::before {content:"' + THarray[i] + ': ";}', styleSheet.cssRules.length
      );
    }
  } catch (e) {
    console.log("responsive_cell_headers(): " + e);
  }
}

// Headers mix the visible label with screen-reader text, sub-captions and cells
// that are themselves hidden while stacked, so those are dropped before reading
// the text or they concatenate into the label ("Select allName").
// Escaping is required: one unescaped quote or backslash aborts the whole
// insertRule loop, and the caller's catch only logs.
function responsive_cell_header_label(element) {
  const clone = element.cloneNode(true);
  const noise = clone.querySelectorAll('.textOffScreen, .hide_on_inline_table, .no-print, input, label, script');
  for (let i = 0; i < noise.length; i++) {
    noise[i].parentNode.removeChild(noise[i]);
  }
  return (clone.textContent || '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"');
}

function move_profile_img(imagePath) {
	$(imagePath).each(function() {
		$(this).parent().addClass("oldProfileImg");
		if($(this).parent().next().children('a').length){
			var link = $(this).parent().next().children('a').first().attr('href');
			$(this).clone().prependTo($(this).parent().next()).wrap('<span class="newProfileImg"><a href="'+link+'" aria-hidden="true" tabindex="-1"></a></span>');
		}else{
			$(this).clone().prependTo($(this).parent().next()).wrap('<span class="newProfileImg"></span>');
		}
	});
}

function move_leftcolumn_img() {
	//move left column image to page heading
	$("#centreColumn .pageHeading").wrapInner("<div></div>");
	$(".flexbox #centreColumn .pageHeading").addClass("flex");

	var leftImg = false;
	if($('body:not(.catalog_class) #leftColumn').find('>:first-child').prop('tagName') == 'IMG'){
		leftImg = $('#leftColumn').find('>:first-child');
	}else if($('body:not(.catalog_class) #leftColumn').find('>:nth-child(2)').prop('tagName') == 'IMG'){
		leftImg = $('#leftColumn').find('>:nth-child(2)');
	}else if($('body:not(.catalog_class) #leftColumn > .user_logo').length > 0){
		leftImg = $('#leftColumn > .user_logo');
	}else if($('body:not(.catalog_class) #leftColumn > .img_crop_wrap > img').length > 0){
		leftImg = $('#leftColumn > .img_crop_wrap > img');
	}
	if(leftImg){
		var newImg = leftImg.clone();
		newImg.attr('id', 'fromLeft');
		$('.pageHeading').append(newImg);
	}
}

function mobile_section_list_adjustment(){
	$('td.draggable_section_handle img + a').removeAttr('style');
	$('td.draggable_section_handle img + a').each(function(){
		if($(this).outerHeight() > 25){
			$(this).css('line-height', '16px');
		}
	});
}

function on_resize_actions(){
    responsive_update();
    tabnav_adjustment('#centreColumn');

    mobile_section_list_adjustment();
}

if(!is_mobile_app_mode()){
    $(window).resize(function(){
        globalWindowWidth = $(window).width();
        on_resize_actions();
	});
}
