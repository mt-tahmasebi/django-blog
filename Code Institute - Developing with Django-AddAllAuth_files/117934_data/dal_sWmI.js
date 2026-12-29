/*! createdTime: Mon Aug 24 2026 08:58:40 GMT+0000 (Coordinated Universal Time) */
/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 6787:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $B: function() { return /* binding */ BORDER_PADDING; },
/* harmony export */   AK: function() { return /* binding */ LEFT_DROP_POSITION; },
/* harmony export */   Cr: function() { return /* binding */ CARD_RENDERED_WIDTH; },
/* harmony export */   Cz: function() { return /* binding */ GUIDE_TOOLTIP_CARD; },
/* harmony export */   DM: function() { return /* binding */ DROP_STYLES; },
/* harmony export */   He: function() { return /* binding */ ZOOMED_IMAGE_Z_INDEX; },
/* harmony export */   N1: function() { return /* binding */ ENGAGER_ZINDEX; },
/* harmony export */   PP: function() { return /* binding */ ACTION_CONSTANTS; },
/* harmony export */   Pb: function() { return /* binding */ _WFX_DAP_LITE_ZOOMED_IMAGE; },
/* harmony export */   VX: function() { return /* binding */ RIGHT_DROP_POSITION; },
/* harmony export */   YO: function() { return /* binding */ ENGAGER_THEME; },
/* harmony export */   b3: function() { return /* binding */ CARD_RENDERED_HEIGHT; },
/* harmony export */   bF: function() { return /* binding */ _WFX_DAP_LITE_ROOT; },
/* harmony export */   bt: function() { return /* binding */ NEXT_BUTTON; },
/* harmony export */   e$: function() { return /* binding */ OFFSET; },
/* harmony export */   iy: function() { return /* binding */ DRAG_COLOUR; },
/* harmony export */   lP: function() { return /* binding */ POSITIONS; },
/* harmony export */   mq: function() { return /* binding */ _WFX_DAP_LITE; },
/* harmony export */   nQ: function() { return /* binding */ GUIDE_TOOLTIP_IMAGE_ID; },
/* harmony export */   nR: function() { return /* binding */ GUIDE_TOOLTIP_IMAGE; }
/* harmony export */ });
/* unused harmony export _WFX_DRAGGBLE_ROOT */
var _WFX_DAP_LITE_ROOT = '_wfx_dap_lite_root';
var _WFX_DAP_LITE = '_wfx_dap_lite';
var _WFX_DAP_LITE_ZOOMED_IMAGE = '_wfx_dap_lite_zoomed_image';
var _WFX_DRAGGBLE_ROOT = '.react-draggable';
var CARD_RENDERED_WIDTH = 396;
var CARD_RENDERED_HEIGHT = 220;
var OFFSET = 10;
var GUIDE_TOOLTIP_IMAGE = '#guide-tooltip-image';
var GUIDE_TOOLTIP_IMAGE_ID = 'guide-tooltip-image';
var GUIDE_TOOLTIP_CARD = 'guide-tooltip-card';
var NEXT_BUTTON = "Next";
var ACTION_CONSTANTS;
(function (ACTION_CONSTANTS) {
    ACTION_CONSTANTS["NEXT"] = "NEXT";
    ACTION_CONSTANTS["CLOSE"] = "CLOSE";
})(ACTION_CONSTANTS || (ACTION_CONSTANTS = {}));
var ZOOMED_IMAGE_Z_INDEX = 2147483647;
var ENGAGER_ZINDEX = 41234567890;
var ENGAGER_THEME = {
    borderColor: '#D13B1A',
};
var BORDER_PADDING = 4;
var DRAG_COLOUR = '#19265d';
var RIGHT_DROP_POSITION = { right: '1.25rem' };
var LEFT_DROP_POSITION = { left: '1.25rem' };
var POSITIONS = { RIGHT: 'right-bottom', LEFT: 'left-bottom' };
var DROP_STYLES = {
    position: 'fixed',
    bottom: '1.25rem',
    width: '26.375rem',
    height: '27.125rem',
};


/***/ }),

/***/ 8245:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Xt: function() { return /* binding */ getDapLiteImageRoot; },
/* harmony export */   gg: function() { return /* binding */ getDapLitePanelRoot; },
/* harmony export */   sM: function() { return /* binding */ injectZoomedImagedCardDiv; },
/* harmony export */   ui: function() { return /* binding */ getDapLiteRoot; },
/* harmony export */   wv: function() { return /* binding */ getZoomedImageCardRoot; },
/* harmony export */   xg: function() { return /* binding */ injectDapLitePanelFabDiv; }
/* harmony export */ });
/* unused harmony exports getDraggebleRoot, stopFlowPlay */
/* unused harmony import specifier */ var _WFX_DRAGGBLE_ROOT;
/* unused harmony import specifier */ var getDapLiteBaseInstance;
/* harmony import */ var DapConstants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6787);
/* harmony import */ var index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2613);


