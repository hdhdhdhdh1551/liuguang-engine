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
                            width: "336px",
                            height: "480px",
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
"internal://files/5_let_r06.jpg",
"internal://files/5_let_r06_2.jpg",
"internal://files/5_let_r06_3.jpg",
"internal://files/5_let_r13.jpg",
"internal://files/az01.jpg",
"internal://files/az02.jpg",
"internal://files/az03.jpg",
"internal://files/az04.jpg",
"internal://files/az05.jpg",
"internal://files/az06.jpg",
"internal://files/az07.jpg",
"internal://files/az08.jpg",
"internal://files/blackcard.jpg",
"internal://files/call_bachan.jpg",
"internal://files/call_haha.jpg",
"internal://files/call_kanon.jpg",
"internal://files/call_let.jpg",
"internal://files/call_mane.jpg",
"internal://files/call_sayu.jpg",
"internal://files/call_sayumi.jpg",
"internal://files/call_sion.jpg",
"internal://files/call_touka.jpg",
"internal://files/cinema01.jpg",
"internal://files/comment.jpg",
"internal://files/cross_ex01.jpg",
"internal://files/cross_m01.jpg",
"internal://files/cross_m03.jpg",
"internal://files/cross_s01.jpg",
"internal://files/cross_s02.jpg",
"internal://files/curtain.jpg",
"internal://files/cutin_l_kan.jpg",
"internal://files/cutin_l_let.jpg",
"internal://files/cutin_l_say.jpg",
"internal://files/cutin_l_shi.jpg",
"internal://files/cutin_l_tou.jpg",
"internal://files/cutin_phone_bg.jpg",
"internal://files/cutin_r_kan.jpg",
"internal://files/cutin_r_let.jpg",
"internal://files/cutin_r_say.jpg",
"internal://files/cutin_r_yuk.jpg",
"internal://files/daifuku_01.jpg",
"internal://files/daifuku_02.jpg",
"internal://files/daifuku_03.jpg",
"internal://files/daifuku_04.jpg",
"internal://files/ema.jpg",
"internal://files/ema_sion.jpg",
"internal://files/ev_com_c02_01.jpg",
"internal://files/ev_com_c02_08.jpg",
"internal://files/ev_com_c02_09.jpg",
"internal://files/ev_com_c02_10.jpg",
"internal://files/ev_com_c02_12.jpg",
"internal://files/ev_com_c02_13.jpg",
"internal://files/ev_com_c02_14.jpg",
"internal://files/ev_com_c02_17.jpg",
"internal://files/ev_kan_c01_01.jpg",
"internal://files/ev_kan_c01_02.jpg",
"internal://files/ev_kan_c01_06.jpg",
"internal://files/ev_kan_c01_07.jpg",
"internal://files/ev_kan_c01_08.jpg",
"internal://files/ev_kan_c01_09.jpg",
"internal://files/ev_kan_c02_01.jpg",
"internal://files/ev_kan_c02_02.jpg",
"internal://files/ev_kan_c02_04.jpg",
"internal://files/ev_kan_c02_05.jpg",
"internal://files/ev_kan_c03_01.jpg",
"internal://files/ev_kan_c03_03.jpg",
"internal://files/ev_kan_c03_04.jpg",
"internal://files/ev_kan_c03_06.jpg",
"internal://files/ev_kan_c03_08.jpg",
"internal://files/ev_kan_c03_09.jpg",
"internal://files/ev_kan_c03_10.jpg",
"internal://files/ev_kan_c04_01.jpg",
"internal://files/ev_kan_c04_02.jpg",
"internal://files/ev_kan_c04_03.jpg",
"internal://files/ev_kan_c04_04.jpg",
"internal://files/ev_kan_c04_05.jpg",
"internal://files/ev_kan_c05_01.jpg",
"internal://files/ev_kan_c05_02.jpg",
"internal://files/ev_kan_c05_03.jpg",
"internal://files/ev_kan_c05_04.jpg",
"internal://files/ev_kan_c05_05.jpg",
"internal://files/ev_kan_c05_06.jpg",
"internal://files/ev_kan_c06_01.jpg",
"internal://files/ev_kan_c06_02.jpg",
"internal://files/ev_kan_c06_03.jpg",
"internal://files/ev_kan_c06_04.jpg",
"internal://files/ev_kan_c07_01.jpg",
"internal://files/ev_kan_c07_02.jpg",
"internal://files/ev_kan_c07_03.jpg",
"internal://files/ev_kan_c07_04.jpg",
"internal://files/ev_kan_c07_05.jpg",
"internal://files/ev_kan_c07_07.jpg",
"internal://files/ev_kan_c08_01.jpg",
"internal://files/ev_kan_c08_03.jpg",
"internal://files/ev_kan_c08_04.jpg",
"internal://files/ev_kan_c08_05.jpg",
"internal://files/ev_kan_c09_01.jpg",
"internal://files/ev_kan_c09_02.jpg",
"internal://files/ev_kan_c09_03.jpg",
"internal://files/ev_kan_c09_04.jpg",
"internal://files/ev_kan_c09_05.jpg",
"internal://files/ev_kan_c09_06.jpg",
"internal://files/ev_kan_c09_07.jpg",
"internal://files/ev_kan_c09_08.jpg",
"internal://files/ev_kan_c09_09.jpg",
"internal://files/ev_kan_c09_10.jpg",
"internal://files/ev_kan_c09_11.jpg",
"internal://files/ev_kan_c09_12.jpg",
"internal://files/ev_kan_c09_14.jpg",
"internal://files/ev_kan_c09_15.jpg",
"internal://files/ev_kan_c09_16.jpg",
"internal://files/ev_kan_c09_17.jpg",
"internal://files/ev_kan_c09_18.jpg",
"internal://files/ev_kan_c09_19.jpg",
"internal://files/ev_kan_c10_01.jpg",
"internal://files/ev_kan_c10_02.jpg",
"internal://files/ev_kan_c10_03.jpg",
"internal://files/ev_kan_c10_04.jpg",
"internal://files/ev_let_c01_01.jpg",
"internal://files/ev_let_c01_02.jpg",
"internal://files/ev_let_c01_03.jpg",
"internal://files/ev_let_c02_01.jpg",
"internal://files/ev_let_c02_02.jpg",
"internal://files/ev_let_c02_03.jpg",
"internal://files/ev_let_c03_01.jpg",
"internal://files/ev_let_c03_02.jpg",
"internal://files/ev_let_c03_03.jpg",
"internal://files/ev_let_c04_01.jpg",
"internal://files/ev_let_c04_02.jpg",
"internal://files/ev_let_c04_04.jpg",
"internal://files/ev_let_c04_05.jpg",
"internal://files/ev_let_c04_06.jpg",
"internal://files/ev_let_c04_07.jpg",
"internal://files/ev_let_c04_08.jpg",
"internal://files/ev_let_c04_11.jpg",
"internal://files/ev_let_c05_01.jpg",
"internal://files/ev_let_c05_02.jpg",
"internal://files/ev_let_c06_01.jpg",
"internal://files/ev_let_c06_02.jpg",
"internal://files/ev_let_c06_03.jpg",
"internal://files/ev_let_c06_04.jpg",
"internal://files/ev_let_c07_01.jpg",
"internal://files/ev_let_c07_02.jpg",
"internal://files/ev_let_c08_01.jpg",
"internal://files/ev_let_c08_02.jpg",
"internal://files/ev_let_c08_03.jpg",
"internal://files/ev_let_c08_04.jpg",
"internal://files/ev_let_c08_05.jpg",
"internal://files/ev_let_c08_06.jpg",
"internal://files/ev_let_c08_07.jpg",
"internal://files/ev_let_c09_01.jpg",
"internal://files/ev_let_c09_02.jpg",
"internal://files/ev_let_c09_03.jpg",
"internal://files/ev_let_c10_01.jpg",
"internal://files/ev_let_c10_02.jpg",
"internal://files/ev_let_c10_03.jpg",
"internal://files/ev_let_c10_04.jpg",
"internal://files/ev_let_c10_05.jpg",
"internal://files/ev_let_c10_06.jpg",
"internal://files/ev_let_c10_07.jpg",
"internal://files/ev_let_c10_09.jpg",
"internal://files/ev_let_c11_01.jpg",
"internal://files/ev_let_c11_02.jpg",
"internal://files/ev_let_c11_03.jpg",
"internal://files/ev_let_c11_04.jpg",
"internal://files/ev_let_c11_05.jpg",
"internal://files/ev_let_c11_06.jpg",
"internal://files/ev_let_c11_07.jpg",
"internal://files/ev_let_c12_01.jpg",
"internal://files/ev_let_c12_02.jpg",
"internal://files/ev_let_c12_03.jpg",
"internal://files/ev_say_c01_01.jpg",
"internal://files/ev_say_c01_02.jpg",
"internal://files/ev_say_c01_03.jpg",
"internal://files/ev_say_c01_04.jpg",
"internal://files/ev_say_c01_06.jpg",
"internal://files/ev_say_c01_07.jpg",
"internal://files/ev_say_c02_02.jpg",
"internal://files/ev_say_c02_04.jpg",
"internal://files/ev_say_c02_05.jpg",
"internal://files/ev_say_c03_01.jpg",
"internal://files/ev_say_c03_02.jpg",
"internal://files/ev_say_c03_03.jpg",
"internal://files/ev_say_c03_04.jpg",
"internal://files/ev_say_c04_01.jpg",
"internal://files/ev_say_c04_02.jpg",
"internal://files/ev_say_c04_03.jpg",
"internal://files/ev_say_c04_04.jpg",
"internal://files/ev_say_c04_05.jpg",
"internal://files/ev_say_c04_06.jpg",
"internal://files/ev_say_c05_01.jpg",
"internal://files/ev_say_c05_03.jpg",
"internal://files/ev_say_c05_04.jpg",
"internal://files/ev_say_c05_05.jpg",
"internal://files/ev_say_c06_01.jpg",
"internal://files/ev_say_c06_02.jpg",
"internal://files/ev_say_c06_03.jpg",
"internal://files/ev_say_c06_04.jpg",
"internal://files/ev_say_c06_05.jpg",
"internal://files/ev_say_c06_06.jpg",
"internal://files/ev_say_c07_01.jpg",
"internal://files/ev_say_c07_02.jpg",
"internal://files/ev_say_c08_02.jpg",
"internal://files/ev_say_c08_03.jpg",
"internal://files/ev_say_c08_06.jpg",
"internal://files/ev_say_c08_07.jpg",
"internal://files/ev_say_c08_08.jpg",
"internal://files/ev_say_c08_09.jpg",
"internal://files/ev_say_c08_10.jpg",
"internal://files/ev_say_c08_13.jpg",
"internal://files/ev_say_c08_16.jpg",
"internal://files/ev_say_c08_17.jpg",
"internal://files/ev_say_c08_18.jpg",
"internal://files/ev_say_c08_21.jpg",
"internal://files/ev_say_c08_24.jpg",
"internal://files/ev_say_c08_25.jpg",
"internal://files/ev_say_c08_28.jpg",
"internal://files/ev_say_c08_29.jpg",
"internal://files/ev_say_c09_01.jpg",
"internal://files/ev_say_c09_02.jpg",
"internal://files/ev_say_c09_03.jpg",
"internal://files/ev_say_c09_04.jpg",
"internal://files/ev_say_c09_05.jpg",
"internal://files/ev_say_c09_07.jpg",
"internal://files/ev_say_c09_08.jpg",
"internal://files/ev_say_c10_03.jpg",
"internal://files/ev_say_c10_04.jpg",
"internal://files/ev_say_c10_05.jpg",
"internal://files/ev_say_c11_01.jpg",
"internal://files/ev_say_c11_02.jpg",
"internal://files/ev_say_c11_03.jpg",
"internal://files/ev_say_c11_04.jpg",
"internal://files/ev_shi_c01_01.jpg",
"internal://files/ev_shi_c01_02.jpg",
"internal://files/ev_shi_c01_03.jpg",
"internal://files/ev_shi_c02_01.jpg",
"internal://files/ev_shi_c02_02.jpg",
"internal://files/ev_shi_c02_03.jpg",
"internal://files/ev_shi_c02_04.jpg",
"internal://files/ev_shi_c02_11.jpg",
"internal://files/ev_shi_c02_12.jpg",
"internal://files/ev_shi_c02_13.jpg",
"internal://files/ev_shi_c02_14.jpg",
"internal://files/ev_shi_c02_21.jpg",
"internal://files/ev_shi_c02_31.jpg",
"internal://files/ev_shi_c02_34.jpg",
"internal://files/ev_shi_c03_01.jpg",
"internal://files/ev_shi_c03_02.jpg",
"internal://files/ev_shi_c03_03.jpg",
"internal://files/ev_shi_c03_04.jpg",
"internal://files/ev_shi_c04_01.jpg",
"internal://files/ev_shi_c04_02.jpg",
"internal://files/ev_shi_c04_03.jpg",
"internal://files/ev_shi_c04_04.jpg",
"internal://files/ev_shi_c04_05.jpg",
"internal://files/ev_shi_c05_01.jpg",
"internal://files/ev_shi_c05_02.jpg",
"internal://files/ev_shi_c05_03.jpg",
"internal://files/ev_shi_c05_04.jpg",
"internal://files/ev_shi_c05_05.jpg",
"internal://files/ev_shi_c05_06.jpg",
"internal://files/ev_shi_c06_01.jpg",
"internal://files/ev_shi_c06_02.jpg",
"internal://files/ev_shi_c06_03.jpg",
"internal://files/ev_shi_c06_04.jpg",
"internal://files/ev_shi_c06_05.jpg",
"internal://files/ev_shi_c06_06.jpg",
"internal://files/ev_shi_c07_01.jpg",
"internal://files/ev_shi_c07_02.jpg",
"internal://files/ev_shi_c07_03.jpg",
"internal://files/ev_shi_c07_04.jpg",
"internal://files/ev_shi_c07_05.jpg",
"internal://files/ev_shi_c08_01.jpg",
"internal://files/ev_shi_c08_02.jpg",
"internal://files/ev_shi_c08_03.jpg",
"internal://files/ev_shi_c08_04.jpg",
"internal://files/ev_shi_c08_19.jpg",
"internal://files/ev_shi_c08_22.jpg",
"internal://files/ev_shi_c08_26.jpg",
"internal://files/ev_shi_c09_01.jpg",
"internal://files/ev_shi_c09_02.jpg",
"internal://files/ev_shi_c10_01.jpg",
"internal://files/ev_shi_c10_02.jpg",
"internal://files/ev_shi_c10_03.jpg",
"internal://files/ev_shi_c10_04.jpg",
"internal://files/ev_shi_c10_05.jpg",
"internal://files/ev_shi_c11_01.jpg",
"internal://files/ev_shi_c11_02.jpg",
"internal://files/ev_shi_c11_03.jpg",
"internal://files/ev_tou_c01_01.jpg",
"internal://files/ev_tou_c01_02.jpg",
"internal://files/ev_tou_c01_03.jpg",
"internal://files/ev_tou_c01_04.jpg",
"internal://files/ev_tou_c01_05.jpg",
"internal://files/ev_tou_c01_06.jpg",
"internal://files/ev_tou_c01_07.jpg",
"internal://files/ev_tou_c02_01.jpg",
"internal://files/ev_tou_c02_02.jpg",
"internal://files/ev_tou_c02_03.jpg",
"internal://files/ev_tou_c02_04.jpg",
"internal://files/ev_tou_c03_01.jpg",
"internal://files/ev_tou_c03_03.jpg",
"internal://files/ev_tou_c03_04.jpg",
"internal://files/ev_tou_c04_01.jpg",
"internal://files/ev_tou_c04_02.jpg",
"internal://files/ev_tou_c04_03.jpg",
"internal://files/ev_tou_c04_04.jpg",
"internal://files/ev_tou_c04_05.jpg",
"internal://files/ev_tou_c04_06.jpg",
"internal://files/ev_tou_c05_01.jpg",
"internal://files/ev_tou_c05_02.jpg",
"internal://files/ev_tou_c05_03.jpg",
"internal://files/ev_tou_c05_04.jpg",
"internal://files/ev_tou_c06_01.jpg",
"internal://files/ev_tou_c06_02.jpg",
"internal://files/ev_tou_c06_03.jpg",
"internal://files/ev_tou_c06_04.jpg",
"internal://files/ev_tou_c06_05.jpg",
"internal://files/ev_tou_c06_06.jpg",
"internal://files/ev_tou_c07_01.jpg",
"internal://files/ev_tou_c07_05.jpg",
"internal://files/ev_tou_c07_09.jpg",
"internal://files/ev_tou_c07_10.jpg",
"internal://files/ev_tou_c07_11.jpg",
"internal://files/ev_tou_c07_12.jpg",
"internal://files/ev_tou_c07_13.jpg",
"internal://files/ev_tou_c07_14.jpg",
"internal://files/ev_tou_c07_16.jpg",
"internal://files/ev_tou_c08_01.jpg",
"internal://files/ev_tou_c08_02.jpg",
"internal://files/ev_tou_c08_03.jpg",
"internal://files/ev_tou_c08_04.jpg",
"internal://files/ev_tou_c08_05.jpg",
"internal://files/ev_tou_c09_01.jpg",
"internal://files/ev_tou_c09_02.jpg",
"internal://files/ev_tou_c09_03.jpg",
"internal://files/ev_tou_c09_04.jpg",
"internal://files/ev_tou_c10_01.jpg",
"internal://files/ev_tou_c10_02.jpg",
"internal://files/ev_tou_c10_03.jpg",
"internal://files/ev_tou_c19_01.jpg",
"internal://files/ev_tou_c19_02.jpg",
"internal://files/ev_tou_c19_03.jpg",
"internal://files/giftcard.jpg",
"internal://files/haishin01.jpg",
"internal://files/haishin02.jpg",
"internal://files/haishin03.jpg",
"internal://files/information_graph.jpg",
"internal://files/kaisou1.jpg",
"internal://files/kan_sifuku.jpg",
"internal://files/kan_yukata.jpg",
"internal://files/kanon_zentai.jpg",
"internal://files/knockout.jpg",
"internal://files/kouisitu.jpg",
"internal://files/kyo_05_01.jpg",
"internal://files/kyo_05_02.jpg",
"internal://files/kyo_05_03.jpg",
"internal://files/kyo_19_01.jpg",
"internal://files/kyo_19_02.jpg",
"internal://files/kyo_19_03.jpg",
"internal://files/kyo_19_04.jpg",
"internal://files/kyo_19_05.jpg",
"internal://files/kyo_19_06.jpg",
"internal://files/kyo_19_07.jpg",
"internal://files/kyo_19_08.jpg",
"internal://files/lensflare01.jpg",
"internal://files/lensflare02.jpg",
"internal://files/let_heyagi.jpg",
"internal://files/let_letter01.jpg",
"internal://files/let_mizugi.jpg",
"internal://files/let_tourou.jpg",
"internal://files/letwaku.jpg",
"internal://files/lightleak01.jpg",
"internal://files/lightleak02.jpg",
"internal://files/lightleak04.jpg",
"internal://files/lightleak05.jpg",
"internal://files/lightleak06.jpg",
"internal://files/madoromi.jpg",
"internal://files/mat_common_001.jpg",
"internal://files/mat_kan_05-01_001.jpg",
"internal://files/mat_kan_05-01_002.jpg",
"internal://files/mat_kyo_15_001.jpg",
"internal://files/mat_shi_04-01_001.jpg",
"internal://files/mat_shi_04-01_002.jpg",
"internal://files/mat_shi_04-02_001.jpg",
"internal://files/mat_shi_06-03_001.jpg",
"internal://files/mat_shi_r13_001.jpg",
"internal://files/mat_shi_r15_001.jpg",
"internal://files/mat_shi_r16_001.jpg",
"internal://files/mat_shi_r16_002.jpg",
"internal://files/mat_shi_r16_003.jpg",
"internal://files/mat_shi_r16_004.jpg",
"internal://files/mat_shi_r20_001.jpg",
"internal://files/mat_sion_001.jpg",
"internal://files/mat_sion_002.jpg",
"internal://files/mat_tour21_001.jpg",
"internal://files/mat_yukata_001.jpg",
"internal://files/mat_yukata_002.jpg",
"internal://files/mat_yukata_003.jpg",
"internal://files/mat_yukata_004.jpg",
"internal://files/mousou.jpg",
"internal://files/otohime.jpg",
"internal://files/rainbow.jpg",
"internal://files/red_01.jpg",
"internal://files/red_02.jpg",
"internal://files/red_03.jpg",
"internal://files/red_04.jpg",
"internal://files/say_mizugi.jpg",
"internal://files/say_sifuku.jpg",
"internal://files/say_yukata.jpg",
"internal://files/sd_kan_s01_01.jpg",
"internal://files/sd_kan_s01_02.jpg",
"internal://files/sd_kan_s01_03.jpg",
"internal://files/sd_kan_s01_04.jpg",
"internal://files/sd_kan_s02_01.jpg",
"internal://files/sd_kan_s02_02.jpg",
"internal://files/sd_kan_s02_03.jpg",
"internal://files/sd_kan_s02_04.jpg",
"internal://files/sd_kan_s02_05.jpg",
"internal://files/sd_kan_s03_01.jpg",
"internal://files/sd_kan_s03_02.jpg",
"internal://files/sd_kan_s03_03.jpg",
"internal://files/sd_kan_s04_01.jpg",
"internal://files/sd_kan_s04_02.jpg",
"internal://files/sd_kan_s04_03.jpg",
"internal://files/sd_let_s01_01.jpg",
"internal://files/sd_let_s01_02.jpg",
"internal://files/sd_let_s02_01.jpg",
"internal://files/sd_let_s03_01.jpg",
"internal://files/sd_let_s03_02.jpg",
"internal://files/sd_let_s03_03.jpg",
"internal://files/sd_let_s03_04.jpg",
"internal://files/sd_let_s03_05.jpg",
"internal://files/sd_let_s03_06.jpg",
"internal://files/sd_let_s03_07.jpg",
"internal://files/sd_let_s04_01.jpg",
"internal://files/sd_let_s04_02.jpg",
"internal://files/sd_let_s04_03.jpg",
"internal://files/sd_let_s04_04.jpg",
"internal://files/sd_say_s01_01.jpg",
"internal://files/sd_say_s01_02.jpg",
"internal://files/sd_say_s01_03.jpg",
"internal://files/sd_say_s02_01.jpg",
"internal://files/sd_say_s02_02.jpg",
"internal://files/sd_say_s02_03.jpg",
"internal://files/sd_say_s03_01.jpg",
"internal://files/sd_say_s03_02.jpg",
"internal://files/sd_say_s04_01.jpg",
"internal://files/sd_say_s04_02.jpg",
"internal://files/sd_say_s04_03.jpg",
"internal://files/sd_say_s04_04.jpg",
"internal://files/sd_say_s04_05.jpg",
"internal://files/sd_shi_s01_01.jpg",
"internal://files/sd_shi_s02_01.jpg",
"internal://files/sd_shi_s03_01.jpg",
"internal://files/sd_shi_s03_02.jpg",
"internal://files/sd_shi_s04_01.jpg",
"internal://files/sd_shi_s04_02.jpg",
"internal://files/sd_tou_s01_01.jpg",
"internal://files/sd_tou_s01_02.jpg",
"internal://files/sd_tou_s01_07.jpg",
"internal://files/sd_tou_s01_08.jpg",
"internal://files/sd_tou_s02_01.jpg",
"internal://files/sd_tou_s03_01.jpg",
"internal://files/sd_tou_s03_02.jpg",
"internal://files/sd_tou_s03_03.jpg",
"internal://files/sd_tou_s03_04.jpg",
"internal://files/sd_tou_s03_05.jpg",
"internal://files/sd_tou_s03_06.jpg",
"internal://files/sd_tou_s04_01.jpg",
"internal://files/sd_tou_s04_02.jpg",
"internal://files/shi04_02_01.jpg",
"internal://files/shi04_02_02.jpg",
"internal://files/shi04_02_03.jpg",
"internal://files/shi04_02_04.jpg",
"internal://files/sio_sifuku.jpg",
"internal://files/sio_yukata.jpg",
"internal://files/syousetsu.jpg",
"internal://files/tell_3.jpg",
"internal://files/tell_bachan.jpg",
"internal://files/tell_haha.jpg",
"internal://files/tell_kanon.jpg",
"internal://files/tell_let.jpg",
"internal://files/tell_mane.jpg",
"internal://files/tell_sayu.jpg",
"internal://files/tell_sayumi.jpg",
"internal://files/tell_sion.jpg",
"internal://files/tell_touka.jpg",
"internal://files/tou_mizugi.jpg",
"internal://files/tou_sifuku.jpg",
"internal://files/tou_yukata.jpg",
"internal://files/yanagi.jpg",
"internal://files/zev_com_c02_04.jpg",
"internal://files/zev_kan_c03_02.jpg",
"internal://files/zev_kan_c03_04.jpg",
"internal://files/zev_kan_c03_05.jpg",
"internal://files/zev_kan_c04_01.jpg",
"internal://files/zev_kan_c04_04.jpg",
"internal://files/zev_kan_c04_05.jpg",
"internal://files/zev_kan_c05_01.jpg",
"internal://files/zev_kan_c05_03.jpg",
"internal://files/zev_kan_c05_04.jpg",
"internal://files/zev_kan_c05_05.jpg",
"internal://files/zev_kan_c05_07.jpg",
"internal://files/zev_kan_c06_01.jpg",
"internal://files/zev_kan_c06_02.jpg",
"internal://files/zev_kan_c06_03.jpg",
"internal://files/zev_kan_c06_04.jpg",
"internal://files/zev_kan_c06_05.jpg",
"internal://files/zev_kan_c06_06.jpg",
"internal://files/zev_kan_c07_02.jpg",
"internal://files/zev_kan_c07_04.jpg",
"internal://files/zev_kan_c07_05.jpg",
"internal://files/zev_kan_c07_06.jpg",
"internal://files/zev_kan_c07_07.jpg",
"internal://files/zev_kan_c08_01.jpg",
"internal://files/zev_kan_c08_02.jpg",
"internal://files/zev_kan_c08_04.jpg",
"internal://files/zev_kan_c09_19.jpg",
"internal://files/zev_kan_c10_01.jpg",
"internal://files/zev_kan_c10_02.jpg",
"internal://files/zev_kan_c10_03.jpg",
"internal://files/zev_kan_c10_05.jpg",
"internal://files/zev_kan_c10_08.jpg",
"internal://files/zev_let_c01_01.jpg",
"internal://files/zev_let_c01_02.jpg",
"internal://files/zev_let_c01_03.jpg",
"internal://files/zev_let_c02_01.jpg",
"internal://files/zev_let_c02_03.jpg",
"internal://files/zev_let_c02_04.jpg",
"internal://files/zev_let_c02_05.jpg",
"internal://files/zev_let_c03_01.jpg",
"internal://files/zev_let_c03_02.jpg",
"internal://files/zev_let_c03_03.jpg",
"internal://files/zev_let_c04_01.jpg",
"internal://files/zev_let_c04_02.jpg",
"internal://files/zev_let_c04_05.jpg",
"internal://files/zev_let_c05_01.jpg",
"internal://files/zev_let_c05_03.jpg",
"internal://files/zev_let_c05_04.jpg",
"internal://files/zev_let_c05_05.jpg",
"internal://files/zev_let_c05_06_1.jpg",
"internal://files/zev_let_c05_06_2.jpg",
"internal://files/zev_let_c06_04.jpg",
"internal://files/zev_let_c08_01.jpg",
"internal://files/zev_let_c08_03.jpg",
"internal://files/zev_let_c08_05.jpg",
"internal://files/zev_let_c09_01.jpg",
"internal://files/zev_let_c09_02.jpg",
"internal://files/zev_let_c09_03.jpg",
"internal://files/zev_let_c10_01.jpg",
"internal://files/zev_let_c10_08.jpg",
"internal://files/zev_let_c11_01.jpg",
"internal://files/zev_let_c11_03.jpg",
"internal://files/zev_let_c11_07.jpg",
"internal://files/zev_let_c12_01.jpg",
"internal://files/zev_let_c12_03.jpg",
"internal://files/zev_let_c12_04.jpg",
"internal://files/zev_say_c01_01.jpg",
"internal://files/zev_say_c02_02.jpg",
"internal://files/zev_say_c02_03.jpg",
"internal://files/zev_say_c03_01.jpg",
"internal://files/zev_say_c04_05.jpg",
"internal://files/zev_say_c04_06.jpg",
"internal://files/zev_say_c05_01.jpg",
"internal://files/zev_say_c05_02.jpg",
"internal://files/zev_say_c06_01.jpg",
"internal://files/zev_say_c06_03.jpg",
"internal://files/zev_say_c06_06.jpg",
"internal://files/zev_say_c07_01.jpg",
"internal://files/zev_say_c08_02.jpg",
"internal://files/zev_say_c08_03.jpg",
"internal://files/zev_say_c08_04.jpg",
"internal://files/zev_say_c08_05.jpg",
"internal://files/zev_say_c08_06.jpg",
"internal://files/zev_say_c08_07.jpg",
"internal://files/zev_say_c08_08.jpg",
"internal://files/zev_say_c08_09.jpg",
"internal://files/zev_say_c08_10.jpg",
"internal://files/zev_say_c08_11.jpg",
"internal://files/zev_say_c08_13.jpg",
"internal://files/zev_say_c08_14.jpg",
"internal://files/zev_say_c08_15.jpg",
"internal://files/zev_say_c08_16.jpg",
"internal://files/zev_say_c08_17.jpg",
"internal://files/zev_say_c08_18.jpg",
"internal://files/zev_say_c08_20.jpg",
"internal://files/zev_say_c08_21.jpg",
"internal://files/zev_say_c08_27.jpg",
"internal://files/zev_say_c08_28.jpg",
"internal://files/zev_say_c08_30.jpg",
"internal://files/zev_say_c09_01.jpg",
"internal://files/zev_say_c10_01.jpg",
"internal://files/zev_say_c10_02.jpg",
"internal://files/zev_say_c11_01.jpg",
"internal://files/zev_say_c11_03.jpg",
"internal://files/zev_say_c11_04.jpg",
"internal://files/zev_shi_c01_01.jpg",
"internal://files/zev_shi_c01_03.jpg",
"internal://files/zev_shi_c02_01.jpg",
"internal://files/zev_shi_c02_26.jpg",
"internal://files/zev_shi_c02_35.jpg",
"internal://files/zev_shi_c03_02.jpg",
"internal://files/zev_shi_c04_01.jpg",
"internal://files/zev_shi_c04_06.jpg",
"internal://files/zev_shi_c05_01.jpg",
"internal://files/zev_shi_c05_02.jpg",
"internal://files/zev_shi_c05_04.jpg",
"internal://files/zev_shi_c06_01.jpg",
"internal://files/zev_shi_c06_05.jpg",
"internal://files/zev_shi_c06_07.jpg",
"internal://files/zev_shi_c07_01.jpg",
"internal://files/zev_shi_c07_02.jpg",
"internal://files/zev_shi_c07_04.jpg",
"internal://files/zev_shi_c07_05.jpg",
"internal://files/zev_shi_c08_01.jpg",
"internal://files/zev_shi_c08_02.jpg",
"internal://files/zev_shi_c08_03.jpg",
"internal://files/zev_shi_c08_04.jpg",
"internal://files/zev_shi_c08_05.jpg",
"internal://files/zev_shi_c08_06.jpg",
"internal://files/zev_shi_c08_07.jpg",
"internal://files/zev_shi_c08_08.jpg",
"internal://files/zev_shi_c08_09.jpg",
"internal://files/zev_shi_c08_10.jpg",
"internal://files/zev_shi_c08_11.jpg",
"internal://files/zev_shi_c08_12.jpg",
"internal://files/zev_shi_c08_15.jpg",
"internal://files/zev_shi_c08_16.jpg",
"internal://files/zev_shi_c08_17.jpg",
"internal://files/zev_shi_c08_20.jpg",
"internal://files/zev_shi_c08_21.jpg",
"internal://files/zev_shi_c08_22.jpg",
"internal://files/zev_shi_c08_23.jpg",
"internal://files/zev_shi_c08_25.jpg",
"internal://files/zev_shi_c08_28.jpg",
"internal://files/zev_shi_c09_01.jpg",
"internal://files/zev_shi_c09_02.jpg",
"internal://files/zev_shi_c09_03.jpg",
"internal://files/zev_shi_c09_04.jpg",
"internal://files/zev_shi_c10_05.jpg",
"internal://files/zev_shi_c10_06.jpg",
"internal://files/zev_shi_c10_07.jpg",
"internal://files/zev_shi_c11_01.jpg",
"internal://files/zev_shi_c11_02.jpg",
"internal://files/zev_shi_c11_05.jpg",
"internal://files/zev_tou_c01_01.jpg",
"internal://files/zev_tou_c01_02.jpg",
"internal://files/zev_tou_c01_04.jpg",
"internal://files/zev_tou_c02_01.jpg",
"internal://files/zev_tou_c02_02.jpg",
"internal://files/zev_tou_c02_03.jpg",
"internal://files/zev_tou_c02_04.jpg",
"internal://files/zev_tou_c03_01.jpg",
"internal://files/zev_tou_c03_02.jpg",
"internal://files/zev_tou_c03_05.jpg",
"internal://files/zev_tou_c04_02.jpg",
"internal://files/zev_tou_c04_06.jpg",
"internal://files/zev_tou_c06_01.jpg",
"internal://files/zev_tou_c06_06.jpg",
"internal://files/zev_tou_c06_07.jpg",
"internal://files/zev_tou_c07_01.jpg",
"internal://files/zev_tou_c07_02.jpg",
"internal://files/zev_tou_c07_03.jpg",
"internal://files/zev_tou_c07_04.jpg",
"internal://files/zev_tou_c07_05.jpg",
"internal://files/zev_tou_c07_06.jpg",
"internal://files/zev_tou_c07_07.jpg",
"internal://files/zev_tou_c07_10.jpg",
"internal://files/zev_tou_c07_11.jpg",
"internal://files/zev_tou_c07_12.jpg",
"internal://files/zev_tou_c07_13.jpg",
"internal://files/zev_tou_c07_14.jpg",
"internal://files/zev_tou_c08_01.jpg",
"internal://files/zev_tou_c08_03.jpg",
"internal://files/zev_tou_c08_05.jpg",
"internal://files/zev_tou_c09_01.jpg",
"internal://files/zev_tou_c09_03.jpg",
"internal://files/zev_tou_c09_04.jpg",
"internal://files/zev_tou_c09_05.jpg",
"internal://files/zev_tou_c10_02.jpg",
"internal://files/zev_tou_c10_03.jpg",
"internal://files/zev_tou_c10_04.jpg",
"internal://files/zev_tou_c10_05.jpg",
"internal://files/zev_tou_c10_06.jpg",
"internal://files/記者会見.jpg",
"internal://files/黒帯.jpg"
],
                            cgIndex: 0,
                            currentCG: '',
                            characterList: [
"/common/cimg/jsa_16.png",
"/common/cimg/jsa_6.png",
"/common/cimg/jsa_7.png",
"/common/cimg/jsb_16.png",
"/common/cimg/jsb_6.png",
"/common/cimg/jsb_7.png",
"/common/cimg/kan_15.png",
"/common/cimg/kan_36.png",
"/common/cimg/kan_45.png",
"/common/cimg/kan_6.png",
"/common/cimg/let_16.png",
"/common/cimg/let_17.png",
"/common/cimg/let_36.png",
"/common/cimg/let_39.png",
"/common/cimg/let_46.png",
"/common/cimg/let_47.png",
"/common/cimg/let_49.png",
"/common/cimg/let_6.png",
"/common/cimg/let_7.png",
"/common/cimg/let_9.png",
"/common/cimg/say_10.png",
"/common/cimg/say_13.png",
"/common/cimg/say_15.png",
"/common/cimg/say_16.png",
"/common/cimg/say_17.png",
"/common/cimg/say_26.png",
"/common/cimg/say_36.png",
"/common/cimg/say_39.png",
"/common/cimg/say_40.png",
"/common/cimg/say_45.png",
"/common/cimg/say_46.png",
"/common/cimg/say_47.png",
"/common/cimg/say_6.png",
"/common/cimg/say_7.png",
"/common/cimg/shi_15.png",
"/common/cimg/shi_16.png",
"/common/cimg/shi_17.png",
"/common/cimg/shi_18.png",
"/common/cimg/shi_20.png",
"/common/cimg/shi_21.png",
"/common/cimg/shi_22.png",
"/common/cimg/shi_36.png",
"/common/cimg/shi_37.png",
"/common/cimg/shi_46.png",
"/common/cimg/shi_47.png",
"/common/cimg/shi_48.png",
"/common/cimg/shi_50.png",
"/common/cimg/shi_51.png",
"/common/cimg/shi_52.png",
"/common/cimg/shi_55.png",
"/common/cimg/shi_6.png",
"/common/cimg/shi_7.png",
"/common/cimg/tou_15.png",
"/common/cimg/tou_16.png",
"/common/cimg/tou_17.png",
"/common/cimg/tou_36.png",
"/common/cimg/tou_37.png",
"/common/cimg/tou_45.png",
"/common/cimg/tou_46.png",
"/common/cimg/tou_47.png",
"/common/cimg/tou_6.png",
"/common/cimg/tuc_16.png",
"/common/cimg/tuc_6.png",
"/common/cimg/tuc_7.png",
"/common/cimg/yuk_20.png",
"/common/cimg/yuk_21.png",
"/common/cimg/yuk_6.png"
],
                            charIndex: 0,
                            currentChar: '',
                            backgroundList: [
                                "/common/bcgi/bg01aa.jpg",
                                "/common/bcgi/bg01ab.jpg",
                                "/common/bcgi/bg01ac.jpg",
                                "/common/bcgi/bg01ba.jpg",
                                "/common/bcgi/bg01bb.jpg",
                                "/common/bcgi/bg01bc.jpg",
                                "/common/bcgi/bg02aa.jpg",
                                "/common/bcgi/bg02ab.jpg",
                                "/common/bcgi/bg02ba.jpg",
                                "/common/bcgi/bg02bb.jpg",
                                "/common/bcgi/bg02bc.jpg",
                                "/common/bcgi/bg03aa.jpg",
                                "/common/bcgi/bg03ab.jpg",
                                "/common/bcgi/bg04aa.jpg",
                                "/common/bcgi/bg04ab.jpg",
                                "/common/bcgi/bg04ac.jpg",
                                "/common/bcgi/bg05aa.jpg",
                                "/common/bcgi/bg05ab.jpg",
                                "/common/bcgi/bg06aa.jpg",
                                "/common/bcgi/bg06ab.jpg",
                                "/common/bcgi/bg07aa.jpg",
                                "/common/bcgi/bg07ab.jpg",
                                "/common/bcgi/bg08aa.jpg",
                                "/common/bcgi/bg08ab.jpg",
                                "/common/bcgi/bg09aa.jpg",
                                "/common/bcgi/bg09ab.jpg",
                                "/common/bcgi/bg10aa.jpg",
                                "/common/bcgi/bg10ab.jpg",
                                "/common/bcgi/bg10ac.jpg",
                                "/common/bcgi/bg11aa.jpg",
                                "/common/bcgi/bg12aa.jpg",
                                "/common/bcgi/bg13aa.jpg",
                                "/common/bcgi/bg14aa.jpg",
                                "/common/bcgi/bg14ab.jpg",
                                "/common/bcgi/bg14ac.jpg",
                                "/common/bcgi/bg14ad.jpg",
                                "/common/bcgi/bg15aa.jpg",
                                "/common/bcgi/bg15ab.jpg",
                                "/common/bcgi/bg15ac.jpg",
                                "/common/bcgi/bg16aa.jpg",
                                "/common/bcgi/bg16ab.jpg",
                                "/common/bcgi/bg16ac.jpg",
                                "/common/bcgi/bg16ad.jpg",
                                "/common/bcgi/bg16ae.jpg",
                                "/common/bcgi/bg17aa.jpg",
                                "/common/bcgi/bg17ab.jpg",
                                "/common/bcgi/bg17ac.jpg",
                                "/common/bcgi/bg17ad.jpg",
                                "/common/bcgi/bg18aa.jpg",
                                "/common/bcgi/bg18ba.jpg",
                                "/common/bcgi/bg18bd.jpg",
                                "/common/bcgi/bg18ca.jpg",
                                "/common/bcgi/bg18cd.jpg",
                                "/common/bcgi/bg19aa.jpg",
                                "/common/bcgi/bg19ab.jpg",
                                "/common/bcgi/bg19ac.jpg",
                                "/common/bcgi/bg19ad.jpg",
                                "/common/bcgi/bg20aa.jpg",
                                "/common/bcgi/bg20ab.jpg",
                                "/common/bcgi/bg20ac.jpg",
                                "/common/bcgi/bg20ad.jpg",
                                "/common/bcgi/bg21aa.jpg",
                                "/common/bcgi/bg21ac.jpg",
                                "/common/bcgi/bg21ad.jpg",
                                "/common/bcgi/bg22aa.jpg",
                                "/common/bcgi/bg22ac.jpg",
                                "/common/bcgi/bg23aa.jpg",
                                "/common/bcgi/bg23ab.jpg",
                                "/common/bcgi/bg24aa.jpg",
                                "/common/bcgi/bg24ab.jpg",
                                "/common/bcgi/bg26aa.jpg",
                                "/common/bcgi/bg26ab.jpg",
                                "/common/bcgi/bg26ac.jpg",
                                "/common/bcgi/bg26af.jpg",
                                "/common/bcgi/bg27aa.jpg",
                                "/common/bcgi/bg30aa.jpg",
                                "/common/bcgi/bg30ab.jpg",
                                "/common/bcgi/bg31aa.jpg",
                                "/common/bcgi/bg31ab.jpg",
                                "/common/bcgi/bg32aa.jpg",
                                "/common/bcgi/bg32ab.jpg",
                                "/common/bcgi/bg33aa.jpg",
                                "/common/bcgi/bg34aa.jpg",
                                "/common/bcgi/bg35aa.jpg",
                                "/common/bcgi/bg35ab.jpg",
                                "/common/bcgi/bg36aa.jpg",
                                "/common/bcgi/bg37aa.jpg",
                                "/common/bcgi/bg37ac.jpg",
                                "/common/bcgi/bg37ad.jpg",
                                "/common/bcgi/bg37bc.jpg",
                                "/common/bcgi/bg38ac.jpg",
                                "/common/bcgi/bg38ad.jpg",
                                "/common/bcgi/bg40aa.jpg",
                                "/common/bcgi/bg81aa.jpg",
                                "/common/bcgi/bg82aa.jpg",
                                "/common/bcgi/bg82ac.jpg",
                                "/common/bcgi/bg99aa.jpg",
                                "/common/bcgi/bg99ac.jpg",
                                "/common/bcgi/bg99ba.jpg",
                                "/common/bcgi/bg99bb.jpg",
                                "/common/bcgi/bg99bc.jpg",
                                "/common/bcgi/bg99be.jpg",
                                "/common/bcgi/bg99bf.jpg",
                                "/common/bcgi/black.jpg",
                                "/common/bcgi/white.jpg",
                                "/common/bcgi/zbg01ab.jpg",
                                "/common/bcgi/zbg01ac.jpg",
                                "/common/bcgi/zbg01ba.jpg",
                                "/common/bcgi/zbg01bb.jpg",
                                "/common/bcgi/zbg02aa.jpg",
                                "/common/bcgi/zbg02ab.jpg",
                                "/common/bcgi/zbg02ac.jpg",
                                "/common/bcgi/zbg02ba.jpg",
                                "/common/bcgi/zbg02bb.jpg",
                                "/common/bcgi/zbg02bc.jpg",
                                "/common/bcgi/zbg03aa.jpg",
                                "/common/bcgi/zbg03ab.jpg",
                                "/common/bcgi/zbg04ab.jpg",
                                "/common/bcgi/zbg04ba.jpg",
                                "/common/bcgi/zbg05aa.jpg",
                                "/common/bcgi/zbg05ab.jpg",
                                "/common/bcgi/zbg06aa.jpg",
                                "/common/bcgi/zbg06ab.jpg",
                                "/common/bcgi/zbg07aa.jpg",
                                "/common/bcgi/zbg07ab.jpg",
                                "/common/bcgi/zbg08aa.jpg",
                                "/common/bcgi/zbg08ab.jpg",
                                "/common/bcgi/zbg09aa.jpg",
                                "/common/bcgi/zbg09ab.jpg",
                                "/common/bcgi/zbg10aa.jpg",
                                "/common/bcgi/zbg10ab.jpg",
                                "/common/bcgi/zbg10ac.jpg",
                                "/common/bcgi/zbg11aa.jpg",
                                "/common/bcgi/zbg12aa.jpg",
                                "/common/bcgi/zbg13aa.jpg",
                                "/common/bcgi/zbg14aa.jpg",
                                "/common/bcgi/zbg14ab.jpg",
                                "/common/bcgi/zbg14ac.jpg",
                                "/common/bcgi/zbg14ad.jpg",
                                "/common/bcgi/zbg15aa.jpg",
                                "/common/bcgi/zbg15ab.jpg",
                                "/common/bcgi/zbg15ac.jpg",
                                "/common/bcgi/zbg16aa.jpg",
                                "/common/bcgi/zbg16ab.jpg",
                                "/common/bcgi/zbg16ac.jpg",
                                "/common/bcgi/zbg16ad.jpg",
                                "/common/bcgi/zbg17aa.jpg",
                                "/common/bcgi/zbg17ab.jpg",
                                "/common/bcgi/zbg17ac.jpg",
                                "/common/bcgi/zbg17ad.jpg",
                                "/common/bcgi/zbg18bd.jpg",
                                "/common/bcgi/zbg18ca.jpg",
                                "/common/bcgi/zbg19aa.jpg",
                                "/common/bcgi/zbg19ab.jpg",
                                "/common/bcgi/zbg19ac.jpg",
                                "/common/bcgi/zbg19ad.jpg",
                                "/common/bcgi/zbg20aa.jpg",
                                "/common/bcgi/zbg20ac.jpg",
                                "/common/bcgi/zbg20ad.jpg",
                                "/common/bcgi/zbg21aa.jpg",
                                "/common/bcgi/zbg21ac.jpg",
                                "/common/bcgi/zbg21ad.jpg",
                                "/common/bcgi/zbg24aa.jpg",
                                "/common/bcgi/zbg24ab.jpg",
                                "/common/bcgi/zbg25ac.jpg",
                                "/common/bcgi/zbg26aa.jpg",
                                "/common/bcgi/zbg26ab.jpg",
                                "/common/bcgi/zbg26ac.jpg",
                                "/common/bcgi/zbg26af.jpg",
                                "/common/bcgi/zbg27aa.jpg",
                                "/common/bcgi/zbg30aa.jpg",
                                "/common/bcgi/zbg30ab.jpg",
                                "/common/bcgi/zbg32aa.jpg",
                                "/common/bcgi/zbg32ab.jpg",
                                "/common/bcgi/zbg34aa.jpg",
                                "/common/bcgi/zbg35aa.jpg",
                                "/common/bcgi/zbg35ab.jpg",
                                "/common/bcgi/zbg36aa.jpg",
                                "/common/bcgi/zbg37ac.jpg",
                                "/common/bcgi/zbg37bc.jpg",
                                "/common/bcgi/zbg38ac.jpg",
                                "/common/bcgi/zbg40aa.jpg",
                                "/common/bcgi/zbg99ba.jpg",
                                "/common/bcgi/zbg99bb.jpg",
                                "/common/bcgi/zbg99bf.jpg"
                            ],
                            bgIndex: 0,
                            currentBg: '/common/bcgi/bg_placeholder.jpg',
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
                                this.__applyCgAt(0);
                                console.log('设置默认CG:', this.cgList[0]);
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
                            if (this.cgList.length > 0 && this.cgIndex < this.cgList.length) this.__applyCgAt(this.cgIndex);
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
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
                            if (0 === this.cgList.length) return void console.log('CG列表为空，无法切换');
                            this.cgIndex = (this.cgIndex - 1 + this.cgList.length) % this.cgList.length;
                            this.__applyCgAt(this.cgIndex);
                            console.log('切换到CG:', this.cgIndex + 1, '/', this.cgList.length, '路径:', this.currentCG);
                        },
                        entercg () {
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
                            if (0 === this.cgList.length) return void console.log('CG列表为空，无法切换');
                            this.cgIndex = (this.cgIndex + 1) % this.cgList.length;
                            this.__applyCgAt(this.cgIndex);
                            console.log('切换到CG:', this.cgIndex + 1, '/', this.cgList.length, '路径:', this.currentCG);
                        },
                        lastlh () {
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
                            if (0 === this.characterList.length) return void console.log('角色列表为空，无法切换');
                            this.charIndex = (this.charIndex - 1 + this.characterList.length) % this.characterList.length;
                            this.currentChar = this.characterList[this.charIndex];
                            console.log('切换到立绘:', this.charIndex + 1, '/', this.characterList.length, '路径:', this.currentChar);
                        },
                        enterlh () {
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
                            if (0 === this.characterList.length) return void console.log('角色列表为空，无法切换');
                            this.charIndex = (this.charIndex + 1) % this.characterList.length;
                            this.currentChar = this.characterList[this.charIndex];
                            console.log('切换到立绘:', this.charIndex + 1, '/', this.characterList.length, '路径:', this.currentChar);
                        },
                        lastcgb () {
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
                            if (0 === this.backgroundList.length) return void console.log('背景列表为空，无法切换');
                            this.bgIndex = (this.bgIndex - 1 + this.backgroundList.length) % this.backgroundList.length;
                            this.currentBg = this.backgroundList[this.bgIndex];
                            console.log('切换到背景:', this.bgIndex + 1, '/', this.backgroundList.length, '路径:', this.currentBg);
                        },
                        entercgb () {
                            if (this.__navAt && Date.now() - this.__navAt < 280) return; this.__navAt = Date.now();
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
                        },
                        __fileModule () {
                            try {
                                var m = $app_require$1("@app-module/system.file");
                                return m && m.default ? m.default : m;
                            } catch (e) {
                                return null;
                            }
                        },
                        __cgExists (name) {
                            // v1.0.21: 与阅读页同口径的真实文件存在性检查, 不写死清单;
                            // 文件模块不可用/超时放行, 由图片 error 兜底换占位图。
                            if (!name) return Promise.resolve(false);
                            if (!this.__cgExistCache) this.__cgExistCache = {};
                            var cache = this.__cgExistCache;
                            if (Object.prototype.hasOwnProperty.call(cache, name)) return Promise.resolve(cache[name]);
                            return new Promise((resolve)=>{
                                var done = false;
                                var finish = (v)=>{
                                    if (done) return;
                                    done = true;
                                    cache[name] = v;
                                    resolve(v);
                                };
                                try {
                                    var fm = this.__fileModule();
                                    if (!fm) return void finish(true);
                                    var uri = 'internal://files/' + name;
                                    if ('function' == typeof fm.access) fm.access({
                                        uri: uri,
                                        success: ()=>finish(true),
                                        fail: ()=>finish(false)
                                    });
                                    else if ('function' == typeof fm.get) fm.get({
                                        uri: uri,
                                        success: ()=>finish(true),
                                        fail: ()=>finish(false)
                                    });
                                    else if ('function' == typeof fm.list) fm.list({
                                        uri: 'internal://files',
                                        success: (r)=>{
                                            var l = r && r.fileList || [];
                                            var found = false;
                                            for(var i = 0; i < l.length; i++){
                                                var u = l[i] && (l[i].uri || l[i].name) || '';
                                                if (('' + u).split('/').pop() === name) {
                                                    found = true;
                                                    break;
                                                }
                                            }
                                            finish(found);
                                        },
                                        fail: ()=>finish(true)
                                    });
                                    else finish(true);
                                } catch (e) {
                                    finish(true);
                                }
                                setTimeout(()=>finish(true), 1500);
                            });
                        },
                        __applyCgAt (idx) {
                            // 未导入的 CG 显示包内占位图, 不再黑块; 已导入的显示真实图
                            if (!this.cgList.length || idx < 0 || idx >= this.cgList.length) return;
                            var url = this.cgList[idx];
                            this.currentCG = url;
                            if (url && 0 === url.indexOf('internal://files/')) {
                                var nm = url.split('/').pop();
                                if (this.__cgExistCache && false === this.__cgExistCache[nm]) {
                                    this.currentCG = '/common/cg_placeholder.jpg';
                                    return;
                                }
                                var self = this;
                                this.__cgExists(nm).then((ok)=>{
                                    if (!ok && self.cgIndex === idx && self.currentCG === url) self.currentCG = '/common/cg_placeholder.jpg';
                                });
                            }
                        },
                        onCgImageError () {
                            if (this.currentCG && 0 === this.currentCG.indexOf('internal://')) this.currentCG = '/common/cg_placeholder.jpg';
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
                            ]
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
                                                },
                                                error: function(evt) {
                                                    return _vm_.onCgImageError(evt);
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
