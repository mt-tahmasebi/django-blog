var $curr_script = document.currentScript || _currentScript()
var wfxNamespace = $curr_script.getAttribute("data-wfx-namespace")
var wfxNamespaceObj = wfxNamespace && window[wfxNamespace] ? window[wfxNamespace] : window;
var _wfx_refresh = wfxNamespaceObj._wfx_refresh;
var _wfx_refresh_tips = wfxNamespaceObj._wfx_refresh_tips;
var _wfx_refresh_actions = wfxNamespaceObj._wfx_refresh_actions;
var _wfx_integration_cb = wfxNamespaceObj._wfx_integration_cb;
var ___embed = wfxNamespaceObj.___embed;
var _wfx_smart_tips = wfxNamespaceObj._wfx_smart_tips;
var _wfx_run = wfxNamespaceObj._wfx_run;
var _wfx_run_position = wfxNamespaceObj._wfx_run_position;
var _wfx_live = wfxNamespaceObj._wfx_live;
var _wfx_live_popup = wfxNamespaceObj._wfx_live_popup;
var _wfx_is_live = wfxNamespaceObj._wfx_is_live;
var _wfx_close_live = wfxNamespaceObj._wfx_close_live;
var _wfx_start_smart_tips = wfxNamespaceObj._wfx_start_smart_tips;
var _wfx_stop_smart_tips = wfxNamespaceObj._wfx_stop_smart_tips;
var _wfx_complete_step = wfxNamespaceObj._wfx_complete_step;
var _wfx_notify = wfxNamespaceObj._wfx_notify;
var _wfx_notification_hide = wfxNamespaceObj._wfx_notification_hide;
var _wfx_search = wfxNamespaceObj._wfx_search;
var _wfx_stop_user_actions = wfxNamespaceObj._wfx_stop_user_actions;
var _wfx_start_user_actions = wfxNamespaceObj._wfx_start_user_actions;
var _wfx_user_actions_perf_summary = wfxNamespaceObj._wfx_user_actions_perf_summary;
var _wfx_highlight_user_actions = wfxNamespaceObj._wfx_highlight_user_actions;
var _wfx_widget_open = wfxNamespaceObj._wfx_widget_open;
var _wfx_tasker_open = wfxNamespaceObj._wfx_tasker_open;
var _wfx_widgets_close = wfxNamespaceObj._wfx_widgets_close;
var _wfx_app_user = wfxNamespaceObj._wfx_app_user;
var _wfx_assistant = wfxNamespaceObj._wfx_assistant;
var _wfx_stop_assistant = wfxNamespaceObj._wfx_stop_assistant;
var _wfx_flow = wfxNamespaceObj._wfx_flow;
var _wfx_custom_refresh = wfxNamespaceObj._wfx_custom_refresh;
var wfx_is_playing__ = wfxNamespaceObj.wfx_is_playing__;
var wfx_send_play_state__ = wfxNamespaceObj.wfx_send_play_state__;
var wfx_set_play_state__ = wfxNamespaceObj.wfx_set_play_state__;
var _wfx_flow_list = wfxNamespaceObj._wfx_flow_list;
var _wfx_onload = wfxNamespaceObj._wfx_onload;
var __wfx_editor = wfxNamespaceObj.__wfx_editor;
var _wfx_autoexecute_flow = wfxNamespaceObj._wfx_autoexecute_flow;
var _wfx_autotest_flow = wfxNamespaceObj._wfx_autotest_flow;
var _wfx_autotest_last_step = wfxNamespaceObj._wfx_autotest_last_step;
var _wfx_testcase_run = wfxNamespaceObj._wfx_testcase_run;
var _wfx_auto_test = wfxNamespaceObj._wfx_auto_test;
var _wfx_add_logger = wfxNamespaceObj._wfx_add_logger;
var _wfx_log = wfxNamespaceObj._wfx_log;
var _wfx_desktop_player_version = wfxNamespaceObj._wfx_desktop_player_version;
var _wfx_get_all_flows = wfxNamespaceObj._wfx_get_all_flows;
var _wfx_parent_refrence = wfxNamespaceObj._wfx_parent_refrence;
var _wfx_settings = wfxNamespaceObj._wfx_settings;
var _wfx_data = wfxNamespaceObj._wfx_data;
var _wfx_mobile_live = wfxNamespaceObj._wfx_mobile_live;
var _wfx_mobile_live_popup = wfxNamespaceObj._wfx_mobile_live_popup;
var _wfx_validate_selector = wfxNamespaceObj._wfx_validate_selector;
var _wfx_get_auto_tags = wfxNamespaceObj._wfx_get_auto_tags;
var _wfx_get_role_tags = wfxNamespaceObj._wfx_get_role_tags;
var _wfx_debug_finder = wfxNamespaceObj._wfx_debug_finder;
var _wfx_stop = wfxNamespaceObj._wfx_stop;
var _wfx_error_handler = wfxNamespaceObj._wfx_error_handler;
var _wfx_analytics_user_properties = wfxNamespaceObj._wfx_analytics_user_properties;
var _wfx_autotest_debug_finder = wfxNamespaceObj._wfx_autotest_debug_finder;
var _wfx_analyze_finder = wfxNamespaceObj._wfx_analyze_finder;
var _wfx_debug_panel = wfxNamespaceObj._wfx_debug_panel;
var _wfx_sc_app_name = wfxNamespaceObj._wfx_sc_app_name;
var _wfx_show_sc_config = wfxNamespaceObj._wfx_show_sc_config;
var _wfx_show_finder_config = wfxNamespaceObj._wfx_show_finder_config;
var _wfx_get_selector = wfxNamespaceObj._wfx_get_selector;
var _wfx_nfr_logs = wfxNamespaceObj._wfx_nfr_logs;
var _wfx_mobile_log = wfxNamespaceObj._wfx_mobile_log;
var _wfx_getCustomValueFromExtStorage = wfxNamespaceObj._wfx_getCustomValueFromExtStorage;
var _wfx_setCustomValueInExtStorage = wfxNamespaceObj._wfx_setCustomValueInExtStorage;
var __wfx_embed_wnd_ref = wfxNamespaceObj.__wfx_embed_wnd_ref;
var _wfx_ga = wfxNamespaceObj._wfx_ga;
var _wfx_widget = wfxNamespaceObj._wfx_widget;
var _wfx_tasker = wfxNamespaceObj._wfx_tasker;
var _wfx_play_state = wfxNamespaceObj._wfx_play_state;
var _wfx_flow_popup = wfxNamespaceObj._wfx_flow_popup;
if (window != wfxNamespaceObj) {
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_smart_tips') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_smart_tips') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_smart_tips').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_smart_tips',{
get: function() {
return window._wfx_smart_tips || _wfx_smart_tips;
},
set: function(value) {
window._wfx_smart_tips = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_flow',{
get: function() {
return window._wfx_flow || _wfx_flow;
},
set: function(value) {
window._wfx_flow = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_custom_refresh') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_custom_refresh') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_custom_refresh').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_custom_refresh',{
get: function() {
return window._wfx_custom_refresh || _wfx_custom_refresh;
},
set: function(value) {
window._wfx_custom_refresh = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_onload') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_onload') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_onload').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_onload',{
get: function() {
return window._wfx_onload || _wfx_onload;
},
set: function(value) {
window._wfx_onload = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_widget') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_widget') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_widget').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_widget',{
get: function() {
return window._wfx_widget || _wfx_widget;
},
set: function(value) {
window._wfx_widget = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_tasker') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_tasker') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_tasker').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_tasker',{
get: function() {
return window._wfx_tasker || _wfx_tasker;
},
set: function(value) {
window._wfx_tasker = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_settings') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_settings') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_settings').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_settings',{
get: function() {
return window._wfx_settings || _wfx_settings;
},
set: function(value) {
window._wfx_settings = value;
}
});
}
if(!Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow_popup') ||(Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow_popup') && Object.getOwnPropertyDescriptor(wfxNamespaceObj, '_wfx_flow_popup').configurable)) {
Object.defineProperty(wfxNamespaceObj,'_wfx_flow_popup',{
get: function() {
return window._wfx_flow_popup || _wfx_flow_popup;
},
set: function(value) {
window._wfx_flow_popup = value;
}
});
}
} 
function _currentScript() {
    try {
        throw new Error();
    } catch (err) {
        var stackDetails = err.stack.split('\n');
        var scriptContent = null;
        // Extract script content from the stack trace
        for (var i = 0; i < stackDetails.length; i++) {
            var line = stackDetails[i].trim();
            var match = line.match(/(?:at\s+)?(?:\S+\s+)?(?:\(?.*\)?@)?(\S+):(\d+):(\d+)/);
            if (match) {
                var fileName = match[1];
                var lineNumber = parseInt(match[2], 10);
                var columnNumber = parseInt(match[3], 10);
                if (fileName && lineNumber && columnNumber) {
                    scriptContent = stackDetails[i];
                    break;
                }
            }
        }
        // Find the script element by content
        if (scriptContent) {
            var scripts = document.getElementsByTagName('script');
            for (var i = 0; i < scripts.length; i++) {
                if (scripts[i].src && scriptContent.indexOf(scripts[i].src) !== -1) {
                    return scripts[i];
                }
            }
        }
        // If no match, return null
        return null;
    }
}