var getDapLitePanelRoot = function () {
    var dapLiteRoot = window.rootDocument.getElementById(DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE */ .mq);
    if (dapLiteRoot == null) {
        (0,index__WEBPACK_IMPORTED_MODULE_1__.createDapLiteDiv)();
        dapLiteRoot = window.rootDocument.getElementById(DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE */ .mq);
    }
    return dapLiteRoot === null || dapLiteRoot === void 0 ? void 0 : dapLiteRoot.shadowRoot;
};
var getDapLiteImageRoot = function () {
    var _a;
    return (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.getElementById(DapConstants__WEBPACK_IMPORTED_MODULE_0__/* .GUIDE_TOOLTIP_IMAGE_ID */ .nQ);
};
var getDapLiteRoot = function () {
    var _a;
    return (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.getElementById(DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE_ROOT */ .bF);
};
var getZoomedImageCardRoot = function () {
    var _a;
    return (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.getElementById(DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE_ZOOMED_IMAGE */ .Pb);
};
var getDraggebleRoot = function () {
    var _a;
    return (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.querySelector(_WFX_DRAGGBLE_ROOT);
};
var injectDapLitePanelFabDiv = function () {
    var _a;
    var rootDocument = window.rootDocument;
    var dapLiteReactRender = Object.assign(rootDocument.createElement('div'), { id: DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE_ROOT */ .bF });
    dapLiteReactRender.setAttribute("data-wfx-element", "true");
    dapLiteReactRender.style.pointerEvents = "none";
    (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.appendChild(dapLiteReactRender);
};
var injectZoomedImagedCardDiv = function () {
    var _a;
    var rootDocument = window.rootDocument;
    var dapLiteReactRender = Object.assign(rootDocument.createElement('div'), { id: DapConstants__WEBPACK_IMPORTED_MODULE_0__/* ._WFX_DAP_LITE_ZOOMED_IMAGE */ .Pb });
    dapLiteReactRender.setAttribute("data-wfx-element", "true");
    (_a = getDapLitePanelRoot()) === null || _a === void 0 ? void 0 : _a.appendChild(dapLiteReactRender);
};
var stopFlowPlay = function () {
    var _a;
    (_a = getDapLiteBaseInstance()) === null || _a === void 0 ? void 0 : _a.stopFlowPlay();
};


/***/ }),

/***/ 2613:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createDapLiteDiv: function() { return /* binding */ createDapLiteDiv; },
/* harmony export */   getDapLiteBaseInstance: function() { return /* binding */ getDapLiteBaseInstance; }
/* harmony export */ });
/* unused harmony exports IS_SSO_ENABLED, initDapLite */
/* harmony import */ var DapLiteUtlis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8245);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var _a;

