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
                            backgroundColor: "#bbbbbb",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center"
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
                            backgroundColor: "#ffffff00",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px"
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
                            width: "336px",
                            height: "480px",
                            top: 0,
                            left: 0,
                            zIndex: -1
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
                            fontSize: "24px",
                            color: "#000000",
                            backgroundColor: "rgba(255, 255, 255, 0.73)",
                            width: "250px",
                            borderRadius: "15px",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px",
                            borderTopColor: "#e0e0e0",
                            borderRightColor: "#e0e0e0",
                            borderBottomColor: "#e0e0e0",
                            borderLeftColor: "#e0e0e0",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "mid1"
                            ]
                        ],
                        {
                            fontSize: "35px",
                            color: "#ffffff",
                            fontWeight: 800
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "mid2"
                            ]
                        ],
                        {
                            fontSize: "35px",
                            color: "rgba(255, 255, 255, 0.73)",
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
                        {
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
                        {
                            position: "absolute",
                            top: 0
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
                            position: "absolute",
                            top: "0px",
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
                                "scroll"
                            ]
                        ],
                        {
                            backgroundColor: "#ffffff00",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            flex: 1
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
                            color: "#ebebeb",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "title1"
                            ]
                        ],
                        {
                            bottom: "5px",
                            position: "absolute",
                            fontSize: "22px",
                            color: "#757575",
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
                                "last-btn"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "15px",
                            bottom: "15px"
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
                            bottom: "15px"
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
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "content1"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            alignItems: "center",
                            width: "100%",
                            backgroundColor: "rgba(0, 0, 0, 0.32)",
                            borderRadius: "15px",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px",
                            borderTopColor: "#e0e0e0",
                            borderRightColor: "#e0e0e0",
                            borderBottomColor: "#e0e0e0",
                            borderLeftColor: "#e0e0e0",
                            borderStyle: "solid",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            marginTop: "75px",
                            marginBottom: "15px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hold-exit-overlay"
                            ]
                        ],
                        {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0, 0, 0, 0.55)",
                            justifyContent: "center",
                            alignItems: "center",
                            zIndex: 200
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hold-exit-text"
                            ]
                        ],
                        {
                            fontSize: "30px",
                            fontWeight: "bold",
                            color: "#ffffff",
                            textAlign: "center",
                            paddingTop: "20px",
                            paddingRight: "20px",
                            paddingBottom: "20px",
                            paddingLeft: "20px"
                        }
                    ]
                ];
                var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                    "use strict";
                    Object.defineProperty(exports, "__esModule", {
                        value: true
                    });
                    exports.default = void 0;
                    var _system = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.router"));
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.app"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        data: {
                            holdExitShow: false,
                            holdExitText: '',
                            page: 1,
                            commonChapters: [{line: 1, label: '日常'}, {line: 43, label: '与大小姐的相遇'}, {line: 196, label: '女仆·蕾蒂的迎接。然后前往宿舍'}, {line: 410, label: '在宿舍'}, {line: 802, label: '崭新的早晨。与转校生。'}, {line: 1075, label: '午饭'}, {line: 1257, label: '放学后的大小姐'}, {line: 1571, label: '全员到齐与温泉'}, {line: 1859, label: '被诗梦警告'}, {line: 1925, label: '直播与梦想'}, {line: 2007, label: '有冬桦在的早晨'}, {line: 2127, label: '就交给诗梦和冬桦·纱由吧♪'}, {line: 2308, label: '身为御宅族的温柔辣妹是同志'}, {line: 2576, label: '关于搬家，关于夜晚'}, {line: 2954, label: '冬桦的第一次AZ投稿·纱由美的两个秘密'}, {line: 3181, label: '纱由美和蕾蒂的关系'}, {line: 3271, label: '笼络纱由美？'}, {line: 3367, label: '大小姐的真正实力'}, {line: 3527, label: '名人税与姐姐的温柔'}, {line: 3715, label: '好烦'}, {line: 3848, label: '你可真温柔啊'}, {line: 3901, label: '夜晚的电话'}, {line: 3948, label: '钓鱼与共鸣'}, {line: 4156, label: '大家一起去钓鱼'}, {line: 4694, label: '地图画面'}],
                            naiaiChapters: [{line: 4695, label: '修学旅行执行委员'}, {line: 4771, label: '对修学旅行没干劲？　意外地还挺认真'}, {line: 4900, label: '大海的辽阔'}, {line: 4968, label: '地图界面'}, {line: 4969, label: '独断专行与从旁协助'}, {line: 5082, label: '实现梦想'}, {line: 5228, label: '八面玲珑，不负责任，伪善者'}, {line: 5369, label: '地图画面'}, {line: 5370, label: '明明很害怕改变'}, {line: 5502, label: '说什么很开心，真是糟糕透了'}, {line: 5682, label: '嫉妒'}, {line: 5837, label: '绘马与无法实现的梦'}, {line: 5972, label: '极限'}, {line: 6092, label: '跨越'}, {line: 6272, label: '穿着制服的祭典'}, {line: 6398, label: '摇曳的心'}, {line: 6790, label: '无比尴尬的两人'}, {line: 6905, label: '修学旅行·尴尬的距离'}, {line: 7043, label: '修学旅行·被人推了一把的二人独处'}, {line: 7375, label: '修学旅行·再度二人独处'}, {line: 7567, label: '不被人看出来我们在交往也挺好……但也不是完全这么想的。'}, {line: 7706, label: '叶梦的商谈'}, {line: 7778, label: '因为叶梦的担心，我们来到了海边'}, {line: 8035, label: '诱惑与想要之物'}, {line: 8224, label: '因为我是个少女嘛'}, {line: 8328, label: '与和平时不一样的诗梦约会'}, {line: 8619, label: '姐妹的作战会议'}, {line: 8690, label: '学园中的变化与第一次'}, {line: 9497, label: '冷淡却又想接吻'}, {line: 9699, label: '钓鱼·虽然冷淡但情深'}, {line: 9776, label: '要不要试着冷静一下？'}, {line: 9946, label: '在祭典之前'}, {line: 10021, label: '浴衣诗梦与祭典·为你而成长'}, {line: 10784, label: '稍微坦率一点'}, {line: 10950, label: '父母来了'}, {line: 11109, label: '我束手无策'}, {line: 11560, label: '告一段落'}, {line: 11614, label: '因为心情有些低落'}, {line: 11720, label: '挑选泳装'}, {line: 11852, label: '穿着新泳衣去海边'}, {line: 12609, label: '新学期·并肩同行'}, {line: 12675, label: '新学期·关系熟稔的两人'}, {line: 12895, label: '即使是小小的梦想'}, {line: 12964, label: '奔向如梦似幻的下一个10年'}],
                            tianyinChapters: [{line: 12996, label: '姐妹的关系'}, {line: 13094, label: '契机'}, {line: 13154, label: '摄影与青春'}, {line: 13310, label: '地图画面'}, {line: 13311, label: '放学后约会？'}, {line: 13580, label: '后悔莫及'}, {line: 13647, label: '由语与大福'}, {line: 13806, label: '地图画面'}, {line: 13807, label: '那孩子天真无邪'}, {line: 13922, label: '姐妹吵架，海豹也得绕道走'}, {line: 14032, label: '思考着彼此的事'}, {line: 14357, label: '和好的卡拉OK'}, {line: 14447, label: '备考学习'}, {line: 14692, label: '期末考试结束·海边'}, {line: 14849, label: '违和感'}, {line: 14959, label: '我明明不是那个意思的'}, {line: 15049, label: '祭典开始'}, {line: 15131, label: '真心话怎么了'}, {line: 15224, label: '独属于二人的祭典·前篇'}, {line: 15324, label: '只属于两人的祭典·后篇'}, {line: 15417, label: '开始交往'}, {line: 15576, label: '修学旅行·前篇'}, {line: 15736, label: '修学旅行·后篇'}, {line: 15897, label: '我从修学旅行回来了'}, {line: 16014, label: '第一次约会'}, {line: 16307, label: '真正的吻'}, {line: 16472, label: '尴尬的两人'}, {line: 16555, label: '诗梦，行动起来'}, {line: 16603, label: '叶梦、失控'}, {line: 16743, label: '只要贴在一起就可以了吗？'}, {line: 16884, label: '摄影·在学园的教室里'}, {line: 17580, label: '初次拍摄后兴奋不已的摄影会'}, {line: 17699, label: '正在打小算盘的叶梦'}, {line: 17759, label: '必杀兔女郎'}, {line: 18491, label: '夏日课题'}, {line: 18602, label: '在泳装店里，既害羞又开心'}, {line: 18847, label: '大海！！'}, {line: 19230, label: '祭典与处于中心的叶梦'}, {line: 19699, label: '努力做菜'}, {line: 19778, label: '新学期'}, {line: 19945, label: '祭典与十年前'}, {line: 20048, label: '１０年前的事'}, {line: 20140, label: '重启化妆体验活动'}, {line: 20206, label: '化妆练习'}, {line: 20847, label: '当天。'}, {line: 21113, label: '我爱你，宇宙第一'}],
                            laihaiChapters: [{line: 21150, label: '我不相信'}, {line: 21253, label: '纱由美的谜团是……'}, {line: 21356, label: '谎言中夹杂着真心话'}, {line: 21408, label: '地图画面'}, {line: 21409, label: '可靠的纱由美'}, {line: 21545, label: '生意靠信用，接近则动摇'}, {line: 21775, label: '温泉小意外'}, {line: 21960, label: '地图画面'}, {line: 21961, label: '庆祝突破110万人企划会议'}, {line: 22084, label: '水族馆约会！？'}, {line: 22336, label: '辛苦与专注'}, {line: 22459, label: '疑惑'}, {line: 22592, label: '为了消除疑虑'}, {line: 22854, label: '无论战况如何，都深陷迷雾之中'}, {line: 23049, label: '考试周'}, {line: 23174, label: '考试结束后的祭典归途'}, {line: 23322, label: '修学旅行也要直播'}, {line: 23376, label: '动摇的心情'}, {line: 23573, label: '猜猜我是谁？'}, {line: 23743, label: '以恋人的身份。'}, {line: 23889, label: '由我来主导！'}, {line: 24000, label: '有人说在看我的直播，这让我感到很自豪'}, {line: 24092, label: '来自祖母的建议'}, {line: 24339, label: '再次来到水族馆，真是太开心了'}, {line: 24534, label: '喧闹之日的直播在学园'}, {line: 24813, label: '想接吻→去海边玩→情不自禁地接吻'}, {line: 24972, label: '第二次接吻，在尘埃中羞涩不已'}, {line: 25135, label: '纱由美的过去。'}, {line: 25233, label: '与其谈论过去，不如现在谈恋爱吧'}, {line: 25432, label: '穿着心爱的浴衣去参加祭典'}, {line: 25975, label: '第一次之后会很痛，所以要温柔一点哦'}, {line: 26100, label: '一边钓着鱼，一边在外面也难掩我们的甜蜜'}, {line: 26176, label: '品尝与二人时光'}, {line: 26304, label: '新学期，表里如一的少女'}, {line: 26421, label: '即使身陷困境，我也没忘记直播……不过。'}, {line: 26537, label: '我们总是阴差阳错地错过'}, {line: 26598, label: '大胆地，想要与你接触'}, {line: 27026, label: '不仅直播会迟到，还要在直播中爱爱'}, {line: 27393, label: '不要看'}, {line: 27497, label: '由语是由语'}, {line: 27615, label: '只有两个人才能做到的事'}, {line: 27683, label: '我告诉了大家关于旅馆的事。'}, {line: 27782, label: '失败是成功之母'}, {line: 27859, label: '和纱由美的父母'}, {line: 27998, label: '由语的失恋'}, {line: 28446, label: '由语，重新开始'}, {line: 28481, label: '明明是难得的休息日……'}, {line: 28918, label: '来自观光协会的委托'}, {line: 28985, label: '准备与另一个决心'}, {line: 29096, label: '纱由美与由语'}, {line: 29162, label: '乐乐浦庄，春夏冬中'}],
                            huiyeChapters: [{line: 29190, label: '对夜宵感兴趣'}, {line: 29342, label: '睡眠不足·摇摇晃晃'}, {line: 29484, label: '偷偷吃夜宵'}, {line: 29591, label: '地图画面'}, {line: 29592, label: '零花钱制度→失败'}, {line: 29780, label: '虽然能忍住……但肚子还是饿了。'}, {line: 29892, label: '金钱的使用方法'}, {line: 30077, label: '地图画面'}, {line: 30078, label: '学园生活·泳池清扫'}, {line: 30193, label: '去水族馆看海豹'}, {line: 30368, label: '某种意义上的傲慢'}, {line: 30513, label: '尴尬的两人'}, {line: 30696, label: '坦率提问的大小姐'}, {line: 30863, label: '考试结束了，我准备去吃甜点作为犒劳。'}, {line: 31031, label: '祭典准备·海豹财阀的大小姐'}, {line: 31227, label: '祭典当天·来宾大小姐'}, {line: 31331, label: '祭典当日·大烟花下'}, {line: 31612, label: '修学旅行·尴尬的两人'}, {line: 31764, label: '修学旅行·特别的人'}, {line: 31879, label: '修学旅行·恋人第一天'}, {line: 32038, label: '既然开始交往了，就要定下约会'}, {line: 32107, label: '约会当天·过于豪华'}, {line: 32327, label: '约会失败的反省与『相爱』·鼻血'}, {line: 32423, label: '新的约定'}, {line: 32526, label: '大小姐与泳装店'}, {line: 32623, label: '在海边，两人独处'}, {line: 32821, label: '危险与魅力'}, {line: 33046, label: '二人独处之日·前一天'}, {line: 33074, label: '二人独处之日·平常'}, {line: 33237, label: '二人独处之日·察觉到的心意'}, {line: 33425, label: '只属于两人的日子·非常恩爱的恋人们'}, {line: 33576, label: '父亲来袭预告'}, {line: 33658, label: '与父亲（海豹机器人）见面'}, {line: 33731, label: '被（真正的）父亲揭露了现实'}, {line: 33840, label: '与失意相伴'}, {line: 33898, label: '共同点'}, {line: 33983, label: '向海豹报告'}, {line: 34182, label: '冬桦来到了温泉'}, {line: 34781, label: '清晨时分'}, {line: 34935, label: '日常与新的心动'}, {line: 35173, label: '私人的海边约会'}, {line: 35631, label: '女主角们一起泡温泉。'}, {line: 35780, label: '祭典'}, {line: 36151, label: '新学期开始了。'}, {line: 36332, label: '为进行游泳指导而前往学园'}, {line: 36957, label: '我正和冬桦交往'}, {line: 37124, label: '发表'}, {line: 37168, label: '海豹会·准备篇'}, {line: 37890, label: '海豹会·当天'}, {line: 37971, label: '从今往后永远在一起'}],
                            oliyeChapters: [{line: 38004, label: '为什么是女仆？'}, {line: 38073, label: '纱由美的警告'}, {line: 38120, label: '要不要和她扯上关系，该怎么办呢'}, {line: 38278, label: '地图画面'}, {line: 38279, label: '何为女仆'}, {line: 38374, label: '洗衣与接近'}, {line: 38581, label: '海狗与美丽'}, {line: 38704, label: '地图画面'}, {line: 38705, label: '运动万能……但是。'}, {line: 38918, label: '尝试做饭'}, {line: 39115, label: '平静的心情'}, {line: 39267, label: '要到什么地步呢'}, {line: 39351, label: '想要派上用场'}, {line: 39454, label: '心情'}, {line: 39566, label: '与女仆蕾蒂同行'}, {line: 39744, label: '雷'}, {line: 39874, label: '比起祭典'}, {line: 40013, label: '不平静的修学旅行'}, {line: 40096, label: '约定'}, {line: 40149, label: '重返祭典。'}, {line: 40297, label: '过去的梦'}, {line: 40324, label: '不像恋人的两人'}, {line: 40495, label: '选泳衣是女孩子们的事'}, {line: 40690, label: '海边约会的杀伤力'}, {line: 40863, label: '颜色'}, {line: 40976, label: '海狗、素描与家人'}, {line: 41072, label: '一边钓鱼一边烦恼'}, {line: 41152, label: '我渴望被需要'}, {line: 41427, label: '来自祖母的话'}, {line: 41511, label: '存在的意义'}, {line: 41650, label: '我不是一个人'}, {line: 41775, label: '男生止步的女子会'}, {line: 42003, label: '诞生之色'}, {line: 42252, label: '染上困惑色彩的世界'}, {line: 42422, label: '一种前所未有的感觉'}, {line: 42543, label: '商量·我坠入爱河了'}, {line: 42627, label: '现在是这个距离'}, {line: 42730, label: '雷鸣与温暖'}, {line: 42880, label: '悸动与爱意'}, {line: 43348, label: '约会·准备篇'}, {line: 43543, label: '作为恋人的约会'}, {line: 43726, label: '彼此的嫉妒·海狗'}, {line: 43768, label: '相互的嫉妒·辣妹与大小姐'}, {line: 43892, label: '浴衣大赛'}, {line: 44532, label: '去海边玩'}, {line: 44932, label: '在学园里，周围的人都对蕾蒂的变化感到惊讶'}, {line: 45001, label: '告白……然而。'}, {line: 45620, label: '是女仆也是恋人'}, {line: 46059, label: '放水灯'}, {line: 46123, label: '从主人大人到夫君'}],
                            fengshihuaChapters: [{line: 46157, label: '又回到了日常'}]
                        },
                        loadStart (a) {
                            var pushed = false;
                            var doPush = function() {
                                if (pushed) return;
                                pushed = true;
                                _system2.default.push({
                                    uri: 'pages/detail'
                                });
                            };
                            // v1.0.1: 去掉 1000ms 超时兜底 (挂起时先 push 会读到旧进度而错页);
                            // 写失败重试一次, 仍失败再进页 (不依赖写时序).
                            var saveOnce = function(retry) {
                                _system.default.set({
                                    key: 'readProgress',
                                    value: JSON.stringify(a),
                                    success: ()=>{ console.log('进度设置成功'); doPush(); },
                                    fail: (error)=>{
                                        console.error('进度设置失败:', error);
                                        if (retry) saveOnce(false);
                                        else doPush();
                                    }
                                });
                            };
                            saveOnce(true);
                        },
                        back () {
                            _system2.default.back({
                                uri: 'pages/more'
                            });
                        },
                        last () {
                            if (this.page > 1) this.page -= 1;
                            else this.page = 7;
                        },
                        holdExitStart () {
                            var self = this;
                            self.holdExitEnd();
                            self._holdExitStartAt = Date.now();
                            self._holdExitLastSec = 0;
                            self._holdExitTimer = setTimeout(function() {
                                self.holdExitDo();
                            }, 10000);
                            self._holdExitTickTimer = setInterval(function() {
                                var el = Date.now() - self._holdExitStartAt;
                                if (el >= 3000) {
                                    var sec = Math.max(1, Math.ceil((10000 - el) / 1000));
                                    if (sec !== self._holdExitLastSec) {
                                        self._holdExitLastSec = sec;
                                        self.holdExitShow = true;
                                        self.holdExitText = '继续按住 ' + sec + ' 秒退出';
                                    }
                                }
                            }, 200);
                        },
                        holdExitEnd () {
                            if (this._holdExitTimer) {
                                clearTimeout(this._holdExitTimer);
                                this._holdExitTimer = null;
                            }
                            if (this._holdExitTickTimer) {
                                clearInterval(this._holdExitTickTimer);
                                this._holdExitTickTimer = null;
                            }
                            this._holdExitLastSec = 0;
                            this.holdExitShow = false;
                            this.holdExitText = '';
                        },
                        holdExitDo () {
                            this.holdExitEnd();
                            _system3.default.terminate();
                        },
                        enter () {
                            if (this.page < 7) this.page += 1;
                            else this.page = 1;
                        }
                    ,
                            onInit () { if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; setTimeout(function () { try { if (!__selfCg.__destroyed) __selfCg.__initCgReceiver(); } catch (e) {} }, 15000); } },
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
                                touchstart: function(evt) {
                                    return _vm_.holdExitStart(evt);
                                },
                                touchend: function(evt) {
                                    return _vm_.holdExitEnd(evt);
                                },
                                touchcancel: function(evt) {
                                    return _vm_.holdExitEnd(evt);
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
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 1 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "共通线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.commonChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid"
                                                ],
                                                value: "◆"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 2 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "诗梦线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.naiaiChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 3 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "叶梦线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.tianyinChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 4 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "纱由美线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.laihaiChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 5 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "冬桦线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.huiyeChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 6 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "蕾蒂线"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.oliyeChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return 7 === _vm_.page;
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
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content1"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid1"
                                                    ],
                                                    value: "坏结局"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return {
                                                        __list__: _vm_.fengshihuaChapters,
                                                        __tid__: "line"
                                                    };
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
                                                            "content"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.loadStart($item.line, evt);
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
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "mid2"
                                                            ],
                                                            value: "↓"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid2"
                                                ]
                                            }
                                        }, [])
                                    ])
                                ];
                            })
                        ]),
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
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "title1"
                                ],
                                value: "点击跳转至对应进度"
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
                                    value: "流程图"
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
                        }, []),
                        aiot.__ce__("image", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "last-btn"
                                ],
                                src: "/common/back.png",
                                events: {
                                    click: function(evt) {
                                        return _vm_.last(evt);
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
                                        return _vm_.enter(evt);
                                    }
                                }
                            }
                        }, []),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.holdExitShow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "hold-exit-overlay"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "hold-exit-text"
                                            ],
                                            value: function() {
                                                return _vm_.holdExitText;
                                            }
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
