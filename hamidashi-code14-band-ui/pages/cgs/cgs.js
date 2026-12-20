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
                            width: "100%",
                            height: "100%",
                            position: "relative"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "info-container"
                            ]
                        ],
                        {
                            position: "absolute",
                            flexDirection: "column",
                            alignItems: "center",
                            bottom: "20px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "page2"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(187, 187, 187, 0)",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            zIndex: 1,
                            width: "100%",
                            height: "100%",
                            position: "absolute",
                            top: 0,
                            left: 0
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
                            zIndex: -1,
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cgimg"
                            ]
                        ],
                        {
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            top: 0,
                            left: 0,
                            objectFit: "contain",
                            backgroundColor: "#000000",
                            zIndex: 1
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "character"
                            ]
                        ],
                        {
                            position: "absolute",
                            top: "20px",
                            left: "30px",
                            zIndex: 3,
                            transform: "{\"scaleX\":0.8,\"scaleY\":0.8}"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "backgroundimg"
                            ]
                        ],
                        {
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            top: 0,
                            left: 0,
                            objectFit: "cover",
                            zIndex: 2
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "info-text"
                            ]
                        ],
                        {
                            fontSize: "16px",
                            color: "#aab3d6",
                            textAlign: "center"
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
                            fontSize: "35px",
                            color: "#eef1ff",
                            fontWeight: 800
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
                            bottom: 0,
                            zIndex: 10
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
                            top: 0,
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "last-btn"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "15px",
                            bottom: "15px",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "enter-btn"
                            ]
                        ],
                        {
                            position: "absolute",
                            right: "15px",
                            bottom: "15px",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "last-btn1"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "15px",
                            bottom: "100px",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "enter-btn1"
                            ]
                        ],
                        {
                            position: "absolute",
                            right: "15px",
                            bottom: "100px",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "startBtn"
                            ]
                        ],
                        {
                            position: "absolute",
                            bottom: "15px",
                            paddingTop: "15px",
                            paddingRight: "40px",
                            paddingBottom: "15px",
                            paddingLeft: "40px",
                            backgroundColor: "rgba(30, 37, 72, 0.88)",
                            borderRadius: "28px",
                            borderTopColor: "#ffffff",
                            borderRightColor: "#ffffff",
                            borderBottomColor: "#ffffff",
                            borderLeftColor: "#ffffff",
                            borderStyle: "solid",
                            borderTopWidth: "2px",
                            borderRightWidth: "2px",
                            borderBottomWidth: "2px",
                            borderLeftWidth: "2px",
                            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "startText"
                            ]
                        ],
                        {
                            fontSize: "28px",
                            color: "#eef1ff",
                            fontWeight: 600,
                            letterSpacing: "2px"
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
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            marginTop: "20px",
                            marginRight: "0",
                            marginBottom: "20px",
                            marginLeft: "0",
                            position: "relative",
                            zIndex: 10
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
                            fontWeight: "bold",
                            textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)"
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
                            top: "15px",
                            zIndex: 20
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "content"
                            ]
                        ],
                        {
boxSizing: "border-box",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "90%",
                            backgroundColor: "rgba(30, 37, 72, 0.86)",
                            borderRadius: "24px",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px",
                            borderTopColor: "rgba(148, 163, 255, 0.22)",
                            borderRightColor: "rgba(148, 163, 255, 0.22)",
                            borderBottomColor: "rgba(148, 163, 255, 0.22)",
                            borderLeftColor: "rgba(148, 163, 255, 0.22)",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            marginTop: "15px",
                            marginRight: "15px",
                            marginBottom: "15px",
                            marginLeft: "15px",
                            zIndex: 2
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
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        data: {
                            jump: true,
                            cgshow: false,
                            lhshow: false,
                            sceneshow: false,
                            cgList: [
                                "internal://files/ev_asu_01a.jpg",
                                "internal://files/ev_asu_02a.jpg",
                                "internal://files/ev_asu_02b.jpg",
                                "internal://files/ev_asu_02c.jpg",
                                "internal://files/ev_asu_02d.jpg",
                                "internal://files/ev_asu_02e.jpg",
                                "internal://files/ev_asu_02f.jpg",
                                "internal://files/ev_asu_03a.jpg",
                                "internal://files/ev_asu_03b.jpg",
                                "internal://files/ev_asu_03c.jpg",
                                "internal://files/ev_asu_03d.jpg",
                                "internal://files/ev_asu_04a.jpg",
                                "internal://files/ev_asu_04b.jpg",
                                "internal://files/ev_asu_04c.jpg",
                                "internal://files/ev_asu_04c2.jpg",
                                "internal://files/ev_asu_04d.jpg",
                                "internal://files/ev_asu_04d2.jpg",
                                "internal://files/ev_asu_04e.jpg",
                                "internal://files/ev_asu_04e2.jpg",
                                "internal://files/ev_asu_04f.jpg",
                                "internal://files/ev_asu_04f2.jpg",
                                "internal://files/ev_asu_05a.jpg",
                                "internal://files/ev_asu_05b.jpg",
                                "internal://files/ev_asu_06a.jpg",
                                "internal://files/ev_asu_06b.jpg",
                                "internal://files/ev_asu_06c.jpg",
                                "internal://files/ev_asu_07a.jpg",
                                "internal://files/ev_asu_08a.jpg",
                                "internal://files/ev_asu_08b.jpg",
                                "internal://files/ev_asu_08b2.jpg",
                                "internal://files/ev_asu_08b3.jpg",
                                "internal://files/ev_asu_08c.jpg",
                                "internal://files/ev_asu_08d.jpg",
                                "internal://files/ev_asu_08e.jpg",
                                "internal://files/ev_asu_h02a.jpg",
                                "internal://files/ev_asu_h02b.jpg",
                                "internal://files/ev_asu_h02c.jpg",
                                "internal://files/ev_asu_h02c2.jpg",
                                "internal://files/ev_asu_h02c3.jpg",
                                "internal://files/ev_asu_h02c4.jpg",
                                "internal://files/ev_asu_h02d.jpg",
                                "internal://files/ev_asu_h02e.jpg",
                                "internal://files/ev_asu_h02e2.jpg",
                                "internal://files/ev_asu_h02e3.jpg",
                                "internal://files/ev_asu_h02e4.jpg",
                                "internal://files/ev_asu_h02e5.jpg",
                                "internal://files/ev_asu_h02e6.jpg",
                                "internal://files/ev_asu_h02f.jpg",
                                "internal://files/ev_asu_h02g.jpg",
                                "internal://files/ev_asu_h02g2.jpg",
                                "internal://files/ev_asu_h02h.jpg",
                                "internal://files/ev_asu_h02i.jpg",
                                "internal://files/ev_asu_h02j.jpg",
                                "internal://files/ev_com_00a.jpg",
                                "internal://files/ev_com_01a.jpg",
                                "internal://files/ev_com_01b.jpg",
                                "internal://files/ev_com_01c.jpg",
                                "internal://files/ev_com_01c2.jpg",
                                "internal://files/ev_com_01d.jpg",
                                "internal://files/ev_com_01e.jpg",
                                "internal://files/ev_com_01f.jpg",
                                "internal://files/ev_com_01g.jpg",
                                "internal://files/ev_com_02a.jpg",
                                "internal://files/ev_com_02a2.jpg",
                                "internal://files/ev_com_02b.jpg",
                                "internal://files/ev_com_02c.jpg",
                                "internal://files/ev_com_02c2.jpg",
                                "internal://files/ev_com_02c3.jpg",
                                "internal://files/ev_com_02l.jpg",
                                "internal://files/ev_com_03a.jpg",
                                "internal://files/ev_com_03b.jpg",
                                "internal://files/ev_com_03c.jpg",
                                "internal://files/ev_com_03c2.jpg",
                                "internal://files/ev_com_03d.jpg",
                                "internal://files/ev_com_03e.jpg",
                                "internal://files/ev_com_03e2.jpg",
                                "internal://files/ev_com_04a.jpg",
                                "internal://files/ev_com_04a2.jpg",
                                "internal://files/ev_com_04b.jpg",
                                "internal://files/ev_com_04c.jpg",
                                "internal://files/ev_com_04c2.jpg",
                                "internal://files/ev_com_04d.jpg",
                                "internal://files/ev_com_04e.jpg",
                                "internal://files/ev_com_05a.jpg",
                                "internal://files/ev_com_05a2.jpg",
                                "internal://files/ev_com_05b.jpg",
                                "internal://files/ev_com_06a.jpg",
                                "internal://files/ev_com_06b.jpg",
                                "internal://files/ev_com_06c.jpg",
                                "internal://files/ev_com_06d.jpg",
                                "internal://files/ev_com_06e.jpg",
                                "internal://files/ev_com_06e2.jpg",
                                "internal://files/ev_com_06f.jpg",
                                "internal://files/ev_com_06f2.jpg",
                                "internal://files/ev_com_06f3.jpg",
                                "internal://files/ev_com_06g.jpg",
                                "internal://files/ev_com_07a.jpg",
                                "internal://files/ev_com_07a2.jpg",
                                "internal://files/ev_com_07b.jpg",
                                "internal://files/ev_com_07c.jpg",
                                "internal://files/ev_com_07d.jpg",
                                "internal://files/ev_com_08a.jpg",
                                "internal://files/ev_com_08a2.jpg",
                                "internal://files/ev_com_08b.jpg",
                                "internal://files/ev_com_08b2.jpg",
                                "internal://files/ev_com_08c.jpg",
                                "internal://files/ev_com_08d.jpg",
                                "internal://files/ev_com_08e.jpg",
                                "internal://files/ev_com_08f.jpg",
                                "internal://files/ev_com_08g2.jpg",
                                "internal://files/ev_com_10a.jpg",
                                "internal://files/ev_com_10b.jpg",
                                "internal://files/ev_com_10c.jpg",
                                "internal://files/ev_com_10c2.jpg",
                                "internal://files/ev_com_10d.jpg",
                                "internal://files/ev_com_10e.jpg",
                                "internal://files/ev_com_10f.jpg",
                                "internal://files/ev_com_10g.jpg",
                                "internal://files/ev_com_10h.jpg",
                                "internal://files/ev_com_11a.jpg",
                                "internal://files/ev_com_11b.jpg",
                                "internal://files/ev_com_11c.jpg",
                                "internal://files/ev_com_11d.jpg",
                                "internal://files/ev_com_11e.jpg",
                                "internal://files/ev_com_11f.jpg",
                                "internal://files/ev_com_11g.jpg",
                                "internal://files/ev_com_11h.jpg",
                                "internal://files/ev_com_12a.jpg",
                                "internal://files/ev_com_12b.jpg",
                                "internal://files/ev_com_12c.jpg",
                                "internal://files/ev_com_12d.jpg",
                                "internal://files/ev_com_12e.jpg",
                                "internal://files/ev_com_12f.jpg",
                                "internal://files/ev_com_12g.jpg",
                                "internal://files/ev_com_12h.jpg",
                                "internal://files/ev_com_13a.jpg",
                                "internal://files/ev_com_13a2.jpg",
                                "internal://files/ev_com_13b.jpg",
                                "internal://files/ev_com_13c.jpg",
                                "internal://files/ev_com_13d.jpg",
                                "internal://files/ev_com_13e.jpg",
                                "internal://files/ev_com_13f.jpg",
                                "internal://files/ev_com_13g.jpg",
                                "internal://files/ev_com_13h.jpg",
                                "internal://files/ev_com_13i.jpg",
                                "internal://files/ev_hiy_01a.jpg",
                                "internal://files/ev_hiy_01b.jpg",
                                "internal://files/ev_hiy_01c.jpg",
                                "internal://files/ev_hiy_01d.jpg",
                                "internal://files/ev_hiy_01e.jpg",
                                "internal://files/ev_hiy_01f.jpg",
                                "internal://files/ev_hiy_01g.jpg",
                                "internal://files/ev_hiy_01h.jpg",
                                "internal://files/ev_hiy_02a.jpg",
                                "internal://files/ev_hiy_02a2.jpg",
                                "internal://files/ev_hiy_02b.jpg",
                                "internal://files/ev_hiy_02c.jpg",
                                "internal://files/ev_hiy_03a.jpg",
                                "internal://files/ev_hiy_03b.jpg",
                                "internal://files/ev_hiy_03c.jpg",
                                "internal://files/ev_hiy_03d.jpg",
                                "internal://files/ev_hiy_03e.jpg",
                                "internal://files/ev_hiy_03f.jpg",
                                "internal://files/ev_hiy_03g.jpg",
                                "internal://files/ev_hiy_03g2.jpg",
                                "internal://files/ev_hiy_03h.jpg",
                                "internal://files/ev_hiy_03i.jpg",
                                "internal://files/ev_hiy_03j.jpg",
                                "internal://files/ev_hiy_04a.jpg",
                                "internal://files/ev_hiy_04b.jpg",
                                "internal://files/ev_hiy_04c.jpg",
                                "internal://files/ev_hiy_04d.jpg",
                                "internal://files/ev_hiy_04e.jpg",
                                "internal://files/ev_hiy_05a.jpg",
                                "internal://files/ev_hiy_05b.jpg",
                                "internal://files/ev_hiy_05c.jpg",
                                "internal://files/ev_hiy_05d.jpg",
                                "internal://files/ev_hiy_06a.jpg",
                                "internal://files/ev_hiy_06b.jpg",
                                "internal://files/ev_hiy_06c.jpg",
                                "internal://files/ev_hiy_06d.jpg",
                                "internal://files/ev_hiy_06e.jpg",
                                "internal://files/ev_hiy_06e2.jpg",
                                "internal://files/ev_hiy_07a.jpg",
                                "internal://files/ev_hiy_07b.jpg",
                                "internal://files/ev_hiy_07c.jpg",
                                "internal://files/ev_hiy_h03a.jpg",
                                "internal://files/ev_hiy_h03b.jpg",
                                "internal://files/ev_hiy_h03c.jpg",
                                "internal://files/ev_hiy_h03d.jpg",
                                "internal://files/ev_hiy_h03e.jpg",
                                "internal://files/ev_hiy_h03f.jpg",
                                "internal://files/ev_hiy_h03g.jpg",
                                "internal://files/ev_kan_01a.jpg",
                                "internal://files/ev_kan_01b.jpg",
                                "internal://files/ev_kan_01c.jpg",
                                "internal://files/ev_kan_01d.jpg",
                                "internal://files/ev_kan_01d2.jpg",
                                "internal://files/ev_kan_01e.jpg",
                                "internal://files/ev_kan_01f.jpg",
                                "internal://files/ev_kan_01g.jpg",
                                "internal://files/ev_kan_02a.jpg",
                                "internal://files/ev_kan_02b.jpg",
                                "internal://files/ev_kan_02c.jpg",
                                "internal://files/ev_kan_03a.jpg",
                                "internal://files/ev_kan_03b.jpg",
                                "internal://files/ev_kan_04a.jpg",
                                "internal://files/ev_kan_05a.jpg",
                                "internal://files/ev_kan_05b.jpg",
                                "internal://files/ev_kan_05c.jpg",
                                "internal://files/ev_kan_05c2.jpg",
                                "internal://files/ev_kan_06a.jpg",
                                "internal://files/ev_kan_06b.jpg",
                                "internal://files/ev_kan_06c.jpg",
                                "internal://files/ev_kan_06d.jpg",
                                "internal://files/ev_kan_06e.jpg",
                                "internal://files/ev_kan_h04a.jpg",
                                "internal://files/ev_kan_h04b.jpg",
                                "internal://files/ev_sio_01a.jpg",
                                "internal://files/ev_sio_01b.jpg",
                                "internal://files/ev_sio_02a.jpg",
                                "internal://files/ev_sio_02b.jpg",
                                "internal://files/ev_sio_03a.jpg",
                                "internal://files/ev_sio_03b.jpg",
                                "internal://files/ev_sio_03c.jpg",
                                "internal://files/ev_sio_03d.jpg",
                                "internal://files/ev_sio_03e.jpg",
                                "internal://files/ev_sio_03f.jpg",
                                "internal://files/ev_sio_04a.jpg",
                                "internal://files/ev_sio_04a2.jpg",
                                "internal://files/ev_sio_04b.jpg",
                                "internal://files/ev_sio_04c.jpg",
                                "internal://files/ev_sio_04d.jpg",
                                "internal://files/ev_sio_04e.jpg",
                                "internal://files/ev_sio_04f.jpg",
                                "internal://files/ev_sio_05a.jpg",
                                "internal://files/ev_sio_05b.jpg",
                                "internal://files/ev_sio_05c.jpg",
                                "internal://files/ev_sio_05d.jpg",
                                "internal://files/ev_sio_06a.jpg",
                                "internal://files/ev_sio_06b.jpg",
                                "internal://files/ev_sio_07a.jpg",
                                "internal://files/ev_sio_07b.jpg",
                                "internal://files/ev_sio_07c.jpg",
                                "internal://files/ev_sio_h03a.jpg",
                                "internal://files/ev_sio_h03a2.jpg",
                                "internal://files/ev_sio_h03b.jpg",
                                "internal://files/ev_sio_h03b2.jpg",
                                "internal://files/catch01.jpg",
                                "internal://files/catch02.jpg",
                                "internal://files/catch03.jpg",
                                "internal://files/catch04.jpg",
                                "internal://files/catch05.jpg",
                                "internal://files/catch06.jpg",
                                "internal://files/cutin_001.jpg",
                                "internal://files/cutin_002.jpg",
                                "internal://files/cutin_004.jpg",
                                "internal://files/cutin_007.jpg",
                                "internal://files/cutin_008.jpg",
                                "internal://files/cutin_009.jpg",
                                "internal://files/scene-25c.jpg",
                                "internal://files/trialend.jpg",
                                "/common/evig/sd_com_01a.jpg",
                                "/common/evig/sd_com_01b.jpg",
                                "/common/evig/sd_com_01c.jpg",
                                "/common/evig/sd_com_02a.jpg",
                                "/common/evig/sd_com_02b.jpg",
                                "/common/evig/sd_com_02c.jpg",
                                "/common/evig/sd_com_03a.jpg",
                                "/common/evig/sd_com_03b.jpg",
                                "/common/evig/sd_com_03c.jpg",
                                "/common/evig/sd_com_03d.jpg",
                                "/common/evig/sd_com_04a.jpg",
                                "/common/evig/sd_com_04b.jpg",
                                "/common/evig/sd_com_04c.jpg",
                                "/common/evig/sd_com_04d.jpg",
                                "/common/evig/sd_com_05a.jpg",
                                "/common/evig/sd_com_05b.jpg",
                                "/common/evig/sd_com_05c.jpg",
                                "/common/evig/sd_com_05d.jpg",
                                "/common/evig/sd_com_06a.jpg",
                                "/common/evig/sd_com_06b.jpg",
                                "/common/evig/sd_com_06c.jpg",
                                "/common/evig/sd_com_06d.jpg",
                                "/common/evig/sd_com_06e.jpg",
                                "/common/evig/sd_com_07a.jpg",
                                "/common/evig/sd_com_07b.jpg",
                                "/common/evig/sd_com_07c.jpg",
                                "/common/evig/sd_com_07d.jpg",
                                "/common/evig/sd_com_07e.jpg",
                                "/common/evig/sd_com_07f.jpg",
                                "/common/evig/sd_com_07g.jpg",
                                "/common/evig/sd_com_07h.jpg",
                                "/common/evig/sd_com_07i.jpg",
                                "/common/evig/sd_com_07j.jpg",
                                "/common/evig/sd_com_08a.jpg",
                                "/common/evig/sd_com_08b.jpg",
                                "/common/evig/sd_com_08c.jpg",
                                "/common/evig/sd_com_08d.jpg",
                                "/common/evig/sd_com_08e.jpg",
                                "/common/evig/sd_com_09a.jpg",
                                "/common/evig/sd_com_09b.jpg",
                                "/common/evig/sd_com_09c.jpg",
                                "/common/evig/sd_com_09d.jpg",
                                "/common/evig/sd_com_09e.jpg",
                                "/common/evig/sd_com_09f.jpg",
                                "/common/evig/sd_com_09g.jpg",
                                "/common/evig/sd_com_09h.jpg",
                                "/common/evig/sd_com_09i.jpg",
                                "/common/evig/sd_com_09i2.jpg",
                                "/common/evig/sd_com_09j.jpg",
                                "/common/evig/sd_com_09k.jpg",
                                "/common/evig/sd_com_09l.jpg",
                                "/common/evig/sd_com_99a.jpg",
                                "/common/evig/sd_com_99d.jpg",
                                "/common/evig/sd_com_99e.jpg",
                                "/common/evig/sd_com_99g.jpg"
                            ],
                            cgIndex: 0,
                            currentCG: '',
                            characterList: [
                                "/common/cimg/gal_asu_noa0000.png",
                                "/common/cimg/gal_asu_noa0010.png",
                                "/common/cimg/gal_asu_noa0200.png",
                                "/common/cimg/gal_asu_noa0210.png",
                                "/common/cimg/gal_asu_noa0300.png",
                                "/common/cimg/gal_asu_noa0500.png",
                                "/common/cimg/gal_asu_noa0510.png",
                                "/common/cimg/gal_asu_noa0600.png",
                                "/common/cimg/gal_asu_noa0610.png",
                                "/common/cimg/gal_asu_noa0700.png",
                                "/common/cimg/gal_asu_noa0800.png",
                                "/common/cimg/gal_asu_noa0810.png",
                                "/common/cimg/gal_asu_noa0900.png",
                                "/common/cimg/gal_asu_noa0910.png",
                                "/common/cimg/gal_asu_nob0000.png",
                                "/common/cimg/gal_asu_nob0200.png",
                                "/common/cimg/gal_asu_nob0210.png",
                                "/common/cimg/gal_asu_nob0300.png",
                                "/common/cimg/gal_asu_nob0500.png",
                                "/common/cimg/gal_asu_nob0510.png",
                                "/common/cimg/gal_asu_nob0600.png",
                                "/common/cimg/gal_asu_nob0610.png",
                                "/common/cimg/gal_asu_nob0710.png",
                                "/common/cimg/gal_asu_nob0800.png",
                                "/common/cimg/gal_asu_nob0810.png",
                                "/common/cimg/gal_asu_nob0900.png",
                                "/common/cimg/gal_asu_nob0910.png",
                                "/common/cimg/gal_ame_noa0000.png",
                                "/common/cimg/gal_ame_noa0200.png",
                                "/common/cimg/gal_ame_noa0500.png",
                                "/common/cimg/gal_ame_noa0800.png",
                                "/common/cimg/gal_ame_noa0900.png",
                                "/common/cimg/gal_ame_nob0200.png",
                                "/common/cimg/gal_ame_nob0500.png",
                                "/common/cimg/gal_ame_nob0800.png",
                                "/common/cimg/gal_ame_nob0900.png",
                                "/common/cimg/gal_hiy_noa0000.png",
                                "/common/cimg/gal_hiy_noa0200.png",
                                "/common/cimg/gal_hiy_noa0210.png",
                                "/common/cimg/gal_hiy_noa0500.png",
                                "/common/cimg/gal_hiy_noa0510.png",
                                "/common/cimg/gal_hiy_noa0700.png",
                                "/common/cimg/gal_hiy_noa0710.png",
                                "/common/cimg/gal_hiy_noa0900.png",
                                "/common/cimg/gal_hiy_nob0000.png",
                                "/common/cimg/gal_hiy_nob0200.png",
                                "/common/cimg/gal_hiy_nob0210.png",
                                "/common/cimg/gal_hiy_nob0500.png",
                                "/common/cimg/gal_hiy_nob0510.png",
                                "/common/cimg/gal_hiy_nob0700.png",
                                "/common/cimg/gal_hiy_nob0710.png",
                                "/common/cimg/gal_hiy_nob0900.png",
                                "/common/cimg/gal_hiy_nob0910.png",
                                "/common/cimg/gal_hir_noa0200.png",
                                "/common/cimg/gal_hir_noa0500.png",
                                "/common/cimg/gal_hir_noa0800.png",
                                "/common/cimg/gal_rir_noa0200.png",
                                "/common/cimg/gal_kan_noa0000.png",
                                "/common/cimg/gal_kan_noa0010.png",
                                "/common/cimg/gal_kan_noa0200.png",
                                "/common/cimg/gal_kan_noa0210.png",
                                "/common/cimg/gal_kan_noa0500.png",
                                "/common/cimg/gal_kan_noa0510.png",
                                "/common/cimg/gal_kan_noa0700.png",
                                "/common/cimg/gal_kan_noa0710.png",
                                "/common/cimg/gal_kan_noa0800.png",
                                "/common/cimg/gal_kan_noa0810.png",
                                "/common/cimg/gal_kan_noa0900.png",
                                "/common/cimg/gal_kan_noa0910.png",
                                "/common/cimg/gal_kan_nob0000.png",
                                "/common/cimg/gal_kan_nob0010.png",
                                "/common/cimg/gal_kan_nob0200.png",
                                "/common/cimg/gal_kan_nob0210.png",
                                "/common/cimg/gal_kan_nob0500.png",
                                "/common/cimg/gal_kan_nob0510.png",
                                "/common/cimg/gal_kan_nob0700.png",
                                "/common/cimg/gal_kan_nob0710.png",
                                "/common/cimg/gal_kan_nob0800.png",
                                "/common/cimg/gal_kan_nob0810.png",
                                "/common/cimg/gal_kan_nob0900.png",
                                "/common/cimg/gal_kan_nob0910.png",
                                "/common/cimg/gal_shi_noa0000.png",
                                "/common/cimg/gal_shi_noa0200.png",
                                "/common/cimg/gal_shi_noa0210.png",
                                "/common/cimg/gal_shi_noa0500.png",
                                "/common/cimg/gal_shi_noa0510.png",
                                "/common/cimg/gal_shi_noa0800.png",
                                "/common/cimg/gal_shi_noa0810.png",
                                "/common/cimg/gal_shi_noa0900.png",
                                "/common/cimg/gal_shi_noa0910.png",
                                "/common/cimg/gal_shi_nob0010.png",
                                "/common/cimg/gal_shi_nob0200.png",
                                "/common/cimg/gal_shi_nob0210.png",
                                "/common/cimg/gal_shi_nob0500.png",
                                "/common/cimg/gal_shi_nob0510.png",
                                "/common/cimg/gal_shi_nob0710.png",
                                "/common/cimg/gal_shi_nob0800.png",
                                "/common/cimg/gal_shi_nob0810.png",
                                "/common/cimg/gal_shi_nob0900.png",
                                "/common/cimg/gal_shi_nob0910.png",
                                "/common/cimg/gal_suk_noa0000.png",
                                "/common/cimg/gal_mir_noa0000.png",
                                "/common/cimg/gal_mir_noa0010.png",
                                "/common/cimg/gal_mir_noa0200.png",
                                "/common/cimg/gal_mir_noa0210.png",
                                "/common/cimg/gal_mir_noa0300.png",
                                "/common/cimg/gal_mir_noa0310.png",
                                "/common/cimg/gal_mir_noa0500.png",
                                "/common/cimg/gal_mir_noa0510.png",
                                "/common/cimg/gal_mir_noa0900.png",
                                "/common/cimg/gal_mir_noa0910.png"
                            ],
                            charIndex: 0,
                            currentChar: '/common/cimg/na01_1.png',
                            backgroundList: [
                                "/common/bcgi/bg001_a.jpg",
                                "/common/bcgi/bg001_b.jpg",
                                "/common/bcgi/bg001_c.jpg",
                                "/common/bcgi/bg001_d.jpg",
                                "/common/bcgi/bg001_e.jpg",
                                "/common/bcgi/bg002_a.jpg",
                                "/common/bcgi/bg002_b.jpg",
                                "/common/bcgi/bg002_c.jpg",
                                "/common/bcgi/bg004_a.jpg",
                                "/common/bcgi/bg004_c.jpg",
                                "/common/bcgi/bg005_a.jpg",
                                "/common/bcgi/bg006_a.jpg",
                                "/common/bcgi/bg006_b.jpg",
                                "/common/bcgi/bg006_c.jpg",
                                "/common/bcgi/bg007_a.jpg",
                                "/common/bcgi/bg007_b.jpg",
                                "/common/bcgi/bg007_c.jpg",
                                "/common/bcgi/bg008_a.jpg",
                                "/common/bcgi/bg008_b.jpg",
                                "/common/bcgi/bg008_c.jpg",
                                "/common/bcgi/bg009_a.jpg",
                                "/common/bcgi/bg009_b.jpg",
                                "/common/bcgi/bg010_2_a.jpg",
                                "/common/bcgi/bg010_a.jpg",
                                "/common/bcgi/bg010_b.jpg",
                                "/common/bcgi/bg011_2_a.jpg",
                                "/common/bcgi/bg011_2_b.jpg",
                                "/common/bcgi/bg011_a.jpg",
                                "/common/bcgi/bg011_b.jpg",
                                "/common/bcgi/bg011_c.jpg",
                                "/common/bcgi/bg012_a.jpg",
                                "/common/bcgi/bg012_d.jpg",
                                "/common/bcgi/bg013_2_a.jpg",
                                "/common/bcgi/bg013_a.jpg",
                                "/common/bcgi/bg013_b.jpg",
                                "/common/bcgi/bg014_a.jpg",
                                "/common/bcgi/bg014_b.jpg",
                                "/common/bcgi/bg014_c.jpg",
                                "/common/bcgi/bg015_b.jpg",
                                "/common/bcgi/bg015_c.jpg",
                                "/common/bcgi/bg016_a.jpg",
                                "/common/bcgi/bg016_b.jpg",
                                "/common/bcgi/bg016_c.jpg",
                                "/common/bcgi/bg017_a.jpg",
                                "/common/bcgi/bg017_b.jpg",
                                "/common/bcgi/bg017_e.jpg",
                                "/common/bcgi/bg017_f.jpg",
                                "/common/bcgi/bg018_a.jpg",
                                "/common/bcgi/bg018_b.jpg",
                                "/common/bcgi/bg018_c.jpg",
                                "/common/bcgi/bg019_a.jpg",
                                "/common/bcgi/bg019_b.jpg",
                                "/common/bcgi/bg019_c.jpg",
                                "/common/bcgi/bg020_a.jpg",
                                "/common/bcgi/bg020_c.jpg",
                                "/common/bcgi/bg021_a.jpg",
                                "/common/bcgi/bg022_a.jpg",
                                "/common/bcgi/bg023_a.jpg",
                                "/common/bcgi/bg023_c.jpg",
                                "/common/bcgi/bg024_a.jpg",
                                "/common/bcgi/bg024_c.jpg",
                                "/common/bcgi/bg025_c.jpg",
                                "/common/bcgi/bg026_a.jpg",
                                "/common/bcgi/bg027_a.jpg",
                                "/common/bcgi/bg028_a.jpg",
                                "/common/bcgi/bg099_a.jpg",
                                "/common/bcgi/bg099_b.jpg",
                                "/common/bcgi/bg099_c.jpg",
                                "/common/bcgi/bg099_d.jpg",
                                "/common/bcgi/bg099_e.jpg",
                                "/common/bcgi/black.jpg",
                                "/common/bcgi/white.jpg"
                            ],
                            bgIndex: 0,
                            currentBg: '/common/bcgi/空_夕.jpg',
                            sceneList: [],
                            sceneIndex: 0,
                            cguishow: true,
                            lhchshow: true,
                            lhuishow: true
                        },
                        onInit () {
                            if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; setTimeout(function () { try { if (!__selfCg.__destroyed) __selfCg.__initCgReceiver(); } catch (e) {} }, 15000); } 
                            console.log('鉴赏页面初始化');
                            this.initImages();
                        },
                        initImages () {
                            console.log('初始化图片列表...');
                            if (this.cgList.length > 0) {
                                this.currentCG = this.cgList[0];
                                console.log('设置默认CG:', this.currentCG);
                            } else console.log('CG列表为空');
                            if (this.characterList.length > 0) {
                                this.currentChar = this.characterList[0];
                                console.log('设置默认角色立绘:', this.currentChar);
                            }
                            if (this.backgroundList.length > 0) {
                                this.currentBg = this.backgroundList[0];
                                console.log('设置默认背景:', this.currentBg);
                            }
                            console.log('图片初始化完成');
                            console.log('CG数量:', this.cgList.length);
                            console.log('立绘数量:', this.characterList.length);
                            console.log('背景数量:', this.backgroundList.length);
                        },
                        hidcgui () {
                            this.cguishow = !this.cguishow;
                        },
                        hidlhch () {
                            this.lhchshow = !this.lhchshow;
                        },
                        hidlhui () {
                            this.lhuishow = !this.lhuishow;
                        },
                        showcg () {
                            this.jump = false;
                            this.cgshow = true;
                            this.lhshow = false;
                            this.sceneshow = false;
                            if (this.cgList.length > 0 && this.cgIndex < this.cgList.length) this.currentCG = this.cgList[this.cgIndex];
                            console.log('进入CG鉴赏，当前CG:', this.currentCG);
                        },
                        showlh () {
                            this.jump = false;
                            this.cgshow = false;
                            this.lhshow = true;
                            this.sceneshow = false;
                            if (this.characterList.length > 0 && this.charIndex < this.characterList.length) this.currentChar = this.characterList[this.charIndex];
                            if (this.backgroundList.length > 0 && this.bgIndex < this.backgroundList.length) this.currentBg = this.backgroundList[this.bgIndex];
                            console.log('进入立绘鉴赏，当前角色:', this.currentChar, '背景:', this.currentBg);
                        },
                        showscene () {
                            this.jump = false;
                            this.cgshow = false;
                            this.lhshow = false;
                            this.sceneshow = true;
                            console.log('进入场景鉴赏');
                        },
                        lastcg () {
                            if (0 === this.cgList.length) return void console.log('CG列表为空，无法切换');
                            this.cgIndex = (this.cgIndex - 1 + this.cgList.length) % this.cgList.length;
                            this.currentCG = this.cgList[this.cgIndex];
                            console.log('切换到CG:', this.cgIndex + 1, '/', this.cgList.length, '路径:', this.currentCG);
                        },
                        entercg () {
                            if (0 === this.cgList.length) return void console.log('CG列表为空，无法切换');
                            this.cgIndex = (this.cgIndex + 1) % this.cgList.length;
                            this.currentCG = this.cgList[this.cgIndex];
                            console.log('切换到CG:', this.cgIndex + 1, '/', this.cgList.length, '路径:', this.currentCG);
                        },
                        lastlh () {
                            if (0 === this.characterList.length) return void console.log('角色列表为空，无法切换');
                            this.charIndex = (this.charIndex - 1 + this.characterList.length) % this.characterList.length;
                            this.currentChar = this.characterList[this.charIndex];
                            console.log('切换到立绘:', this.charIndex + 1, '/', this.characterList.length, '路径:', this.currentChar);
                        },
                        enterlh () {
                            if (0 === this.characterList.length) return void console.log('角色列表为空，无法切换');
                            this.charIndex = (this.charIndex + 1) % this.characterList.length;
                            this.currentChar = this.characterList[this.charIndex];
                            console.log('切换到立绘:', this.charIndex + 1, '/', this.characterList.length, '路径:', this.currentChar);
                        },
                        lastcgb () {
                            if (0 === this.backgroundList.length) return void console.log('背景列表为空，无法切换');
                            this.bgIndex = (this.bgIndex - 1 + this.backgroundList.length) % this.backgroundList.length;
                            this.currentBg = this.backgroundList[this.bgIndex];
                            console.log('切换到背景:', this.bgIndex + 1, '/', this.backgroundList.length, '路径:', this.currentBg);
                        },
                        entercgb () {
                            if (0 === this.backgroundList.length) return void console.log('背景列表为空，无法切换');
                            this.bgIndex = (this.bgIndex + 1) % this.backgroundList.length;
                            this.currentBg = this.backgroundList[this.bgIndex];
                            console.log('切换到背景:', this.bgIndex + 1, '/', this.backgroundList.length, '路径:', this.currentBg);
                        },
                        back () {
                            if (true === this.jump) _system.default.back({
                                uri: 'pages/more'
                            });
                            else {
                                this.jump = true;
                                this.cgshow = false;
                                this.lhshow = false;
                                this.sceneshow = false;
                                console.log('返回主菜单');
                            }
                        },
                        lastsc () {
                            console.log('上一个场景');
                        },
                        entersc () {
                            console.log('下一个场景');
                        },
                        loadStart () {
                            console.log('开始场景鉴赏');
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
        try { __sg2.set({ key: 'hamidashiCgResumeV2', value: resVal, success: done2, fail: done2 }); } catch (e) { done2(); }
    };
    try { __sg2.set({ key: 'hamidashiCgRegV2', value: regVal, success: step2, fail: step2 }); } catch (e) { step2(); }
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
    try { __sg2.get({ key: 'hamidashiCgRegV2', success: function (v) { try { var o1 = JSON.parse(v || '{}'); __st2.reg = (o1 && typeof o1 === 'object' && !Array.isArray(o1)) ? o1 : {}; } catch (e) { if (!__st2.reg) __st2.reg = {}; } step(); }, fail: function () { if (!__st2.reg) __st2.reg = {}; step(); } }); } catch (e) { if (!__st2.reg) __st2.reg = {}; step(); }
    try { __sg2.get({ key: 'hamidashiCgResumeV2', success: function (v) { try { var o2 = JSON.parse(v || '{}'); __st2.resumeMap = (o2 && typeof o2 === 'object' && !Array.isArray(o2)) ? o2 : {}; } catch (e) { if (!__st2.resumeMap) __st2.resumeMap = {}; } step(); }, fail: function () { if (!__st2.resumeMap) __st2.resumeMap = {}; step(); } }); } catch (e) { if (!__st2.resumeMap) __st2.resumeMap = {}; step(); }
    if (typeof setTimeout === 'function') setTimeout(function () { finish(); }, 2500);
};
var __gap2 = function () {
    var s = __st2.sess;
    if (!s || s.finished) return;
    var now = Date.now();
    if (s.lastGapNext === s.next && now - s.lastGapAt < 500) return;
    s.lastGapNext = s.next;
    s.lastGapAt = now;
    __ack2({ type: 'hamidashi.files.gap', requestId: s.requestId, next: s.next });
};
var __complete2 = function () {
    var s = __st2.sess;
    if (!s || s.finished) return;
    if (s.totalBytes > 0 && s.doneBytes !== s.totalBytes) {
        s.finished = true;
        __st2.progText = '大小对不上，将按断点重传';
        __st2.lastErr = '大小校验失败 ' + s.doneBytes + '/' + s.totalBytes;
        __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'size', detail: s.doneBytes + '/' + s.totalBytes });
        return;
    }
    s.finished = true;
    __saveResume2();
    __st2.status = '接收完成';
    __st2.progText = '完成';
    __st2.barW = 260;
    __ack2({ type: 'hamidashi.files.complete', requestId: s.requestId });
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
        __ack2({ type: 'hamidashi.files.gap', requestId: s.requestId, next: s.next });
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
        __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: firstIdx });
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
            __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: firstIdx });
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
            if (needAck) __ack2({ type: 'hamidashi.files.chunk-ok', requestId: s.requestId, upToIndex: s.next - 1 });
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
        __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'bad-chunk', detail: name, rewindTo: rFirst });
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
                    __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'write-300', detail: '手环存储不足' });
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
                __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'write-' + code, detail: why });
            }
        });
    } catch (e) {
        s.writing = false;
        s.inflight = null;
        s.finished = true;
        __st2.progText = '保存异常';
        __ack2({ type: 'hamidashi.files.error', requestId: s.requestId, error: 'write' });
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
        __ack2({ type: 'hamidashi.files.ready', requestId: msg.requestId || '', resumeFrom: resumeFrom, resumeBytes: doneBytes, resumePath: partialPath, resumeExact: true, resumed: (doneBytes > 0 || !!partialPath) });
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
    if (msg.type === 'hamidashi.app.hello') {
        __st2.connected = true;
        __st2.connState = '已连接';
        if (!__st2.sess || __st2.sess.finished) __st2.status = '已连接，等待推送';
        __ack2({ type: 'hamidashi.app.hello-ok', requestId: msg.requestId || '', protocol: 1, appVersion: '1.0.5', versionCode: 6, features: ['packs', 'sync3'], syncProtocol: 3, maxChunkBytes: 9000, chunkBytes: 9000, receiveWindow: 4 });
        __jump2();
    } else if (msg.type === 'hamidashi.app.ping') {
        __ack2({ type: 'hamidashi.app.pong', requestId: msg.requestId || '' });
    } else if (msg.type === 'hamidashi.files.begin') {
        __begin2(msg);
    } else if (msg.type === 'hamidashi.files.chunk') {
        var s = __st2.sess;
        if (!s || s.finished) {
            __ack2({ type: 'hamidashi.files.error', requestId: msg.requestId || '', error: 'no-session' });
            return;
        }
        if (msg.requestId && s.requestId && msg.requestId !== s.requestId) { __ack2({ type: 'hamidashi.files.error', requestId: msg.requestId, error: 'no-session', detail: '会话不匹配' }); return; }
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
                            ]
                        }
                    }, [
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "bcg"
                                ],
                                src: "/common/bcgi/空_夕.jpg"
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
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return true === _vm_.jump;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page2"
                                        ]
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
                                                value: "鉴赏模式"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "content"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.showcg(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid"
                                                ],
                                                value: "CG鉴赏"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "content"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.showlh(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid"
                                                ],
                                                value: "立绘鉴赏"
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
                                    return true === _vm_.cgshow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page2"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "cgimg"
                                            ],
                                            src: function() {
                                                return _vm_.currentCG;
                                            },
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.hidcgui(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.cguishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bt"
                                                    ],
                                                    src: "/common/bt.png"
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.cguishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "hd"
                                                    ],
                                                    src: "/common/hd.png"
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "header"
                                            ]
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.cguishow;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "title"
                                                        ],
                                                        value: "CG鉴赏"
                                                    }
                                                }, [])
                                            ];
                                        })
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "info-container"
                                            ]
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.cguishow;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "info-text"
                                                        ],
                                                        value: function() {
                                                            return _vm_.cgIndex + 1 + "/" + _vm_.cgList.length;
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        })
                                    ]),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.cguishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "last-btn"
                                                    ],
                                                    src: "/common/back.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.lastcg(evt);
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
                                                return _vm_.cguishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "enter-btn"
                                                    ],
                                                    src: "/common/go.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.entercg(evt);
                                                        }
                                                    }
                                                }
                                            }, [])
                                        ];
                                    })
                                ])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return true === _vm_.lhshow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page2"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "backgroundimg"
                                            ],
                                            src: function() {
                                                return _vm_.currentBg;
                                            },
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.hidlhch(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.lhchshow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "character"
                                                    ],
                                                    src: function() {
                                                        return _vm_.currentChar;
                                                    },
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.hidlhui(evt);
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
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bt"
                                                    ],
                                                    src: "/common/bt.png"
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "hd"
                                                    ],
                                                    src: "/common/hd.png"
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "header"
                                            ]
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.lhuishow;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "title"
                                                        ],
                                                        value: "立绘鉴赏"
                                                    }
                                                }, [])
                                            ];
                                        })
                                    ]),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "info-container"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return _vm_.lhuishow;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "info-text"
                                                                ],
                                                                value: function() {
                                                                    return "背景: " + (_vm_.bgIndex + 1) + "/" + _vm_.backgroundList.length;
                                                                }
                                                            }
                                                        }, [])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return _vm_.lhuishow;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "info-text"
                                                                ],
                                                                value: function() {
                                                                    return "角色: " + (_vm_.charIndex + 1) + "/" + _vm_.characterList.length;
                                                                }
                                                            }
                                                        }, [])
                                                    ];
                                                })
                                            ])
                                        ];
                                    }),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "last-btn1"
                                                    ],
                                                    src: "/common/back.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.lastcgb(evt);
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
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "enter-btn1"
                                                    ],
                                                    src: "/common/go.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.entercgb(evt);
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
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "last-btn"
                                                    ],
                                                    src: "/common/back.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.lastlh(evt);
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
                                                return _vm_.lhuishow;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "enter-btn"
                                                    ],
                                                    src: "/common/go.png",
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.enterlh(evt);
                                                        }
                                                    }
                                                }
                                            }, [])
                                        ];
                                    })
                                ])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return true === _vm_.sceneshow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "page2"
                                        ]
                                    }
                                }, [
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
                                                value: "场景鉴赏"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "last-btn"
                                            ],
                                            src: "/common/back.png",
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.lastsc(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "enter-btn"
                                            ],
                                            src: "/common/go.png",
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.entersc(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "startBtn"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "startText"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.loadStart(evt);
                                                    }
                                                },
                                                value: "开始"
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
                                    return _vm_.jump || _vm_.lhuishow && _vm_.cguishow;
                                }
                            }
                        }, function() {
                            return [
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
