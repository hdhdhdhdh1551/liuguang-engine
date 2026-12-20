export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createAppHandler = function() {
            return (()=>{
                var __webpack_modules__ = {
                    "./src/manifest.json" (module) {
                        "use strict";
                        module.exports = JSON.parse('{"package":"com.migulu.hamidashi","name":"常轨脱离Creative","versionName":"1.0.11","versionCode":14,"minPlatformVersion":1000,"icon":"/common/logo.png","deviceTypeList":["watch"],"features":[{"name":"system.app"},{"name":"system.router"},{"name":"system.storage"},{"name":"system.brightness"},{"name":"system.file"},{"name":"system.prompt"},{"name":"system.device"},{"name":"system.interconnect"}],"config":{"logLevel":"log","designWidth":336},"router":{"entry":"pages/index","pages":{"pages/index":{"component":"index"},"pages/detail":{"component":"detail"},"pages/about":{"component":"about"},"pages/settings":{"component":"settings"},"pages/more":{"component":"more"},"pages/cgs":{"component":"cgs"},"pages/lct":{"component":"lct"},"pages/cgimport":{"component":"cgimport"},"pages/cgdiag":{"component":"cgdiag"}}},"minAPILevel":1,"packageInfo":{"toolkit":"2.0.5","timeStamp":"2026-06-14T06:21:50.170Z","node":"v22.17.1","platform":"win32","arch":"x64","component":true}}');
                    }
                };
                var __webpack_module_cache__ = {};
                function __webpack_require__(moduleId) {
                    var cachedModule = __webpack_module_cache__[moduleId];
                    if (void 0 !== cachedModule) return cachedModule.exports;
                    var module = __webpack_module_cache__[moduleId] = {
                        exports: {}
                    };
                    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
                    return module.exports;
                }
                (()=>{
                    __webpack_require__.g = (()=>{
                        if ('object' == typeof globalThis) return globalThis;
                        try {
                            return this || new Function('return this')();
                        } catch (e) {
                            if ('object' == typeof window) return window;
                        }
                    })();
                })();
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.11";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.11";
                })();
                (()=>{
                    var $app_style$ = [];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _device = _interopRequireDefault($app_require$1("@app-module/system.device"));
                        function _interopRequireDefault(obj) {
                            return obj && obj.__esModule ? obj : {
                                default: obj
                            };
                        }
                        var _default = exports.default = {
                            onCreate () {
                                console.log("app created");
                                try {
                                    var g = __webpack_require__.g;
                                    g.__shape = {
                                        name: 'band',
                                        w: 336,
                                        h: 480,
                                        fontScale: 1
                                    };
                                    var detectShape = function (info) {
                                        var w = info && info.screenWidth || 336;
                                        var h = info && info.screenHeight || 480;
                                        var shape = {
                                            name: 'band',
                                            w: w,
                                            h: h,
                                            fontScale: 1
                                        };
                                        if (466 === w && 466 === h) shape = {
                                            name: 'round',
                                            w: w,
                                            h: h,
                                            fontScale: 1
                                        };
                                        else if (192 === w && 490 === h) shape = {
                                            name: 'capsule',
                                            w: w,
                                            h: h,
                                            fontScale: 0.9
                                        };
                                        else if (432 === w && 514 === h) shape = {
                                            name: 'rw6',
                                            w: w,
                                            h: h,
                                            fontScale: 1.05
                                        };
                                        else if (336 !== w || 480 !== h) shape = {
                                            name: 'custom',
                                            w: w,
                                            h: h,
                                            fontScale: Math.min(1.1, Math.max(0.85, w / 336))
                                        };
                                        g.__shape = shape;
                                        console.log("shape detected", shape.name, w, h);
                                    };
                                    _device.default.getInfo({
                                        success: detectShape,
                                        fail: function () {}
                                    });
                                } catch (err) {}
                            },
                            onDestroy () {
                                console.log("app destroyed");
                            }
                        };
                    };
                    $app_script$({}, $app_exports$, $app_require$1);
                    $app_exports$.default.style = $app_style$;
                    $app_exports$.default.manifest = __webpack_require__("./src/manifest.json");
                    var $translateStyle$ = function(value) {
                        if ('string' == typeof value) return Object.fromEntries(value.split(';').filter((item)=>Boolean(item && item.trim())).map((item)=>{
                            const matchs = item.match(/([^:]+):(.*)/);
                            if (matchs && matchs.length > 2) return [
                                matchs[1].trim().replace(/-([a-z])/g, (_, match)=>match.toUpperCase()),
                                matchs[2].trim()
                            ];
                            return [];
                        }));
                        return value;
                    };
                    __webpack_require__.g.$translateStyle$ = $translateStyle$;
                })();
            })();
        };
        return createAppHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