window["__get_navi_styles__"] = true;
var isSSoEnabledBooleanString = (_a = document.currentScript) === null || _a === void 0 ? void 0 : _a.getAttribute('data-wfx-is-sso');
var IS_SSO_ENABLED = isSSoEnabledBooleanString ? JSON.parse(isSSoEnabledBooleanString.toLowerCase()) : false;
window.rootWindow = IS_SSO_ENABLED ? window : window.parent;
window.rootDocument = window.rootWindow.document;
window.dapLiteRootId = '_wfx_dap_lite';
window.dapLiteInnerRootId = '_wfx_dap_lite_root';
var injectShadowRoot = function () {
    var _a, _b, _c, _d, _e, _f;
    var dapLiteShadowDOM = window.rootDocument.createElement('div');
    dapLiteShadowDOM.setAttribute("data-wfx-element", "true");
    dapLiteShadowDOM.id = window.dapLiteRootId;
    window._wfup_inject_css_at = dapLiteShadowDOM.attachShadow({ mode: 'open' });
    var parentElement = window.rootDocument.body;
    var whatfixPopoverElement = (_c = (_a = window.rootWindow) === null || _a === void 0 ? void 0 : _a[(_b = window.rootWindow) === null || _b === void 0 ? void 0 : _b.wfxNamespace]) === null || _c === void 0 ? void 0 : _c._wfx_popover_element;
    if (whatfixPopoverElement) {
        parentElement = whatfixPopoverElement;
    }
    var addElementsToMoveToPopover = (_f = (_d = window.rootWindow) === null || _d === void 0 ? void 0 : _d[(_e = window.rootWindow) === null || _e === void 0 ? void 0 : _e.wfxNamespace]) === null || _f === void 0 ? void 0 : _f._wfx_add_elements_to_move_to_popover;
    if (addElementsToMoveToPopover && !whatfixPopoverElement) {
        addElementsToMoveToPopover(dapLiteShadowDOM);
    }
    parentElement.appendChild(dapLiteShadowDOM);
};
var getDapLiteBaseInstance = function () {
    var _a, _b, _c, _d;
    return (_d = (_c = (_b = (_a = window.rootWindow) === null || _a === void 0 ? void 0 : _a.whatfix) === null || _b === void 0 ? void 0 : _b.DapLiteBase) === null || _c === void 0 ? void 0 : _c.getInstance) === null || _d === void 0 ? void 0 : _d.call(_c);
};
var createDapLiteDiv = function () {
    injectShadowRoot();
    (0,DapLiteUtlis__WEBPACK_IMPORTED_MODULE_0__/* .injectDapLitePanelFabDiv */ .xg)();
    (0,DapLiteUtlis__WEBPACK_IMPORTED_MODULE_0__/* .injectZoomedImagedCardDiv */ .sM)();
};
var initDapLite = function () { return __awaiter(void 0, void 0, void 0, function () {
    var module, DapLiteEntry;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                createDapLiteDiv();
                return [4, Promise.all(/* import() */[__webpack_require__.e(131), __webpack_require__.e(165)]).then(__webpack_require__.bind(__webpack_require__, 165))];
            case 1:
                module = _a.sent();
                DapLiteEntry = module.default;
                window.rootWindow.DapLiteEntry = DapLiteEntry;
                return [2];
        }
    });
}); };
initDapLite();


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = __webpack_module_cache__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	!function() {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = function(module) {
/******/ 			var getter = module && module.__esModule ?
/******/ 				function() { return module['default']; } :
/******/ 				function() { return module; };
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	!function() {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = function(chunkId) {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce(function(promises, key) {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	!function() {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = function(chunkId) {
/******/ 			// return url for filenames based on template
/******/ 			return "dal." + chunkId + ".chunk.js";
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	!function() {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	!function() {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "dal:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = function(url, done, key, chunkId) {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = __webpack_require__.tu(url);
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = function(prev, event) {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach(function(fn) { return fn(event); });
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	!function() {
/******/ 		__webpack_require__.nmd = function(module) {
/******/ 			module.paths = [];
/******/ 			if (!module.children) module.children = [];
/******/ 			return module;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/remotes loading */
/******/ 	!function() {
/******/ 		var chunkMapping = {};
/******/ 		var idToExternalAndNameMapping = {};
/******/ 		__webpack_require__.f.remotes = function(chunkId, promises) {
/******/ 			if(__webpack_require__.o(chunkMapping, chunkId)) {
/******/ 				chunkMapping[chunkId].forEach(function(id) {
/******/ 					var getScope = __webpack_require__.R;
/******/ 					if(!getScope) getScope = [];
/******/ 					var data = idToExternalAndNameMapping[id];
/******/ 					if(getScope.indexOf(data) >= 0) return;
/******/ 					getScope.push(data);
/******/ 					if(data.p) return promises.push(data.p);
/******/ 					var onError = function(error) {
/******/ 						if(!error) error = new Error("Container missing");
/******/ 						if(typeof error.message === "string")
/******/ 							error.message += '\nwhile loading "' + data[1] + '" from ' + data[2];
/******/ 						__webpack_require__.m[id] = function() {
/******/ 							throw error;
/******/ 						}
/******/ 						data.p = 0;
/******/ 					};
/******/ 					var handleFunction = function(fn, arg1, arg2, d, next, first) {
/******/ 						try {
/******/ 							var promise = fn(arg1, arg2);
/******/ 							if(promise && promise.then) {
/******/ 								var p = promise.then(function(result) { return next(result, d); }, onError);
/******/ 								if(first) promises.push(data.p = p); else return p;
/******/ 							} else {
/******/ 								return next(promise, d, first);
/******/ 							}
/******/ 						} catch(error) {
/******/ 							onError(error);
/******/ 						}
/******/ 					}
/******/ 					var onExternal = function(external, _, first) { return external ? handleFunction(__webpack_require__.I, data[0], 0, external, onInitialized, first) : onError(); };
/******/ 					var onInitialized = function(_, external, first) { return handleFunction(external.get, data[1], getScope, 0, onFactory, first); };
/******/ 					var onFactory = function(factory) {
/******/ 						data.p = 1;
/******/ 						__webpack_require__.m[id] = function(module) {
/******/ 							module.exports = factory();
/******/ 						}
/******/ 					};
/******/ 					handleFunction(__webpack_require__, data[2], 0, 0, onExternal, 1);
/******/ 				});
/******/ 			}
/******/ 		}
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/sharing */
/******/ 	!function() {
/******/ 		__webpack_require__.S = {};
/******/ 		var initPromises = {};
/******/ 		var initTokens = {};
/******/ 		__webpack_require__.I = function(name, initScope) {
/******/ 			if(!initScope) initScope = [];
/******/ 			// handling circular init calls
/******/ 			var initToken = initTokens[name];
/******/ 			if(!initToken) initToken = initTokens[name] = {};
/******/ 			if(initScope.indexOf(initToken) >= 0) return;
/******/ 			initScope.push(initToken);
/******/ 			// only runs once
/******/ 			if(initPromises[name]) return initPromises[name];
/******/ 			// creates a new share scope if needed
/******/ 			if(!__webpack_require__.o(__webpack_require__.S, name)) __webpack_require__.S[name] = {};
/******/ 			// runs all init snippets from all modules reachable
/******/ 			var scope = __webpack_require__.S[name];
/******/ 			var warn = function(msg) {
/******/ 				if (typeof console !== "undefined" && console.warn) console.warn(msg);
/******/ 			};
/******/ 			var uniqueName = "dal";
/******/ 			var register = function(name, version, factory, eager) {
/******/ 				var versions = scope[name] = scope[name] || {};
/******/ 				var activeVersion = versions[version];
/******/ 				if(!activeVersion || (!activeVersion.loaded && (!eager != !activeVersion.eager ? eager : uniqueName > activeVersion.from))) versions[version] = { get: factory, from: uniqueName, eager: !!eager };
/******/ 			};
/******/ 			var initExternal = function(id) {
/******/ 				var handleError = function(err) { warn("Initialization of sharing external failed: " + err); };
/******/ 				try {
/******/ 					var module = __webpack_require__(id);
/******/ 					if(!module) return;
/******/ 					var initFn = function(module) { return module && module.init && module.init(__webpack_require__.S[name], initScope); }
/******/ 					if(module.then) return promises.push(module.then(initFn, handleError));
/******/ 					var initResult = initFn(module);
/******/ 					if(initResult && initResult.then) return promises.push(initResult['catch'](handleError));
/******/ 				} catch(err) { handleError(err); }
/******/ 			}
/******/ 			var promises = [];
/******/ 			switch(name) {
/******/ 			}
/******/ 			if(!promises.length) return initPromises[name] = 1;
/******/ 			return initPromises[name] = Promise.all(promises).then(function() { return initPromises[name] = 1; });
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/trusted types policy */
/******/ 	!function() {
/******/ 		var policy;
/******/ 		__webpack_require__.tt = function() {
/******/ 			// Create Trusted Type policy if Trusted Types are available and the policy doesn't exist yet.
/******/ 			if (policy === undefined) {
/******/ 				policy = {
/******/ 					createScriptURL: function(url) { return url; }
/******/ 				};
/******/ 				if (typeof trustedTypes !== "undefined" && trustedTypes.createPolicy) {
/******/ 					try {
/******/ 						policy = trustedTypes.createPolicy("we-framework-trust-policy", policy);
/******/ 					} catch (e) {
/******/ 						console.warn('Could not create trusted-types policy "we-framework-trust-policy"');
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 			return policy;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/trusted types script url */
/******/ 	!function() {
/******/ 		__webpack_require__.tu = function(url) { return __webpack_require__.tt().createScriptURL(url); };
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	!function() {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	!function() {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			345: 0,
/******/ 			547: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = function(chunkId, promises) {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise(function(resolve, reject) { installedChunkData = installedChunks[chunkId] = [resolve, reject]; });
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = function(event) {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = function(parentChunkLoadingFunction, data) {
/******/ 			var chunkIds = data[0];
/******/ 			var moreModules = data[1];
/******/ 			var runtime = data[2];
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some(function(id) { return installedChunks[id] !== 0; })) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkdal"] = self["webpackChunkdal"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	}();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// module cache are used so entry inlining is disabled
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	var __webpack_exports__ = __webpack_require__(2613);
/******/ 	
/******/ })()
;