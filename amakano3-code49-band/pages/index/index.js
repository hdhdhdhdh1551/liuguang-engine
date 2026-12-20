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
                            alignItems: "center",
                            marginTop: "auto",
                            marginRight: "auto",
                            marginBottom: "auto",
                            marginLeft: "auto"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "about"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 255, 255, 0)",
                            justifyContent: "flex-start",
                            alignItems: "flex-end",
                            top: "15px",
                            right: "15px",
                            position: "absolute"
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
                                "background"
                            ]
                        ],
                        {width: "336px", 
                            height: "480px",
                            left: "0px",
                            objectFit: "cover",
                            top: "0px",
                            position: "absolute"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "background2"
                            ]
                        ],
                        {width: "100%", 
                            top: "100px",
                            position: "absolute"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "reset2"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 255, 255, 0)",
                            justifyContent: "flex-start",
                            alignItems: "flex-end",
                            bottom: "15px",
                            right: "15px",
                            position: "absolute"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "logo"
                            ]
                        ],
                        {width: "70%", 
                            top: "80px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "settings"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 255, 255, 0)",
                            justifyContent: "flex-start",
                            alignItems: "flex-end",
                            top: "15px",
                            left: "15px",
                            position: "absolute"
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
                            backgroundColor: "rgba(255, 255, 255, 0)",
                            justifyContent: "flex-start",
                            alignItems: "flex-end",
                            bottom: "100px",
                            right: "15px",
                            position: "absolute"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "back"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 255, 255, 0)",
                            justifyContent: "flex-start",
                            alignItems: "flex-end",
                            bottom: "15px",
                            right: "15px",
                            position: "absolute"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "group-1"
                            ]
                        ],
                        {
                            top: "40px",
                            flexDirection: "column",
                            width: "80%",
                            backgroundColor: "rgba(0, 0, 0, 0.55)",
                            paddingTop: "16px",
                            paddingRight: "16px",
                            paddingBottom: "16px",
                            paddingLeft: "16px",
                            borderRadius: "16px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "mid"
                            ]
                        ],
                        {
                            marginBottom: "10px",
                            fontSize: "35px",
                            color: "#eef1ff",
                            fontWeight: 800
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bc"
                            ]
                        ],
                        {
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            top: 0,
                            left: 0,
                            backgroundColor: "#131a3a",
                            zIndex: -1
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "page1"
                            ]
                        ],
                        {
                            marginTop: "auto",
                            position: "absolute",
                            backgroundColor: "rgba(30, 37, 72, 0.88)",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            marginRight: "auto",
                            marginBottom: "auto",
                            marginLeft: "auto",
                            width: "100%"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "page3"
                            ]
                        ],
                        {
                            position: "absolute",
                            backgroundColor: "rgba(30, 37, 72, 0.88)",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: "auto",
                            marginRight: "auto",
                            marginBottom: "auto",
                            marginLeft: "auto",
                            width: "100%",
                            bottom: 0,
                            top: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "load"
                            ]
                        ],
                        {
                                borderRadius: "28px",
                            marginTop: "20px",
                            fontSize: "35px",
                            color: "#eef1ff",
                            fontWeight: 800,
                            width: "80%",
                            backgroundColor: "rgba(56, 189, 248, 0.18)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "load2"
                            ]
                        ],
                        {
                            marginTop: "15px",
                            fontSize: "40px",
                            color: "#eef1ff",
                            fontWeight: 800,
                            width: "80%"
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
                            top: "5px",
                            height: "400px",
                            textAlign: "left",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            zIndex: 0,
                            flex: 1,
                            width: "100%"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "save-item"
                            ]
                        ],
                        [
                            [
                                0,
                                "load2"
                            ]
                        ],
                        [
                            [
                                0,
                                "name-input"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ]
                ];
                var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                    "use strict";
                    Object.defineProperty(exports, "__esModule", {
                        value: true
                    });
                    exports.default = void 0;
                    var _system = _interopRequireDefault($app_require$1("@app-module/system.app"));
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.router"));
                    var _system4 = _interopRequireDefault($app_require$1("@app-module/system.prompt"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        data: {
                            uishow: true,
                            readProgress: 1,
                            saveSlots: [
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
                            ],
                            maxSaveSlots: 100,
                            loadShow: false,
                            nameShow: false,
                            inputName: 'Zichen',
                            loading: false,
                            bgIndex: 0,
                            bgList: [
                                '/common/title_bg0.jpg'
                            ],
                            bg: '/common/title_bg0.jpg',
                            firstLaunchChecked: false
                        },
                        back () {
                            return;
                        },
                        onDestroy () {
                            this.__destroyed = true;
                        },
                        onHide () {
                            this.__destroyed = true;
                        },
                        loadingp () {
                            this.loading = !this.loading;
                        },
                        hidui () {
                            this.uishow = !this.uishow;
                        },
                        async onShow () {
                            this.__destroyed = false;
                                if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; setTimeout(function () { try { if (!__selfCg.__destroyed) __selfCg.__initCgReceiver(); } catch (e) {} }, 15000); }
                            this.checkFirstLaunch();
                            _system2.default.get({
                                key: 'bg',
                                success: (data)=>{
                                    console.log('读取背景索引成功:', data);
                                    const savedIndex = parseInt(data);
                                    if (!isNaN(savedIndex) && savedIndex >= 0 && savedIndex < this.bgList.length) {
                                        this.bgIndex = savedIndex;
                                        console.log('使用保存的背景索引:', this.bgIndex);
                                    } else {
                                        console.log('背景索引无效，使用默认值0');
                                        this.bgIndex = 0;
                                    }
                                    this.updateBackground();
                                },
                                fail: (err)=>{
                                    console.log('未找到背景设置，使用默认值');
                                    this.updateBackground();
                                }
                            });
                            _system2.default.get({
                                key: 'readProgress',
                                success: (data)=>{
                                    console.log('流动进度读取成功');
                                    this.readProgress = Number(data) || 1;
                                },
                                fail: (code)=>{
                                    console.log(`流动读取失败,${code}`);
                                }
                            });
                            var __selfSlots = this;
                            setTimeout(function () { try { if (!__selfSlots.__destroyed) __selfSlots.loadSaveSlots(); } catch (e) {} }, 2500);
                        },
                        async loadSaveSlots () {
                            try {
                                const saveSlotsData = await new Promise((resolve)=>{
                                    var __slDone = false;
                                    var __slFin = (v)=>{ if (!__slDone) { __slDone = true; resolve(v); } };
                                    setTimeout(()=>__slFin(null), 800);
                                    try {
                                        _system2.default.get({
                                            key: 'saveSlots',
                                            success: (data)=>{
                                                if (data) {
                                                    try {
                                                        const slots = JSON.parse(data);
                                                        __slFin(slots);
                                                    } catch (e) {
                                                        __slFin(null);
                                                    }
                                                } else __slFin(null);
                                            },
                                            fail: ()=>{
                                                __slFin(null);
                                            }
                                        });
                                    } catch (e) { __slFin(null); }
                                });
                                if (saveSlotsData && Array.isArray(saveSlotsData)) this.saveSlots = saveSlotsData;
                                const loadPromises = [];
                                for(let i = 0; i < this.saveSlots.length; i++){
                                    const promise = new Promise((resolve)=>{
                                        var __pDone = false;
                                        var __pFin = (v)=>{ if (!__pDone) { __pDone = true; resolve(v); } };
                                        setTimeout(()=>__pFin(false), 800);
                                        try {
                                            _system2.default.get({
                                                key: `p${i + 1}`,
                                                success: (data)=>{
                                                    const progress = Number(data) || 1;
                                                    if (this.saveSlots[i]) {
                                                        this.saveSlots[i].progress = progress;
                                                        this.saveSlots[i].text = 1 === progress ? "空" : `进度${progress}`;
                                                    }
                                                    __pFin(true);
                                                },
                                                fail: (error)=>{
                                                    console.log(`存档${i + 1}读取失败:`, error);
                                                    if (this.saveSlots[i]) {
                                                        this.saveSlots[i].progress = 1;
                                                        this.saveSlots[i].text = "空";
                                                    }
                                                    __pFin(false);
                                                }
                                            });
                                        } catch (e) { __pFin(false); }
                                    });
                                    loadPromises.push(promise);
                                }
                                await Promise.all(loadPromises);
                                console.log(`加载了${this.saveSlots.length}个存档位`);
                            } catch (error) {
                                console.error('加载存档时出错:', error);
                            }
                        },
                        reset () {
                            this.bgIndex = (this.bgIndex + 1) % this.bgList.length;
                            this.updateBackground();
                            _system2.default.set({
                                key: 'bg',
                                value: String(this.bgIndex),
                                success: ()=>{
                                    console.log(`背景索引保存成功: ${this.bgIndex}`);
                                },
                                fail: (error)=>{
                                    console.error("背景保存失败:", error);
                                }
                            });
                        },
                        updateBackground () {
                            const index = this.bgIndex % this.bgList.length;
                            this.bg = this.bgList[index];
                        },
                        loadSlot (slotIndex) {
                            console.log('加载存档:', slotIndex);
                            _system2.default.get({
                                key: `p${slotIndex}`,
                                success: (data)=>{
                                    const savedProgress = Number(data) || 1;
                                    console.log(`从存档${slotIndex}读取进度:`, savedProgress);
                                    _system2.default.set({
                                        key: 'readProgress',
                                        value: savedProgress.toString(),
                                        success: ()=>console.log('进度设置成功'),
                                        fail: (error)=>console.error('进度设置失败:', error)
                                    });
                                    _system3.default.replace({
                                        uri: 'pages/detail'
                                    });
                                    this.loadShow = false;
                                },
                                fail: (error)=>{
                                    console.error(`读取存档${slotIndex}失败:`, error);
                                    _system4.default.showToast({
                                        message: '加载失败',
                                        duration: 2000
                                    });
                                }
                            });
                        },
                        about () {
                            _system3.default.push({
                                uri: 'pages/about'
                            });
                        },
                        settings () {
                            _system3.default.push({
                                uri: 'pages/settings'
                            });
                        },
                        more () {
                            _system3.default.push({
                                uri: 'pages/more'
                            });
                        },
                        die () {
                            _system.default.terminate();
                        },
                        start () {
                            var self = this;
                            _system2.default.get({
                                key: 'playerNameSetting',
                                success: (data)=>{
                                    self.inputName = (data && data.toString().trim()) ? data.toString().trim() : 'Zichen';
                                    self.nameShow = true;
                                },
                                fail: ()=>{
                                    self.inputName = 'Zichen';
                                    self.nameShow = true;
                                }
                            });
                        },
                        selectName (name) {
                            this.inputName = (name || '').toString().trim() || 'Zichen';
                            this.confirmName();
                        },
                        confirmName () {
                            var name = (this.inputName || '').toString().trim() || 'Zichen';
                            this.inputName = name;
                            this.nameShow = false;
                            this.loadingp();
                            var pushed = false;
                            var doPush = function() {
                                if (pushed) return;
                                pushed = true;
                                var replaced = false;
                                var goDetail = function() {
                                    if (replaced) return;
                                    replaced = true;
                                    _system3.default.replace({
                                        uri: 'pages/detail'
                                    });
                                };
                                setTimeout(goDetail, 250);
                                _system2.default.set({
                                    key: 'readProgress',
                                    value: JSON.stringify(1),
                                    success: ()=>{ console.log('进度重置成功'); setTimeout(goDetail, 40); },
                                    fail: (error)=>{ console.error('进度重置失败:', error); goDetail(); }
                                });
                            };
                            setTimeout(doPush, 1000);
                            _system2.default.set({
                                key: 'playerNameSetting',
                                value: name,
                                success: ()=>{ console.log('主角名字保存成功'); doPush(); },
                                fail: (error)=>{ console.error('主角名字保存失败:', error); doPush(); }
                            });
                        },
                        cancelName () {
                            this.nameShow = false;
                        },
                        lastStart () {
                            this.loadingp();
                            setTimeout(function () {
                                try {
                                    _system3.default.replace({
                                        uri: 'pages/detail'
                                    });
                                } catch (e) {}
                            }, 350);
                        },
                        loadProccess () {
                            this.loadShow = true;
                        },
                        unloadProccess () {
                            this.loadShow = false;
                        },
                        loadpageProccess (e) {
                            if (true === this.loadShow && 'right' === e.direction) this.loadShow = false;
                        },
                        checkFirstLaunch () {
                            if (this.firstLaunchChecked) return;
                            this.firstLaunchChecked = true;
                            _system2.default.get({
                                key: 'hasLaunchedBefore2',
                                success: (data)=>{
                                    if ('true' !== data) {
                                        _system2.default.set({
                                            key: 'hasLaunchedBefore2',
                                            value: 'true',
                                            success: ()=>{},
                                            fail: ()=>{}
                                        });
                                        _system3.default.push({
                                            uri: 'pages/about'
                                        });
                                    }
                                },
                                fail: ()=>{
                                    _system2.default.set({
                                        key: 'hasLaunchedBefore2',
                                        value: 'true',
                                        success: ()=>{},
                                        fail: ()=>{}
                                    });
                                    _system3.default.push({
                                        uri: 'pages/about'
                                    });
                                }
                            });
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
                                    (__fileM2.default || __fileM2).list({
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
                                    return _vm_.loadpageProccess(evt);
                                }
                            }
                        }
                    }, [
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "background"
                                        ],
                                        src: function() {
                                            return _vm_.bg;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.hidui(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "logo"
                                        ],
                                        src: "/pages/index/deactivelogo.png"
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "about"
                                        ],
                                        src: "/pages/index/info.png",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.about(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "settings"
                                        ],
                                        src: "/pages/index/settings.png",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.settings(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "group-1"
                                ]
                            }
                        }, [
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.uishow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mid"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.start(evt);
                                                }
                                            },
                                            value: "开始游戏"
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.uishow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mid"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.lastStart(evt);
                                                }
                                            },
                                            value: "从上次开始"
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.uishow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mid"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.loadProccess(evt);
                                                }
                                            },
                                            value: "读取存档"
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.uishow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mid"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.more(evt);
                                                }
                                            },
                                            value: "更多"
                                        }
                                    }, [])
                                ];
                            })
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return !_vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bc"
                                        ],
                                        src: "/common/bcgi/bg_placeholder.jpg"
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return !_vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reset2"
                                        ],
                                        src: "/common/reset.png",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.reset(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return !_vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "background2"
                                        ],
                                        src: function() {
                                            return _vm_.bg;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.hidui(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reset"
                                        ],
                                        src: "/common/reset.png",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.reset(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.uishow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "back"
                                        ],
                                        src: "/common/go.png",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.die(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.loadShow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page1"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.unloadProccess(evt);
                                                }
                                            },
                                            value: "返回"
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
                                            },
                                            bounces: function() {
                                                return true;
                                            }
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.saveSlots;
                                                },
                                                key: "index",
                                                value: "item"
                                            }
                                        }, function(index, item) {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "save-item"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadSlot(index + 1, evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "load"
                                                            ],
                                                            value: function() {
                                                                return "存档" + (index + 1) + ": " + item.text;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "load2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ])
                            ];
                        }),
                            aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.nameShow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page3"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "name-title"
                                            ],
                                            value: "请选择主角名字"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.selectName('Zichen', evt);
                                                }
                                            },
                                            value: "Zichen"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.selectName('乡野义大', evt);
                                                }
                                            },
                                            value: "乡野义大"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.selectName('阿强', evt);
                                                }
                                            },
                                            value: "阿强"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.selectName('小明', evt);
                                                }
                                            },
                                            value: "小明"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.selectName('阿杰', evt);
                                                }
                                            },
                                            value: "阿杰"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "name-hint"
                                            ],
                                            value: "点一个名字就用它"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "load"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.cancelName(evt);
                                                }
                                            },
                                            value: "返回"
                                        }
                                    }, [])
                                ])
                            ];
                        })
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
