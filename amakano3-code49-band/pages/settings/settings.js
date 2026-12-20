export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            return (()=>{
                var __webpack_modules__ = {};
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
                var $app_style$ = [
                    [
                        [
                            [
                                0,
                                "page"
                            ]
                        ],
                        {
                            backgroundColor: "#070a18",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bcg"
                            ]
                        ],
                        {
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            top: 0,
                            left: 0,
                            zIndex: -1
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bt"
                            ]
                        ],
                        {width: "100%", 
                            position: "absolute",
                            bottom: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hd"
                            ]
                        ],
                        {width: "100%", 
                            position: "absolute",
                            top: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "scroll"
                            ]
                        ],
                        {
                            height: "400px",
                            textAlign: "left",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            zIndex: 0,
                            flex: 1,
                            width: "90%"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "header"
                            ]
                        ],
                        {
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            marginTop: "20px",
                            marginRight: "20px",
                            marginBottom: "20px",
                            marginLeft: "20px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "title"
                            ]
                        ],
                        {
                            fontSize: "36px",
                            color: "#eef1ff",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "back-btn"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "15px",
                            top: "15px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "setting-section"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            alignItems: "center",
                            width: "100%",
                            backgroundColor: "rgba(30, 37, 72, 0.86)",
                            borderRadius: "24px",
                            paddingTop: "12px",
                            paddingRight: "12px",
                            paddingBottom: "12px",
                            paddingLeft: "12px",
                            marginBottom: "12px",
                            borderTopColor: "rgba(148, 163, 255, 0.22)",
                            borderRightColor: "rgba(148, 163, 255, 0.22)",
                            borderBottomColor: "rgba(148, 163, 255, 0.22)",
                            borderLeftColor: "rgba(148, 163, 255, 0.22)",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "section-title"
                            ]
                        ],
                        {
                            fontSize: "26px",
                            color: "#eef1ff",
                            fontWeight: "bold",
                            marginBottom: "8px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "switch-row"
                            ]
                        ],
                        {
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            width: "90%",
                            paddingTop: "8px",
                            paddingRight: "0",
                            paddingBottom: "8px",
                            paddingLeft: "0",
                            borderBottomStyle: "none"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "switch-label"
                            ]
                        ],
                        {
                            fontSize: "26px",
                            color: "#eef1ff",
                            fontWeight: "bold",
                            flex: 1
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "switch-label2"
                            ]
                        ],
                        {
                            fontSize: "20px",
                            color: "#eef1ff",
                            fontWeight: "bold",
                            flex: 1
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "switch"
                            ]
                        ],
                        {
                            marginLeft: "15px",
                            height: "30px",
                            width: "70px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "slider"
                            ]
                        ],
                        {
                            width: "90%",
                            marginTop: "8px",
                            marginBottom: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "slider-labels"
                            ]
                        ],
                        {
                            flexDirection: "row",
                            justifyContent: "space-between",
                            width: "90%",
                            marginTop: "6px",
                            marginBottom: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "label"
                            ]
                        ],
                        {
                            fontSize: "22px",
                            color: "#aab3d6"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "current-value"
                            ]
                        ],
                        {
                            fontSize: "22px",
                            color: "#8b94bb",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "reset"
                            ]
                        ],
                        {
                            fontSize: "24px",
                            color: "#ea6c6c",
                            fontWeight: "bold",
                            marginTop: "15px",
                            paddingTop: "8px",
                            paddingRight: "16px",
                            paddingBottom: "8px",
                            paddingLeft: "16px",
                            borderTopColor: "#ea6c6c",
                            borderRightColor: "#ea6c6c",
                            borderBottomColor: "#ea6c6c",
                            borderLeftColor: "#ea6c6c",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(234, 108, 108, 0.1)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "preview-area"
                            ]
                        ],
                        {
                            width: "95%",
                            minHeight: "80px",
                            backgroundColor: "rgba(255, 255, 255, 0.06)",
                            borderRadius: "16px",
                            borderTopColor: "rgba(148, 163, 255, 0.22)",
                            borderRightColor: "rgba(148, 163, 255, 0.22)",
                            borderBottomColor: "rgba(148, 163, 255, 0.22)",
                            borderLeftColor: "rgba(148, 163, 255, 0.22)",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            paddingTop: "12px",
                            paddingRight: "12px",
                            paddingBottom: "12px",
                            paddingLeft: "12px",
                            marginTop: "8px",
                            marginBottom: "8px",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "preview-text"
                            ]
                        ],
                        {
                            color: "#eef1ff",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "color-picker"
                            ]
                        ],
                        {
                            flexDirection: "row",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            width: "100%",
                            marginTop: "8px",
                            marginBottom: "4px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "color-option"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            alignItems: "center",
                            marginLeft: "12px",
                            marginRight: "12px",
                            paddingTop: "4px",
                            paddingRight: "4px",
                            paddingBottom: "4px",
                            paddingLeft: "4px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.04)",
                            width: "40px",
                            position: "relative"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "color-circle"
                            ]
                        ],
                        {
                            width: "36px",
                            height: "36px",
                            borderRadius: "16px",
                            borderTopColor: "#dddddd",
                            borderRightColor: "#dddddd",
                            borderBottomColor: "#dddddd",
                            borderLeftColor: "#dddddd",
                            borderStyle: "solid",
                            borderTopWidth: "2px",
                            borderRightWidth: "2px",
                            borderBottomWidth: "2px",
                            borderLeftWidth: "2px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "color-name"
                            ]
                        ],
                        {
                            fontSize: "12px",
                            color: "#aab3d6",
                            marginTop: "4px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "color-check"
                            ]
                        ],
                        {
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            width: "18px",
                            height: "18px",
                            borderRadius: "9px",
                            backgroundColor: "#38bdf8",
                            color: "white",
                            fontSize: "14px",
                            textAlign: "center",
                            lineHeight: "18px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hint-text"
                            ]
                        ],
                        {
                            fontSize: "20px",
                            color: "#8b94bb",
                            textAlign: "center",
                            marginTop: "4px"
                        }
                    ]
                ];
                var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                    "use strict";
                    Object.defineProperty(exports, "__esModule", {
                        value: true
                    });
                    exports.default = void 0;
                    var _system = _interopRequireDefault($app_require$1("@app-module/system.router"));
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.prompt"));
                    var _system4 = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        data: {
                            textSpeed: 15,
                            fontSize: 22,
                            autoPlayDelay: 1600,
                            screenAlwaysOn: true,
                            boldText: false,
                            skipOnlyRead: true,
                            skipH: false,
                            hideSprites: false,
                            playerName: 'Zichen',
                            quickMode: false,
                            brightness: 80,
                            brightnessMax: 100,
                            animEnabled: true,
                            autoPlayOnEnter: false,
                            quickSpeed: 50,
                            dialogDim: 0,
                            smartPreload: true,
                            smartTiming: true,
                            unreadColor: '#ffffff',
                            readColor: '#d495d4',
                            previewText: "点击这里预览文本播放效果",
                            previewTimeoutIds: [],
                            unreadColors: [
                                {
                                    name: '白色',
                                    color: '#ffffff'
                                },
                                {
                                    name: '淡蓝',
                                    color: '#a0d2ff'
                                },
                                {
                                    name: '淡灰',
                                    color: '#cccccc'
                                },
                                {
                                    name: '淡紫',
                                    color: '#e6a0ff'
                                }
                            ],
                            readColors: [
                                {
                                    name: '淡紫',
                                    color: '#e6a0ff'
                                },
                                {
                                    name: '蓝色',
                                    color: '#6688cc'
                                },
                                {
                                    name: '灰色',
                                    color: '#aaaaaa'
                                },
                                {
                                    name: '白色',
                                    color: '#ffffff'
                                }
                            ]
                        },
                        onInit () {
                                if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; setTimeout(function () { try { if (!__selfCg.__destroyed) __selfCg.__initCgReceiver(); } catch (e) {} }, 15000); } 
                            this.loadSettings();
                        },
                        onDestroy () {
                            this.__destroyed = true;
                            this.clearAllTimeouts();
                        },
                        back () {
                            this.saveSettings();
                            _system.default.back();
                        },
                        onBackPress () {
                            this.saveSettings();
                            return false;
                        },
                        loadSettings () {
                            var __selfSet = this;
                            var __keyPropLoad = { textSpeedSetting: 'textSpeed', fontSizeSetting: 'fontSize', autoPlayDelaySetting: 'autoPlayDelay', screenAlwaysOnSetting: 'screenAlwaysOn', boldTextSetting: 'boldText', skipOnlyReadSetting: 'skipOnlyRead', skipHSetting: 'skipH', hideSpritesSetting: 'hideSprites', playerNameSetting: 'playerName', quickModeSetting: 'quickMode', unreadColorSetting: 'unreadColor', readColorSetting: 'readColor', brightnessSetting: 'brightness', animEnabledSetting: 'animEnabled', autoPlayOnEnterSetting: 'autoPlayOnEnter', quickSpeedSetting: 'quickSpeed', dialogDimSetting: 'dialogDim', smartPreloadSetting: 'smartPreload', smartTimingSetting: 'smartTiming' };
                            var __snap0 = {};
                            for (var __pk in __keyPropLoad) __snap0[__keyPropLoad[__pk]] = String(this[__keyPropLoad[__pk]]);
                            this.__settingsSnapshot = __snap0;
                            var __origGet = null;
                            try {
                                __origGet = _system2.default.get;
                                var __getQueue = [];
                                var __getRunning = 0;
                                var __getPump = function () {
                                    while (__getRunning < 4 && __getQueue.length) {
                                        let job = __getQueue.shift();
                                        __getRunning++;
                                        let finished = false;
                                        let done = function () { if (finished) return; finished = true; __getRunning--; __getPump(); };
                                        const sCb = job.success;
                                        const fCb = job.fail;
                                        job.success = function (d) { try { if (sCb) sCb(d); } catch (e) {} var prop = __keyPropLoad[job.key]; if (prop && __selfSet.__settingsSnapshot) __selfSet.__settingsSnapshot[prop] = String(__selfSet[prop]); done(); };
                                        job.fail = function (e) { try { if (fCb) fCb(e); } catch (e2) {} done(); };
                                        setTimeout(done, 800);
                                        try { __origGet.call(_system2.default, job); } catch (e) { done(); }
                                    }
                                };
                                _system2.default.get = function (opts) { __getQueue.push(opts); __getPump(); };
                            } catch (e) { __origGet = null; }
                            _system2.default.get({
                                key: 'textSpeedSetting',
                                success: (data)=>{
                                    if (data) this.textSpeed = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'fontSizeSetting',
                                success: (data)=>{
                                    if (data) this.fontSize = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'autoPlayDelaySetting',
                                success: (data)=>{
                                    if (data) this.autoPlayDelay = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'screenAlwaysOnSetting',
                                success: (data)=>{
                                    if (null != data) this.screenAlwaysOn = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'boldTextSetting',
                                success: (data)=>{
                                    if (null != data) this.boldText = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'skipOnlyReadSetting',
                                success: (data)=>{
                                    if (null != data) this.skipOnlyRead = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'skipHSetting',
                                success: (data)=>{
                                    if (null != data) this.skipH = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'hideSpritesSetting',
                                success: (data)=>{
                                    if (null != data) this.hideSprites = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'playerNameSetting',
                                success: (data)=>{
                                    if (null != data && data.toString().trim()) this.playerName = data.toString().trim();
                                }
                            });
                            _system2.default.get({
                                key: 'quickModeSetting',
                                success: (data)=>{
                                    if (null != data) this.quickMode = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'unreadColorSetting',
                                success: (data)=>{
                                    if (data) this.unreadColor = data;
                                }
                            });
                            _system2.default.get({
                                key: 'readColorSetting',
                                success: (data)=>{
                                    if (data) this.readColor = data;
                                }
                            });
                            _system2.default.get({
                                key: 'brightnessSetting',
                                success: (data)=>{
                                    if (data) this.brightness = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'animEnabledSetting',
                                success: (data)=>{
                                    if (null != data) this.animEnabled = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'autoPlayOnEnterSetting',
                                success: (data)=>{
                                    if (null != data) this.autoPlayOnEnter = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'quickSpeedSetting',
                                success: (data)=>{
                                    if (data) this.quickSpeed = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'dialogDimSetting',
                                success: (data)=>{
                                    if (data) this.dialogDim = Number(data);
                                }
                            });
                            _system2.default.get({
                                key: 'smartPreloadSetting',
                                success: (data)=>{
                                    if (data) this.smartPreload = 'true' === data;
                                }
                            });
                            _system2.default.get({
                                key: 'smartTimingSetting',
                                success: (data)=>{
                                    if (data) this.smartTiming = 'true' === data;
                                }
                            });
                            if (__origGet) { try { _system2.default.get = __origGet; } catch (e) {} }
                            try {
                                _system4.default.get({
                                    success: (data)=>{
                                        if (data && null != data.value) {
                                            var cur = Number(data.value);
                                            this.brightnessMax = cur > 100 ? 255 : 100;
                                            this.brightness = Math.round(cur / this.brightnessMax * 100);
                                        }
                                    },
                                    fail: ()=>{}
                                });
                            } catch (err) {}
                        },
                        updateTextSpeed (e) {
                            this.textSpeed = e.progress;
                        },
                        updateFontSize (e) {
                            this.fontSize = e.progress;
                        },
                        updateAutoSpeed (e) {
                            this.autoPlayDelay = e.progress;
                        },
                        onScreenAlwaysOnChange (e) {
                            this.screenAlwaysOn = e.checked;
                        },
                        onBoldTextChange (e) {
                            this.boldText = e.checked;
                        },
                        onSkipOnlyReadChange (e) {
                            this.skipOnlyRead = e.checked;
                        },
                        onSkipHChange (e) {
                            this.skipH = e.checked;
                        },
                        onHideSpritesChange (e) {
                            this.hideSprites = e.checked;
                        },
                        selectPlayerName (name) {
                            this.playerName = (name || '').toString().trim() || 'Zichen';
                            this.saveSettings();
                        },
                        onQuickModeChange (e) {
                            this.quickMode = e.checked;
                        },
                        onAnimEnabledChange (e) {
                            this.animEnabled = e.checked;
                        },
                        onAutoPlayOnEnterChange (e) {
                            this.autoPlayOnEnter = e.checked;
                        },
                        updateBrightness (e) {
                            this.brightness = e.progress;
                            this.applyBrightness();
                        },
                        updateQuickSpeed (e) {
                            this.quickSpeed = e.progress;
                        },
                        updateDialogDim (e) {
                            this.dialogDim = e.progress;
                        },
                        onSmartPreloadChange (e) {
                            this.smartPreload = e.checked;
                        },
                        onSmartTimingChange (e) {
                            this.smartTiming = e.checked;
                        },
                        applyBrightness () {
                            try {
                                var max = this.brightnessMax || 100;
                                var raw = Math.round(this.brightness * max / 100);
                                _system4.default.set({
                                    value: raw
                                });
                            } catch (err) {}
                        },
                        selectUnreadColor (index) {
                            this.unreadColor = this.unreadColors[index].color;
                        },
                        selectReadColor (index) {
                            this.readColor = this.readColors[index].color;
                        },
                        startPreview () {
                            this.clearAllTimeouts();
                            this.previewText = "";
                            const fullText = "这是一个文本播放速度的预览示例，您可以调整滑块来改变播放速度。";
                            for(let i = 0; i <= fullText.length; i++){
                                const timeoutId = setTimeout(()=>{
                                    this.previewText = fullText.substring(0, i);
                                    if (i === fullText.length) {
                                        const restartId = setTimeout(()=>{
                                            this.startPreview();
                                        }, 2000);
                                        this.previewTimeoutIds.push(restartId);
                                    }
                                }, i * this.textSpeed * 0.5);
                                this.previewTimeoutIds.push(timeoutId);
                            }
                        },
                        clearAllTimeouts () {
                            this.previewTimeoutIds.forEach((id)=>{
                                clearTimeout(id);
                            });
                            this.previewTimeoutIds = [];
                        },
                        resetAllSettings () {
                            this.resetToDefaults();
                            _system3.default.showToast({
                                message: '所有设置已重置为默认值',
                                duration: 2000
                            });
                        },
                        resetUserData () {
                            this.performUserDataReset();
                            _system3.default.showToast({
                                message: '用户数据重置中',
                                duration: 2000
                            });
                        },
                        async performUserDataReset () {
                            console.log('开始重置用户数据（适配分块存储）');
                            _system2.default.set({
                                key: 'readProgress',
                                value: '1',
                                success: ()=>{
                                    console.log('阅读进度已重置为1');
                                },
                                fail: (error)=>{
                                    console.error('重置阅读进度失败:', error);
                                }
                            });
                            const blockDeletePromises = [];
                            for(let i = 0; i < 150; i++){
                                const promise = new Promise((resolve)=>{
                                    _system2.default.delete({
                                        key: `readBlock_${i}`,
                                        success: ()=>{
                                            console.log(`已删除块 readBlock_${i}`);
                                            resolve(true);
                                        },
                                        fail: (error)=>{
                                            console.log(`块 readBlock_${i} 删除失败或不存在:`, error);
                                            resolve(true);
                                        }
                                    });
                                });
                                blockDeletePromises.push(promise);
                            }
                            _system2.default.set({
                                key: 'readPages',
                                value: JSON.stringify({}),
                                success: ()=>{
                                    console.log('已读页面记录（旧版）已清空');
                                },
                                fail: (error)=>{
                                    console.error('清空已读页面记录（旧版）失败:', error);
                                }
                            });
                            _system2.default.set({
                                key: 'branchChoices',
                                value: JSON.stringify({}),
                                success: ()=>{
                                    console.log('分支选择记录已清空');
                                },
                                fail: (error)=>{
                                    console.error('清空分支选择记录失败:', error);
                                }
                            });
                            const savePromises = [];
                            for(let i = 1; i <= 30; i++){
                                const promise = new Promise((resolve)=>{
                                    _system2.default.set({
                                        key: `p${i}`,
                                        value: '1',
                                        success: ()=>{
                                            console.log(`存档${i}已重置为1`);
                                            resolve(true);
                                        },
                                        fail: (error)=>{
                                            console.error(`重置存档${i}失败:`, error);
                                            resolve(false);
                                        }
                                    });
                                });
                                savePromises.push(promise);
                            }
                            _system2.default.set({
                                key: 'saveSlots',
                                value: JSON.stringify([
                                    {
                                        id: 1,
                                        text: "空",
                                        progress: 1
                                    },
                                    {
                                        id: 2,
                                        text: "空",
                                        progress: 1
                                    },
                                    {
                                        id: 3,
                                        text: "空",
                                        progress: 1
                                    },
                                    {
                                        id: 4,
                                        text: "空",
                                        progress: 1
                                    },
                                    {
                                        id: 5,
                                        text: "空",
                                        progress: 1
                                    }
                                ]),
                                success: ()=>{
                                    console.log('存档位配置已重置为默认值');
                                },
                                fail: (error)=>{
                                    console.error('重置存档位配置失败:', error);
                                }
                            });
                            try {
                                await Promise.all([
                                    ...blockDeletePromises,
                                    ...savePromises
                                ]);
                                console.log('所有用户数据已重置完成');
                                _system3.default.showToast({
                                    message: '用户数据已重置',
                                    duration: 3000
                                });
                            } catch (error) {
                                console.error('重置用户数据过程中出错:', error);
                                _system3.default.showToast({
                                    message: '重置过程中出现错误',
                                    duration: 3000
                                });
                            }
                        },
                        resetToDefaults () {
                            this.textSpeed = 15;
                            this.fontSize = 22;
                            this.autoPlayDelay = 1600;
                            this.screenAlwaysOn = true;
                            this.boldText = false;
                            this.skipOnlyRead = true;
                            this.skipH = false;
                            this.hideSprites = false;
                            this.playerName = 'Zichen';
                            this.unreadColor = '#ffffff';
                            this.readColor = '#e6a0ff';
                            this.clearAllTimeouts();
                            this.previewText = "点击这里预览文本播放效果";
                            this.saveSettings();
                            console.log('设置已重置为默认值');
                        },
                        saveSettings () {
                            var __snapSave = this.__settingsSnapshot;
                            if (__snapSave) {
                                var __keyPropSave = { textSpeedSetting: 'textSpeed', fontSizeSetting: 'fontSize', autoPlayDelaySetting: 'autoPlayDelay', screenAlwaysOnSetting: 'screenAlwaysOn', boldTextSetting: 'boldText', skipOnlyReadSetting: 'skipOnlyRead', skipHSetting: 'skipH', hideSpritesSetting: 'hideSprites', playerNameSetting: 'playerName', quickModeSetting: 'quickMode', unreadColorSetting: 'unreadColor', readColorSetting: 'readColor', brightnessSetting: 'brightness', animEnabledSetting: 'animEnabled', autoPlayOnEnterSetting: 'autoPlayOnEnter', quickSpeedSetting: 'quickSpeed', dialogDimSetting: 'dialogDim', smartPreloadSetting: 'smartPreload', smartTimingSetting: 'smartTiming' };
                                try {
                                    var __origSet = _system2.default.set;
                                    _system2.default.set = function (opts) {
                                        var prop = __keyPropSave[opts.key];
                                        if (prop && __snapSave[prop] === String(opts.value)) return;
                                        if (prop) __snapSave[prop] = String(opts.value);
                                        __origSet.call(_system2.default, opts);
                                    };
                                    setTimeout(function () { try { _system2.default.set = __origSet; } catch (e) {} }, 0);
                                } catch (e) {}
                            }
                            _system2.default.set({
                                key: 'textSpeedSetting',
                                value: this.textSpeed.toString()
                            });
                            _system2.default.set({
                                key: 'fontSizeSetting',
                                value: this.fontSize.toString()
                            });
                            _system2.default.set({
                                key: 'autoPlayDelaySetting',
                                value: this.autoPlayDelay.toString()
                            });
                            _system2.default.set({
                                key: 'screenAlwaysOnSetting',
                                value: this.screenAlwaysOn.toString()
                            });
                            _system2.default.set({
                                key: 'boldTextSetting',
                                value: this.boldText.toString()
                            });
                            _system2.default.set({
                                key: 'skipOnlyReadSetting',
                                value: this.skipOnlyRead.toString()
                            });
                            _system2.default.set({
                                key: 'skipHSetting',
                                value: this.skipH.toString()
                            });
                            _system2.default.set({
                                key: 'hideSpritesSetting',
                                value: this.hideSprites.toString()
                            });
                            _system2.default.set({
                                key: 'playerNameSetting',
                                value: this.playerName
                            });
                            _system2.default.set({
                                key: 'quickModeSetting',
                                value: this.quickMode.toString()
                            });
                            _system2.default.set({
                                key: 'unreadColorSetting',
                                value: this.unreadColor
                            });
                            _system2.default.set({
                                key: 'readColorSetting',
                                value: this.readColor
                            });
                            _system2.default.set({
                                key: 'brightnessSetting',
                                value: this.brightness.toString()
                            });
                            _system2.default.set({
                                key: 'animEnabledSetting',
                                value: this.animEnabled.toString()
                            });
                            _system2.default.set({
                                key: 'autoPlayOnEnterSetting',
                                value: this.autoPlayOnEnter.toString()
                            });
                            _system2.default.set({
                                key: 'quickSpeedSetting',
                                value: this.quickSpeed.toString()
                            });
                            _system2.default.set({
                                key: 'dialogDimSetting',
                                value: this.dialogDim.toString()
                            });
                            _system2.default.set({
                                key: 'smartPreloadSetting',
                                value: this.smartPreload.toString()
                            });
                            _system2.default.set({
                                key: 'smartTimingSetting',
                                value: this.smartTiming.toString()
                            });
                            console.log('设置已保存');
                        }
                    ,
                            __cgUrl (p) {
                                if (!p) return '';
                                var n = ('' + p).split('/').pop();
                                this.__curCgName = n;
                                return 'internal://files/' + n;
                            },
                            __initCgReceiver () {
                                try {
                                    var __icM2 = $app_require$1("@app-module/system.interconnect");
var __ic2 = (__icM2 && __icM2.default) ? __icM2.default : __icM2;
var __conn2 = __ic2.instance();
var __fileM2 = $app_require$1("@app-module/system.file");
var __file2 = (__fileM2 && __fileM2.default) ? __fileM2.default : __fileM2;
var __rtM2 = $app_require$1("@app-module/system.router");
var __rt2 = (__rtM2 && __rtM2.default) ? __rtM2.default : __rtM2;
var __sgM2 = null;
var __sg2 = null;
try { __sgM2 = $app_require$1("@app-module/system.storage"); __sg2 = (__sgM2 && __sgM2.default) ? __sgM2.default : __sgM2; } catch (e) {}
if (!__conn2.__cg) __conn2.__cg = { connected: false, status: '等待连接…', connState: '接收已启动，等待连接', lastErr: '', curFile: '', progText: '', doneCount: 0, doneText: '已接收 0 张', barW: 0, lastDone: '', lastDoneAt: 0, onImportPage: false, pf: null, lastJump: 0, sess: null, reg: null, resumeMap: null, regWaiters: null, regLoaded: false, persistBusy: false, persistDirty: false, persistCbs: null, hbOn: false, persistStartedAt: 0 };
var __st2 = __conn2.__cg;
if (__st2.sess === undefined) { __st2.sess = null; __st2.reg = null; __st2.resumeMap = null; __st2.regWaiters = null; }
if (__st2.regLoaded === undefined) { __st2.regLoaded = false; __st2.persistBusy = false; __st2.persistDirty = false; __st2.persistCbs = null; }
if (__st2.hbOn === undefined) { __st2.hbOn = false; __st2.persistStartedAt = 0; }
var __ack2 = function (o) { try { __conn2.send({ data: o, fail: function (d, c) { try { __st2.lastErr = '回包失败:' + c; } catch (e) {} } }); } catch (e) { try { __conn2.send({ data: JSON.stringify(o) }); } catch (e2) {} } };
var __keep2 = function (on) { try { var __brM2 = $app_require$1("@app-module/system.brightness"); var __br2 = (__brM2 && __brM2.default) ? __brM2.default : __brM2; __br2.setKeepScreenOn({ keepScreenOn: on }); } catch (e) {} };
var __jump2 = function () {
    var now = Date.now();
    if (__st2.onImportPage) return;
    if (now - __st2.lastJump < 3000) return;
    __st2.lastJump = now;
    try { __rt2.push({ uri: 'pages/cgimport' }); } catch (e) {}
};
var __b64u82 = function (b64) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var clean = ('' + b64).replace(/[^A-Za-z0-9+/=]/g, '');
    var pad = 0;
    if (clean.length >= 1 && clean[clean.length - 1] === '=') pad++;
    if (clean.length >= 2 && clean[clean.length - 2] === '=') pad++;
    var outLen = Math.floor(clean.length / 4) * 3 - pad;
    if (outLen < 0) outLen = 0;
    var bytes = new Uint8Array(outLen);
    var p = 0;
    for (var i = 0; i < clean.length; i += 4) {
        var a = chars.indexOf(clean[i]);
        var b = chars.indexOf(clean[i + 1]);
        var c = clean[i + 2] === '=' ? 0 : chars.indexOf(clean[i + 2]);
        var d = clean[i + 3] === '=' ? 0 : chars.indexOf(clean[i + 3]);
        if (p < outLen) bytes[p++] = (a << 2) | (b >> 4);
        if (clean[i + 2] !== '=' && p < outLen) bytes[p++] = ((b & 15) << 4) | (c >> 2);
        if (clean[i + 3] !== '=' && p < outLen) bytes[p++] = ((c & 3) << 6) | d;
    }
    return bytes;
};
var __regCount2 = function () { var n = 0; if (__st2.reg) { for (var k in __st2.reg) n++; } return n; };
var __saveReg2 = function () { __persist2(); };
var __saveResume2 = function () {
    var s = __st2.sess;
    if (s && __st2.resumeMap) {
        if (s.finished && s.totalChunks > 0 && s.next >= s.totalChunks) delete __st2.resumeMap[s.packId];
        else __st2.resumeMap[s.packId] = { doneFiles: s.doneFiles, partialPath: s.partialPath, partialBytes: s.partialBytes || 0, next: s.next || 0 };
    }
    __persist2();
};
var __persist2 = function () {
    if (!__sg2 || !__st2.reg || !__st2.resumeMap) return;
    if (__st2.persistBusy) { __st2.persistDirty = true; return; }
    __st2.persistBusy = true;
    __st2.persistStartedAt = Date.now();
    var regVal = '';
    var resVal = '';
    try { regVal = JSON.stringify(__st2.reg); resVal = JSON.stringify(__st2.resumeMap); } catch (e) { __st2.persistBusy = false; return; }
    var done2 = function () {
        __st2.persistBusy = false;
        __st2.persistStartedAt = 0;
        if (__st2.persistDirty) { __st2.persistDirty = false; __persist2(); return; }
        var cbs = __st2.persistCbs || [];
        __st2.persistCbs = [];
        for (var i = 0; i < cbs.length; i++) { try { cbs[i](); } catch (e) {} }
    };
    var step2 = function () {
        try { __sg2.set({ key: 'ama3CgResumeV1', value: resVal, success: done2, fail: done2 }); } catch (e) { done2(); }
    };
    try { __sg2.set({ key: 'ama3CgRegV1', value: regVal, success: step2, fail: step2 }); } catch (e) { step2(); }
};
var __persistThen2 = function (cb) {
    if (!__sg2 || (!__st2.persistBusy && !__st2.persistDirty)) { cb(); return; }
    if (!__st2.persistCbs) __st2.persistCbs = [];
    var fired = false;
    var run = function () { if (fired) return; fired = true; cb(); };
    __st2.persistCbs.push(run);
    if (typeof setTimeout === 'function') setTimeout(run, 2500);
};
var __loadReg2 = function (cb) {
    if (__st2.regLoaded) { cb(); return; }
    if (__st2.regWaiters) { __st2.regWaiters.push(cb); return; }
    __st2.regWaiters = [cb];
    var finish = function () {
        if (__st2.regLoaded) return;
        if (!__st2.reg) __st2.reg = {};
        if (!__st2.resumeMap) __st2.resumeMap = {};
        __st2.regLoaded = true;
        __st2.doneCount = __regCount2();
        __st2.doneText = '已接收 ' + __st2.doneCount + ' 张';
        var ws = __st2.regWaiters || [];
        __st2.regWaiters = null;
        for (var i = 0; i < ws.length; i++) { try { ws[i](); } catch (e) {} }
    };
    if (!__sg2) { finish(); return; }
    var pending = 2;
    var step = function () { pending--; if (pending <= 0) finish(); };
    try { __sg2.get({ key: 'ama3CgRegV1', success: function (v) { try { var o1 = JSON.parse(v || '{}'); __st2.reg = (o1 && typeof o1 === 'object' && !Array.isArray(o1)) ? o1 : {}; } catch (e) { if (!__st2.reg) __st2.reg = {}; } step(); }, fail: function () { if (!__st2.reg) __st2.reg = {}; step(); } }); } catch (e) { if (!__st2.reg) __st2.reg = {}; step(); }
    try { __sg2.get({ key: 'ama3CgResumeV1', success: function (v) { try { var o2 = JSON.parse(v || '{}'); __st2.resumeMap = (o2 && typeof o2 === 'object' && !Array.isArray(o2)) ? o2 : {}; } catch (e) { if (!__st2.resumeMap) __st2.resumeMap = {}; } step(); }, fail: function () { if (!__st2.resumeMap) __st2.resumeMap = {}; step(); } }); } catch (e) { if (!__st2.resumeMap) __st2.resumeMap = {}; step(); }
    if (typeof setTimeout === 'function') setTimeout(function () { finish(); }, 2500);
};
var __gap2 = function () {
    var s = __st2.sess;
    if (!s || s.finished) return;
    var now = Date.now();
    if (s.lastGapNext === s.next && now - s.lastGapAt < 500) return;
    s.lastGapNext = s.next;
    s.lastGapAt = now;
    __ack2({ type: 'amakano3.files.gap', requestId: s.requestId, next: s.next });
};
var __complete2 = function () {
    var s = __st2.sess;
    if (!s || s.finished) return;
    if (s.totalBytes > 0 && s.doneBytes !== s.totalBytes) {
        s.finished = true;
        __st2.progText = '大小对不上，将按断点重传';
        __st2.lastErr = '大小校验失败 ' + s.doneBytes + '/' + s.totalBytes;
        __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'size', detail: s.doneBytes + '/' + s.totalBytes });
        return;
    }
    s.finished = true;
    __saveResume2();
    __st2.status = '接收完成';
    __st2.progText = '完成';
    __st2.barW = 260;
    __ack2({ type: 'amakano3.files.complete', requestId: s.requestId });
};
var __writeWatch2 = function (s, item, attempt) {
    if (__st2.sess !== s || s.finished) return;
    if (!s.writing) return;
    if (s.inflight === item && item.__attempt === attempt) {
        s.writing = false;
        s.inflight = null;
        item.__rt = (item.__rt || 0) + 1;
        s.wq.unshift(item);
        __st2.progText = '写入超时，自动重试中';
        __gap2();
        __pump2();
    } else if (!s.inflight && Date.now() - (s.writeStartedAt || 0) > 3000) {
        s.writing = false;
        __pump2();
    }
};
var __heartbeat2 = function () {
    var s = __st2.sess;
    if (!s || s.finished) return;
    var now = Date.now();
    if (__st2.persistBusy && __st2.persistStartedAt && now - __st2.persistStartedAt > 4000) {
        __st2.persistBusy = false;
        __st2.persistStartedAt = 0;
        __st2.persistDirty = false;
        var cbs = __st2.persistCbs || [];
        __st2.persistCbs = [];
        for (var i = 0; i < cbs.length; i++) { try { cbs[i](); } catch (e) {} }
        __persist2();
    }
    if (s.next < s.totalChunks && now - (s.lastProgressAt || 0) >= 2000 && now - (s.lastHbGapAt || 0) >= 2000) {
        s.lastHbGapAt = now;
        s.lastGapNext = s.next;
        s.lastGapAt = now;
        __ack2({ type: 'amakano3.files.gap', requestId: s.requestId, next: s.next });
    }
};
var __verifyFile2 = function (item, name, ok) {
    var s = __st2.sess;
    if (!s) { ok(); return; }
    s.verifying = true;
    var done = false;
    var finish = function (good) {
        if (done) return;
        done = true;
        s.verifying = false;
        if (good) { ok(); return; }
        var firstIdx = (typeof s.curFirstIdx === 'number' && s.curFirstIdx >= 0) ? s.curFirstIdx : (item.index | 0);
        s.next = firstIdx;
        s.curSize = 0;
        s.partialBytes = 0;
        s.partialPath = item.path;
        s.buf = {};
        s.wq.length = 0;
        s.sinceAck = 0;
        __st2.progText = '文件大小对不上，重传当前文件';
        __st2.lastErr = '大小对不上:' + name;
        __saveResume2();
        __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: firstIdx });
    };
    var expected = (s.expMap && typeof s.expMap[name] === 'number') ? s.expMap[name] : s.curSize;
    try {
        __file2.list({
            uri: 'internal://files',
            success: function (r) {
                var l = (r && r.fileList) || [];
                var found = null;
                for (var i = 0; i < l.length; i++) {
                    var u = (l[i] && (l[i].uri || l[i].name)) || '';
                    if (('' + u).split('/').pop() === name) { found = (typeof l[i].length === 'number') ? l[i].length : null; break; }
                }
                if (found === null) { finish(true); return; }
                finish(found === expected && s.curSize === expected);
            },
            fail: function () { finish(true); }
        });
    } catch (e) { finish(true); }
    if (typeof setTimeout === 'function') setTimeout(function () { finish(true); }, 2500);
};
var __pump2 = function () {
    var s = __st2.sess;
    if (!s || s.writing || s.finished || s.verifying) return;
    var item = s.wq.shift();
    if (!item) return;
    if ((item.index | 0) !== s.next) { __pump2(); return; }
    s.writing = true;
    s.inflight = item;
    s.writeStartedAt = Date.now();
    item.__attempt = (item.__attempt || 0) + 1;
    var attempt = item.__attempt;
    if (typeof setTimeout === 'function') setTimeout(function () { __writeWatch2(s, item, attempt); }, 3200);
    if (!item.append) { s.curPath = item.path; s.curSize = 0; s.partialPath = item.path; s.partialBytes = 0; s.curFirstIdx = item.index | 0; s.accParts = []; s.accBytes = 0; s.accWhole = null; __saveResume2(); }
    var name = ('' + item.path).split('/').pop();
    if (!s.accWhole) {
        var u8 = null;
        try { u8 = __b64u82(item.data); } catch (e) { u8 = null; }
        if (!u8 || !u8.byteLength) {
            s.writing = false;
            s.inflight = null;
            var firstIdx = (typeof s.curFirstIdx === 'number' && s.curFirstIdx >= 0) ? s.curFirstIdx : (item.index | 0);
            s.next = firstIdx;
            s.curSize = 0;
            s.partialBytes = 0;
            s.partialPath = item.path;
            s.accParts = [];
            s.accBytes = 0;
            s.accWhole = null;
            s.buf = {};
            s.wq.length = 0;
            s.sinceAck = 0;
            __st2.progText = '分片损坏，重传当前文件';
            __st2.lastErr = '分片损坏:' + name;
            __saveResume2();
            __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: firstIdx });
            return;
        }
        if (!s.accParts) s.accParts = [];
        s.accParts.push(u8);
        s.accBytes = (s.accBytes || 0) + u8.byteLength;
        s.curSize = s.accBytes;
        s.partialBytes = s.curSize;
        if (item.end) {
            if (s.accParts.length === 1) { s.accWhole = s.accParts[0]; }
            else {
                var whole = new Uint8Array(s.accBytes);
                var off = 0;
                for (var pi = 0; pi < s.accParts.length; pi++) { whole.set(s.accParts[pi], off); off += s.accParts[pi].byteLength; }
                s.accWhole = whole;
            }
            s.accParts = [];
        }
    }
    var __finishWrite2 = function () {
        if (item.end) {
            s.doneFiles.push([item.path, s.curSize]);
            s.doneBytes += s.curSize;
            if (__st2.reg) __st2.reg[name] = s.curSize;
            s.partialPath = '';
            s.partialBytes = 0;
            s.accParts = [];
            s.accBytes = 0;
            s.accWhole = null;
            __st2.doneCount = __regCount2();
            __st2.doneText = '已接收 ' + __st2.doneCount + ' 张';
            __st2.lastDone = name;
            __st2.lastDoneAt = Date.now();
            __saveReg2();
            __saveResume2();
        }
        __st2.progText = s.next + '/' + s.totalChunks + ' 片';
        if (s.totalChunks > 0) __st2.barW = Math.round(260 * s.next / s.totalChunks);
        var needAck = (item.end || s.sinceAck >= s.ackEvery);
        if (needAck) s.sinceAck = 0;
        var cont = function () {
            if (needAck) __ack2({ type: 'amakano3.files.chunk-ok', requestId: s.requestId, upToIndex: s.next - 1 });
            if (s.next >= s.totalChunks) { __complete2(); return; }
            while (s.buf[s.next]) { s.wq.push(s.buf[s.next]); delete s.buf[s.next]; }
            __pump2();
        };
        if (needAck) {
            if (!item.end) { s.partialBytes = s.curSize; __saveResume2(); }
            __persistThen2(cont);
        } else cont();
    };
    if (!item.end) {
        if (s.inflight !== item || item.__attempt !== attempt) return;
        s.inflight = null;
        s.lastProgressAt = Date.now();
        s.next++;
        s.sinceAck++;
        s.writing = false;
        __st2.curFile = item.path;
        __finishWrite2();
        return;
    }
    var expected = (s.expMap && typeof s.expMap[name] === 'number') ? s.expMap[name] : s.accBytes;
    if (s.accBytes !== expected || !s.accWhole || s.accWhole.byteLength !== expected) {
        s.writing = false;
        s.inflight = null;
        var rFirst = (typeof s.curFirstIdx === 'number' && s.curFirstIdx >= 0) ? s.curFirstIdx : (item.index | 0);
        s.next = rFirst;
        s.curSize = 0;
        s.partialBytes = 0;
        s.partialPath = item.path;
        s.accParts = [];
        s.accBytes = 0;
        s.accWhole = null;
        s.buf = {};
        s.wq.length = 0;
        s.sinceAck = 0;
        __st2.progText = '文件大小对不上，重传当前文件';
        __st2.lastErr = '大小对不上:' + name;
        __saveResume2();
        __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: rFirst });
        return;
    }
    var wholeBuf = s.accWhole;
    var __doWrite2 = function () {
        if (s.inflight !== item || item.__attempt !== attempt) return;
        try {
        __file2.writeArrayBuffer({
            uri: 'internal://files/' + name, buffer: wholeBuf, append: false,
            success: function () {
                if (s.inflight !== item || item.__attempt !== attempt) return;
                s.inflight = null;
                s.lastProgressAt = Date.now();
                s.next++;
                s.sinceAck++;
                s.writing = false;
                __st2.curFile = item.path;
                __finishWrite2();
            },
            fail: function (data, code) {
                if (s.inflight !== item || item.__attempt !== attempt) return;
                s.inflight = null;
                item.__rt = (item.__rt || 0) + 1;
                if (code === 300 || code === '300') {
                    s.writing = false;
                    s.finished = true;
                    __st2.status = '存储不足';
                    __st2.progText = '存储不足，先清理手环空间';
                    __st2.lastErr = '存储不足(300)';
                    __saveResume2();
                    __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'write-300', detail: '手环存储不足' });
                    return;
                }
                if (item.__rt <= 2) {
                    var retry = function () { s.writing = false; s.wq.unshift(item); __pump2(); };
                    if (typeof setTimeout === 'function') setTimeout(retry, 300); else retry();
                    return;
                }
                s.writing = false;
                s.finished = true;
                var why = (code === 202 || code === '202') ? '路径无效' : ((code === 301 || code === '301') ? '文件不存在' : '写入失败');
                __st2.progText = '保存失败：' + why + '(' + code + ')';
                __st2.lastErr = __st2.progText;
                __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'write-' + code, detail: why });
            }
        });
    } catch (e) {
        s.writing = false;
        s.inflight = null;
        s.finished = true;
        __st2.progText = '保存异常';
        __ack2({ type: 'amakano3.files.error', requestId: s.requestId, error: 'write' });
        }
    };
    try { __file2.delete({ uri: 'internal://files/' + name, success: function () { __doWrite2(); }, fail: function () { __doWrite2(); } }); } catch (e) { __doWrite2(); }
};

var __begin2 = function (msg) {
    __loadReg2(function () {
        var __proceedBegin2 = function (disk, names) {
        var packId = msg.packId || msg.name || 'pack';
        var res = (__st2.resumeMap && __st2.resumeMap[packId]) || null;
        var cb = msg.chunkBytes ? Math.min(msg.chunkBytes, 9000) : 9000;
        if (!(cb > 0)) cb = 9000;
        var list = (msg.fileList && msg.fileList.length) ? msg.fileList : null;
        var __fileOk2 = function (path, sz) {
            var nm2 = ('' + path).split('/').pop();
            if (!__st2.reg || __st2.reg[nm2] !== sz) return false;
            if (disk && disk[nm2] !== sz) return false;
            if (names && names[nm2] === undefined) return false;
            return true;
        };
        var i, nm, sz;
        if ((disk || names) && list) {
            var partialBase = (res && res.partialPath) ? ('' + res.partialPath).split('/').pop() : '';
            var pruned = false;
            for (i = 0; i < list.length; i++) {
                nm = ('' + (list[i].path || '')).split('/').pop();
                sz = list[i].bytes || 0;
                if (!nm || nm === partialBase) continue;
                var dv = disk ? disk[nm] : undefined;
                if (names && names[nm] === undefined) {
                    if (__st2.reg && __st2.reg[nm] !== undefined) { delete __st2.reg[nm]; pruned = true; }
                } else if (dv === undefined) {
                    if (disk && __st2.reg && __st2.reg[nm] !== undefined) { delete __st2.reg[nm]; pruned = true; }
                } else if (typeof dv === 'number' && dv >= 0 && dv !== sz) {
                    if (__st2.reg && __st2.reg[nm] !== undefined) { delete __st2.reg[nm]; pruned = true; }
                }
            }
            if (pruned) {
                __st2.doneCount = __regCount2();
                __st2.doneText = '已接收 ' + __st2.doneCount + ' 张';
                __saveReg2();
            }
        }
        var doneFiles = [];
        if (list) {
            for (i = 0; i < list.length; i++) {
                nm = ('' + (list[i].path || '')).split('/').pop();
                sz = list[i].bytes || 0;
                if (__fileOk2(list[i].path, sz)) doneFiles.push([list[i].path, sz]);
                else break;
            }
            var rec = (res && res.doneFiles) ? res.doneFiles : [];
            if (rec.length > doneFiles.length) {
                var okRec = true;
                for (i = 0; i < rec.length; i++) {
                    if (!list[i] || rec[i][0] !== list[i].path || rec[i][1] !== (list[i].bytes || 0) || !__fileOk2(rec[i][0], rec[i][1])) { okRec = false; break; }
                }
                if (okRec) doneFiles = rec.slice();
            }
        } else {
            doneFiles = (res && res.doneFiles) ? res.doneFiles.slice() : [];
        }
        var doneBytes = 0, resumeFrom = 0;
        for (i = 0; i < doneFiles.length; i++) { doneBytes += doneFiles[i][1]; resumeFrom += Math.ceil(doneFiles[i][1] / cb); }
        var partialPath = '';
        var partialBytes = 0, curPath = '', curSize = 0;
        var totalChunks = msg.chunks || 0;
        if (totalChunks > 0 && resumeFrom > totalChunks) resumeFrom = totalChunks;
        __st2.sess = { requestId: msg.requestId || '', packId: packId, totalChunks: totalChunks, totalBytes: msg.bytes || 0, ackEvery: msg.ackEvery || 8, chunkBytes: cb, next: resumeFrom, buf: {}, wq: [], writing: false, curPath: curPath, curSize: curSize, doneFiles: doneFiles, doneBytes: doneBytes, partialPath: partialPath, partialBytes: partialBytes, sinceAck: 0, finished: false, lastGapNext: -1, lastGapAt: 0, lastProgressAt: Date.now(), lastHbGapAt: 0, inflight: null, writeStartedAt: 0 };
        if (list) { var __em2 = {}; for (i = 0; i < list.length; i++) { __em2[('' + (list[i].path || '')).split('/').pop()] = list[i].bytes || 0; } __st2.sess.expMap = __em2; }
        if (!__st2.hbOn && typeof setInterval === 'function') { __st2.hbOn = true; setInterval(__heartbeat2, 1000); }
        __st2.status = '正在接收';
        __st2.curFile = partialPath || msg.name || '';
        __st2.progText = resumeFrom + '/' + totalChunks + ' 片';
        __st2.barW = totalChunks > 0 ? Math.round(260 * resumeFrom / totalChunks) : 0;
        __keep2(true);
        __jump2();
        __ack2({ type: 'amakano3.files.ready', requestId: msg.requestId || '', resumeFrom: resumeFrom, resumeBytes: doneBytes, resumePath: partialPath, resumeExact: true, resumed: (doneBytes > 0 || !!partialPath) });
        if (totalChunks > 0 && resumeFrom >= totalChunks) __complete2();
        };
        var __beginDone2 = false;
        var __goBegin2 = function (disk, names) { if (__beginDone2) return; __beginDone2 = true; __proceedBegin2(disk, names); };
        try {
            __file2.list({
                uri: 'internal://files',
                success: function (r) {
                    var l = (r && r.fileList) || [];
                    var m = {};
                    var names = {};
                    var withLen = 0;
                    for (var i = 0; i < l.length; i++) {
                        var u = (l[i] && (l[i].uri || l[i].name)) || '';
                        var n = ('' + u).split('/').pop();
                        if (!n) continue;
                        names[n] = 1;
                        if (typeof (l[i] && l[i].length) === 'number') { m[n] = l[i].length; withLen++; }
                        else if (m[n] === undefined) m[n] = -1;
                    }
                    __goBegin2((withLen > 0 && withLen === l.length) ? m : null, names);
                },
                fail: function () { __goBegin2(null, null); }
            });
        } catch (e) { __goBegin2(null, null); }
        if (typeof setTimeout === 'function') setTimeout(function () { __goBegin2(null, null); }, 2500);
    });
};
var __onMsg2 = function (raw) {
    var msg = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!msg || !msg.type) return;
    __st2.lastErr = '';
    if (msg.type === 'amakano3.app.hello') {
        __st2.connected = true;
        __st2.connState = '已连接';
        if (!__st2.sess || __st2.sess.finished) __st2.status = '已连接，等待推送';
        __ack2({ type: 'amakano3.app.hello-ok', requestId: msg.requestId || '', protocol: 1, appVersion: '1.0.26', versionCode: 47, features: ['packs', 'sync3'], syncProtocol: 3, maxChunkBytes: 9000, chunkBytes: 9000, receiveWindow: 4 });
        __jump2();
    } else if (msg.type === 'amakano3.app.ping') {
        __ack2({ type: 'amakano3.app.pong', requestId: msg.requestId || '' });
    } else if (msg.type === 'amakano3.files.begin') {
        __begin2(msg);
    } else if (msg.type === 'amakano3.files.chunk') {
        var s = __st2.sess;
        if (!s || s.finished) {
            __ack2({ type: 'amakano3.files.error', requestId: msg.requestId || '', error: 'no-session' });
            return;
        }
        if (msg.requestId && s.requestId && msg.requestId !== s.requestId) { __ack2({ type: 'amakano3.files.error', requestId: msg.requestId, error: 'no-session', detail: '会话不匹配' }); return; }
        var idx = msg.index | 0;
        if (idx < s.next) return;
        if (idx === s.next) { s.wq.push(msg); __pump2(); return; }
        if (idx < s.next + 4 && !s.buf[idx]) s.buf[idx] = msg;
        __gap2();
    }
};
__conn2.onopen = function () { __st2.connected = true; __st2.connState = '已连接'; if (!__st2.sess || __st2.sess.finished) __st2.status = '已连接，等待推送'; };
__conn2.onmessage = function (data) { try { __onMsg2(data && data.data ? data.data : data); } catch (e) { __st2.lastErr = '解析失败:' + e; } };
__conn2.onclose = function () { __st2.connected = false; __st2.connState = '连接已断开'; __st2.status = '连接已断开'; };
__conn2.onerror = function (e) { __st2.connState = '连接异常'; __st2.lastErr = '' + (e && e.message ? e.message : e); };
                                } catch (e) { try { __webpack_require__.g.__cgErr = '接收启动失败:' + e; } catch (e2) {} }
                                this.__pushedCg = this.__pushedCg || {};
                                var self = this;
                                try { __loadReg2(function () { try { var rr = __st2.reg || {}; for (var k in rr) { if (k) self.__pushedCg[k] = 1; } } catch (e) {} }); } catch (e) {}
                                try {
                                    _system6.default.list({
                                        uri: 'internal://files',
                                        success: function (r) {
                                            var l = (r && r.fileList) || [];
                                            for (var i = 0; i < l.length; i++) {
                                                var u = (l[i] && (l[i].uri || l[i].name)) || '';
                                                var n = ('' + u).split('/').pop();
                                                if (n) self.__pushedCg[n] = 1;
                                            }
                                        },
                                        fail: function () {}
                                    });
                                } catch (e) {}
                            }
                        };
                    const moduleOwn = exports.default || module.exports;
                    const accessors = [
                        'public',
                        'protected',
                        'private'
                    ];
                    if (moduleOwn.data && accessors.some(function(acc) {
                        return moduleOwn[acc];
                    })) throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
                    if (!moduleOwn.data) {
                        moduleOwn.data = {};
                        moduleOwn._descriptor = {};
                        accessors.forEach(function(acc) {
                            const accType = typeof moduleOwn[acc];
                            if ('object' === accType) {
                                moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
                                for(const name in moduleOwn[acc])moduleOwn._descriptor[name] = {
                                    access: acc
                                };
                            } else if ('function' === accType) console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
                        });
                    }
                };
                var $app_template$ = function(vm) {
                    const _vm_ = vm || this;
                    return aiot.__ce__("div", {
                        __vm__: _vm_,
                        __opts__: {
                            classList: [
                                "page"
                            ],
                            events: {
                                swipe: function(evt) {
                                    return _vm_.saveSettings(evt);
                                }
                            }
                        }
                    }, [
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "bcg"
                                ],
                                src: "/common/bcgi/bg_placeholder.jpg"
                            }
                        }, []),
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "bt"
                                ],
                                src: "/common/bt.png"
                            }
                        }, []),
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hd"
                                ],
                                src: "/common/hd.png"
                            }
                        }, []),
                        aiot.__ce__("scroll", {
                            __vm__: _vm_,
                            __opts__: {
                                id: "mainScroll",
                                classList: [
                                    "scroll"
                                ],
                                scrollY: function() {
                                    return true;
                                }
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "header"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "title"
                                        ],
                                        value: "设置"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "文本播放速度"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "5",
                                        max: "40",
                                        step: "5",
                                        value: function() {
                                            return _vm_.textSpeed;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateTextSpeed(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "快"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "当前速度:" + _vm_.textSpeed + "ms/字";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "慢"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "字体大小"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "16",
                                        max: "40",
                                        step: "2",
                                        value: function() {
                                            return _vm_.fontSize;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateFontSize(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "小"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "当前字体大小:" + _vm_.fontSize + "px";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "大"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "自动播放速度"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "500",
                                        max: "3000",
                                        step: "100",
                                        value: function() {
                                            return _vm_.autoPlayDelay;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateAutoSpeed(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "快"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "当前速度:" + _vm_.autoPlayDelay + "ms";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "慢"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "屏幕亮度"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "10",
                                        max: "100",
                                        step: "5",
                                        value: function() {
                                            return _vm_.brightness;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateBrightness(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "暗"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "当前亮度:" + _vm_.brightness + "%";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "亮"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "快进速度"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "30",
                                        max: "100",
                                        step: "10",
                                        value: function() {
                                            return _vm_.quickSpeed;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateQuickSpeed(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "快"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "快进间隔:" + _vm_.quickSpeed + "ms";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "慢"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "对话背景明暗"
                                    }
                                }, []),
                                aiot.__ce__("slider", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider"
                                        ],
                                        min: "0",
                                        max: "80",
                                        step: "5",
                                        value: function() {
                                            return _vm_.dialogDim;
                                        },
                                        events: {
                                            change: function(evt) {
                                                return _vm_.updateDialogDim(evt);
                                            }
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "slider-labels"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "透明"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "current-value"
                                            ],
                                            value: function() {
                                                return "当前明暗:" + _vm_.dialogDim + "%";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "label"
                                            ],
                                            value: "暗"
                                        }
                                    }, []),
                                ]),

                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label"
                                            ],
                                            value: "屏幕常亮"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.screenAlwaysOn;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onScreenAlwaysOnChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label"
                                            ],
                                            value: "粗体"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.boldText;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onBoldTextChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "仅跳过已读文本"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.skipOnlyRead;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onSkipOnlyReadChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                    aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "跳过H场景"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.skipH;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onSkipHChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                    aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "隐藏立绘"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.hideSprites;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onHideSpritesChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                    aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "主角名字"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "name-option"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.selectPlayerName('Zichen', evt);
                                            }
                                        },
                                        value: "Zichen"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "name-option"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.selectPlayerName('乡野义大', evt);
                                            }
                                        },
                                        value: "乡野义大"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "name-option"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.selectPlayerName('阿强', evt);
                                            }
                                        },
                                        value: "阿强"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "name-option"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.selectPlayerName('小明', evt);
                                            }
                                        },
                                        value: "小明"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "name-option"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.selectPlayerName('阿杰', evt);
                                            }
                                        },
                                        value: "阿杰"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "hint-text"
                                        ],
                                        value: "点一个名字就用它，对话与说话人都会跟着改"
                                    }
                                }, [])
                            ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "极速模式（瞬时出字）"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.quickMode;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onQuickModeChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label"
                                            ],
                                            value: "切换动画"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.animEnabled;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onAnimEnabledChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "进入自动播放"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.autoPlayOnEnter;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onAutoPlayOnEnterChange(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label"
                                            ],
                                            value: "智能预加载"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.smartPreload;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onSmartPreloadChange(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "switch-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "switch-label2"
                                            ],
                                            value: "智能延时（句长+标点）"
                                        }
                                    }, []),
                                    aiot.__ce__("switch", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            checked: function() {
                                                return _vm_.smartTiming;
                                            },
                                            classList: [
                                                "switch"
                                            ],
                                            events: {
                                                change: function(evt) {
                                                    return _vm_.onSmartTimingChange(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                ]),

                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "未读文本颜色"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "color-picker"
                                        ]
                                    }
                                }, [
                                    aiot.__cf__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            exp: function() {
                                                return _vm_.unreadColors;
                                            },
                                            key: "$idx",
                                            value: "$item"
                                        }
                                    }, function($idx, $item) {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "color-option"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.selectUnreadColor($idx, evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "color-circle"
                                                        ],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("background-color: " + $item.color + ";");
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return $item.color === _vm_.unreadColor;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "color-check"
                                                                ]
                                                            }
                                                        }, [])
                                                    ];
                                                })
                                            ])
                                        ];
                                    })
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "已读文本颜色"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "color-picker"
                                        ]
                                    }
                                }, [
                                    aiot.__cf__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            exp: function() {
                                                return _vm_.readColors;
                                            },
                                            key: "$idx",
                                            value: "$item"
                                        }
                                    }, function($idx, $item) {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "color-option"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.selectReadColor($idx, evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "color-circle"
                                                        ],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("background-color: " + $item.color + ";");
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return $item.color === _vm_.readColor;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "color-check"
                                                                ]
                                                            }
                                                        }, [])
                                                    ];
                                                })
                                            ])
                                        ];
                                    })
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "!!!用户数据慎重重置!!!"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reset"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.resetAllSettings(evt);
                                            }
                                        },
                                        value: "重置所有设置"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reset"
                                        ],
                                        events: {
                                            longpress: function(evt) {
                                                return _vm_.resetUserData(evt);
                                            }
                                        },
                                        value: "长按重置用户数据"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "颜色预览"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "preview-area"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "preview-text"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("font-size: " + _vm_.fontSize + "px; color: " + _vm_.unreadColor + "; font-weight: " + (_vm_.boldText ? "bold" : "normal"));
                                            },
                                            value: "未读文本颜色预览"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "preview-text"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("font-size: " + _vm_.fontSize + "px; color: " + _vm_.readColor + "; font-weight: " + (_vm_.boldText ? "bold" : "normal"));
                                            },
                                            value: "已读文本颜色预览"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-section"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "section-title"
                                        ],
                                        value: "速度预览"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "preview-area"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.startPreview(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "preview-text"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("font-size: " + _vm_.fontSize + "px; font-weight: " + (_vm_.boldText ? "bold" : "normal"));
                                            },
                                            value: function() {
                                                return _vm_.previewText;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "hint-text"
                                        ],
                                        value: "点击预览区域测试效果"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "title"
                                    ]
                                }
                            }, [])
                        ]),
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "back-btn"
                                ],
                                src: "/common/back.png",
                                events: {
                                    click: function(evt) {
                                        return _vm_.back(evt);
                                    }
                                }
                            }
                        }, [])
                    ]);
                };
                $app_exports$['entry'] = function($app_exports$) {
                    $app_script$({}, $app_exports$, $app_require$1);
                    $app_exports$.default.template = $app_template$;
                    $app_exports$.default.style = $app_style$;
                };
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
