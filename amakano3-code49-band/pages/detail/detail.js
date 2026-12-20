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
                var __webpack_modules__ = {
                    "./src/pages/detail/gameEngine.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.file"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        class GameEngine {
                            constructor(){
                                this.scripts = {};
                                this.isLoaded = false;
                                this.loadPromise = null;
                                this.chunkSize = 500;
                                this.maxRetries = 2;
                                this.retryDelay = 150;
                                this.loadedChunks = {};
                                this.currentChunk = 1;
                                this.pendingLoads = {};
                                this.totalScriptsCount = 0;
                                this.totalPages = 0;
                                this.lastMemoryCheck = 0;
                            }
                            async loadGameScript(progressId) {
                                if (this.loadPromise) return this.loadPromise;
                                if (this.isLoaded) return true;
                                this.loadPromise = new Promise(async (resolve)=>{
                                    try {
                                        console.log('启动游戏脚本加载...');
                                        this.scripts = {};
                                        this.loadedChunks = {};
                                        await this.loadMinimalChunk(progressId ? Math.ceil(progressId / this.chunkSize) : 1);
                                        await this.loadMeta();
                                        this.isLoaded = true;
                                        console.log('游戏脚本极简加载完成');
                                        resolve(true);
                                    } catch (error) {
                                        console.error('游戏脚本加载失败，使用备用脚本:', error);
                                        this.scripts = this.getEssentialScripts();
                                        this.isLoaded = true;
                                        console.log('使用备用脚本数据');
                                        resolve(true);
                                    } finally{
                                        this.loadPromise = null;
                                    }
                                });
                                return this.loadPromise;
                            }
                            async loadMeta() {
                                return new Promise((resolve)=>{
                                    var __metaDone = false;
                                    var __metaFin = (v)=>{ if (!__metaDone) { __metaDone = true; resolve(v); } };
                                    setTimeout(()=>__metaFin(false), 1500);
                                    try {
                                        _system.default.readText({
                                            uri: '/common/script/meta.json',
                                            success: (data)=>{
                                                try {
                                                    const text = 'string' == typeof data ? data : data.text || '';
                                                    const meta = JSON.parse(text);
                                                    if (meta && meta.totalPages) this.totalPages = Number(meta.totalPages) || 0;
                                                } catch (e) {}
                                                __metaFin(true);
                                            },
                                            fail: ()=>__metaFin(false)
                                        });
                                    } catch (e) {
                                        __metaFin(false);
                                    }
                                });
                            }
                            async loadMinimalChunk(chunkNumber) {
                                if (this.loadedChunks[chunkNumber]) return true;
                                if (this.pendingLoads[chunkNumber]) return new Promise((resolve)=>{
                                    let polls = 0;
                                    const checkInterval = setInterval(()=>{
                                        polls += 1;
                                        if (this.loadedChunks[chunkNumber]) {
                                            clearInterval(checkInterval);
                                            resolve(true);
                                        } else if (polls >= 200) {
                                            clearInterval(checkInterval);
                                            resolve(false);
                                        }
                                    }, 50);
                                });
                                this.pendingLoads[chunkNumber] = true;
                                return new Promise((resolve)=>{
                                    var __chunkDone = false;
                                    var __chunkFin = (v)=>{ if (!__chunkDone) { __chunkDone = true; delete this.pendingLoads[chunkNumber]; resolve(v); } };
                                    setTimeout(()=>__chunkFin(false), 3000);
                                    const fileName = `/common/script/scriptData${chunkNumber}.txt`;
                                    _system.default.readText({
                                        uri: fileName,
                                        success: (data)=>{
                                            try {
                                                const jsonText = 'string' == typeof data ? data : data.text || '';
                                                const chunkScripts = this.parseChunkMinimal(jsonText, chunkNumber);
                                                this.addScriptsSparse(chunkScripts);
                                                this.loadedChunks[chunkNumber] = true;
                                                this.totalScriptsCount += Object.keys(chunkScripts).length;

                                                this.cleanupOldChunks(chunkNumber);
                                                __chunkFin(true);
                                            } catch (error) {
                                                console.error(`处理块 ${chunkNumber} 失败:`, error);
                                                __chunkFin(false);
                                            } finally{
                                                delete this.pendingLoads[chunkNumber];
                                            }
                                        },
                                        fail: (error)=>{
                                            console.error(`加载块 ${chunkNumber} 失败:`, error);
                                            delete this.pendingLoads[chunkNumber];
                                            __chunkFin(false);
                                        }
                                    });
                                });
                            }
                            parseChunkMinimal(jsonText, chunkNumber) {
                                if (!jsonText || '' === jsonText.trim()) return {};
                                let text = jsonText.trim();
                                if (0xFEFF === text.charCodeAt(0)) text = text.substring(1);
                                if (text.startsWith('{') && text.endsWith('}')) {
                                    try {
                                        return JSON.parse(text);
                                    } catch (e) {
                                        console.error(`解析块 ${chunkNumber} JSON失败:`, e);
                                        return {};
                                    }
                                }
                                return {};
                            }
                            addScriptsSparse(newScripts) {
                                for(const key in newScripts)if (newScripts.hasOwnProperty(key)) this.scripts[key] = newScripts[key];
                            }
                            cleanupOldChunks(currentChunk) {
                                const keepChunks = {
                                    [currentChunk]: true,
                                    [currentChunk - 1]: true,
                                    [currentChunk + 1]: true
                                };
                                for(const chunk in this.loadedChunks){
                                    const chunkNum = parseInt(chunk);
                                    if (!keepChunks[chunkNum]) {
                                        this.removeChunkScripts(chunkNum);
                                        delete this.loadedChunks[chunk];
                                    }
                                }
                            }
                            removeChunkScripts(chunkNumber) {
                                const startId = (chunkNumber - 1) * this.chunkSize + 1;
                                const endId = chunkNumber * this.chunkSize;
                                let removed = 0;
                                for(let id = startId; id <= endId; id++){
                                    const key = id.toString();
                                    if (this.scripts[key]) {
                                        delete this.scripts[key];
                                        removed++;
                                    }
                                }

                            }
                            async smartLoadForProgress(progressId) {
                                const targetChunk = Math.ceil(progressId / this.chunkSize);
                                if (targetChunk !== this.currentChunk) this.currentChunk = targetChunk;
                                if (!this.loadedChunks[targetChunk]) await this.loadMinimalChunk(targetChunk);
                                const positionInChunk = progressId % this.chunkSize || this.chunkSize;
                                if (positionInChunk >= this.chunkSize - 10) {
                                    const nextChunk = targetChunk + 1;
                                    if (!this.loadedChunks[nextChunk] && !this.pendingLoads[nextChunk]) setTimeout(()=>{
                                        this.loadMinimalChunk(nextChunk).catch(()=>{});
                                    }, 2500);
                                } else if (positionInChunk <= 10 && targetChunk > 1) {
                                    const prevChunk = targetChunk - 1;
                                    if (!this.loadedChunks[prevChunk] && !this.pendingLoads[prevChunk]) setTimeout(()=>{
                                        this.loadMinimalChunk(prevChunk).catch(()=>{});
                                    }, 2500);
                                }
                            }
                            resolveChara (name) {
                                // 已删立绘不回退、不占位：直接返回原名，文件不存在时该槽位留空
                                return name;
                            }
                            resolveCgUrl (cg) {
                                if (!cg) return "";
                                const stem = cg.replace(/\.[^.]*$/, "");
                                if ('black' === stem || 'white' === stem || /^(z?bg)\d/.test(stem)) {
                                    return `/common/bcgi/${stem}.jpg`;
                                }
                                return `internal://files/${cg}`;
                            }
                            async getScript(progressId) {
                                const id = progressId.toString();
                                if (!this.isLoaded) return this.getFallbackScript(progressId);
                                await this.smartLoadForProgress(progressId);
                                const script = this.scripts[id];
                                if (!script) {
                                    console.warn(`脚本 ${progressId} 不存在`);
                                    return this.getFallbackScript(progressId);
                                }
                                return {
                                    id: progressId,
                                    background: script.b ? `/common/bcgi/${script.b}.jpg` : "",
                                    character: this.hideSprites ? "" : (script.c ? `/common/cimg/${this.resolveChara(script.c)}.png` : ""),
                                    characterFace: this.hideSprites ? "" : (script.cf ? `/common/cimg/${this.resolveChara(script.cf)}.png` : ""),
                                    cg: this.resolveCgUrl(script.cg),
                                    speaker: script.s || "",
                                    text: script.t || "",
                                    z: script.z || 0,
                                    choose: !!script.co,
                                    choose1: script.c1 || "",
                                    choose2: script.c2 || "",
                                    choose3: script.c3 || "",
                                    choose4: script.c4 || "",
                                    choose5: script.c5 || "",
                                    choose1To: script.c1t || progressId,
                                    choose2To: script.c2t || progressId,
                                    choose3To: script.c3t || progressId,
                                    choose4To: script.c4t || progressId,
                                    choose5To: script.c5t || progressId
                                };
                            }
                            async findNextChoice(fromPageId) {
                                // 选项页清单 (离线从全部 93 个 scriptData 提取, co=true):
                                // 全剧本只有 4338 (钓鱼) 与 4694 (选路线) 两页, 已与
                                // branchConfig 交叉核对 (两页的 10 个分支目标正是
                                // noBackPages 的全部回跳键)。运行时二分直达, 不再
                                // 逐块读盘+解析扫描 (旧实现从路线内找选项要顺序
                                // 解析最多约 83 个块, 主线程冻死至看门狗重启)。
                                const choicePages = [4338, 4694];
                                const from = fromPageId || 0;
                                let lo = 0;
                                let hi = choicePages.length - 1;
                                let ans = -1;
                                while (lo <= hi) {
                                    const mid = (lo + hi) >> 1;
                                    if (choicePages[mid] > from) {
                                        ans = mid;
                                        hi = mid - 1;
                                    } else lo = mid + 1;
                                }
                                return ans >= 0 ? choicePages[ans] : null;
                            }
                            getFallbackScript(progressId = 0) {
                                return {
                                    id: progressId,
                                    background: "/common/bcgi/画面_白.jpg",
                                    character: "",
                                    cg: "",
                                    speaker: "",
                                    text: "（脚本加载失败，显示备用内容）",
                                    z: 0,
                                    choose: false,
                                    choose1: "",
                                    choose2: "",
                                    choose3: "",
                                    choose4: "",
                                    choose5: "",
                                    choose1To: progressId || 0,
                                    choose2To: progressId || 0,
                                    choose3To: progressId || 0,
                                    choose4To: progressId || 0,
                                    choose5To: progressId || 0
                                };
                            }
                            getEssentialScripts() {
                                return {
                                    1: {
                                        b: "bg_placeholder",
                                        s: "系统",
                                        t: "游戏启动中..."
                                    },
                                    2: {
                                        b: "bg_placeholder",
                                        s: "",
                                        t: "请稍候..."
                                    },
                                    3: {
                                        b: "bg_placeholder",
                                        s: "",
                                        t: "正在初始化..."
                                    }
                                };
                            }
                            hasNext(progressId) {
                                const nextId = (parseInt(progressId) + 1).toString();
                                return this.scripts.hasOwnProperty(nextId);
                            }
                            getNextProgressId(progressId) {
                                const nextId = parseInt(progressId) + 1;
                                return this.scripts.hasOwnProperty(nextId.toString()) ? nextId : null;
                            }
                            getTotalProgress() {
                                return this.totalPages || this.totalScriptsCount;
                            }
                            forceCleanup() {
                                const currentChunk = this.currentChunk;
                                const keepStart = (currentChunk - 1) * this.chunkSize + 1;
                                const keepEnd = currentChunk * this.chunkSize;
                                const newScripts = {};
                                let kept = 0;
                                for(let id = keepStart; id <= keepEnd; id++){
                                    const key = id.toString();
                                    if (this.scripts[key]) {
                                        newScripts[key] = this.scripts[key];
                                        kept++;
                                    }
                                }
                                this.scripts = newScripts;
                                this.loadedChunks = {
                                    [currentChunk]: true
                                };
                                this.totalScriptsCount = kept;
                                console.log(`强制内存清理完成，保留 ${kept} 个脚本`);
                            }
                            getMemoryStatus() {
                                const loadedChunksList = [];
                                for(const chunk in this.loadedChunks)loadedChunksList.push(parseInt(chunk));
                                return {
                                    loadedChunks: loadedChunksList.length,
                                    totalScripts: this.totalScriptsCount,
                                    currentChunk: this.currentChunk,
                                    memory: `${Math.round(0.3 * this.totalScriptsCount)}KB`
                                };
                            }
                            async preloadRange(startId, endId) {
                                const startChunk = Math.ceil(startId / this.chunkSize);
                                const endChunk = Math.ceil(endId / this.chunkSize);
                                const maxPreload = 3;
                                let loaded = 0;
                                for(let chunk = startChunk; chunk <= endChunk && loaded < maxPreload; chunk++)if (!this.loadedChunks[chunk]) {
                                    await this.loadMinimalChunk(chunk);
                                    loaded++;
                                }

                            }
                            clearAll() {
                                this.scripts = {};
                                this.loadedChunks = {};
                                this.pendingLoads = {};
                                this.totalScriptsCount = 0;
                                console.log('所有内存已清空');
                            }
                        }
                        exports["default"] = GameEngine;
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
                var __webpack_exports__ = {};
                (()=>{
                    var $app_style$ = [
                        [
                            [
                                [
                                    0,
                                    "prefetch-img"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "1px",
                                height: "1px",
                                opacity: 0,
                                top: 0,
                                left: 0,
                                zIndex: 0
                            }
                        ],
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
                                justifyContent: "center",
                                alignItems: "center",
                                marginTop: "auto",
                                marginRight: "auto",
                                marginBottom: "auto",
                                marginLeft: "auto",
                                width: "100%",
                                height: "100%",
                                position: "relative",
                                overflow: "hidden"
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
                                flexDirection: "column",
                                alignItems: "center",
                                objectFit: "cover",
                                objectPosition: "center",
                                height: "100%",
                                width: "100%",
                                zIndex: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "next-background"
                                ]
                            ],
                            {
                                zIndex: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bg-scale-1"
                                ]
                            ],
                            {
                                transform: "{\"scaleX\":1,\"scaleY\":1,\"translateX\":\"0px\",\"translateY\":\"0px\"}"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bg-scale-11"
                                ]
                            ],
                            {
                                transform: "{\"scaleX\":1.1,\"scaleY\":1.1,\"translateX\":\"-20px\",\"translateY\":\"-20px\"}"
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
                                width: "336px",
                                height: "480px",
                                position: "absolute",
                                flexDirection: "column",
                                alignItems: "center",
                                objectFit: "cover",
                                objectPosition: "center",
                                top: 0,
                                left: 0,
                                zIndex: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "contect"
                                ]
                            ],
                            {
                                fontSize: "30px",
                                fontWeight: 100,
                                color: "#d495d4"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "heroine-badge"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: "12px",
                                left: "12px",
                                zIndex: 10,
                                backgroundColor: "rgba(212, 149, 212, 0.9)",
                                paddingTop: "4px",
                                paddingRight: "8px",
                                paddingBottom: "4px",
                                paddingLeft: "8px",
                                borderRadius: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "next-cg"
                                ]
                            ],
                            {
                                zIndex: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "character-container"
                                ]
                            ],
                            {
                                position: "absolute",
                                justifyContent: "center",
                                width: "100%",
                                height: "100%",
                                overflowX: "hidden",
                                overflowY: "hidden",
                                top: 0,
                                left: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "characterimg"
                                ]
                            ],
                            {
                                position: "relative",
                                flex: "0 0 auto",
                                height: "100%",
                                zIndex: 3,
                                top: "60px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "characterfaceimg"
                                ]
                            ],
                            {
                                top: "60px",
                                left: "70px",
                                width: "196px",
                                height: "480px",
                                position: "absolute",
                                zIndex: 3
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "next-character"
                                ]
                            ],
                            {
                                zIndex: 3
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "character-scale-07"
                                ]
                            ],
                            {
                                transform: "{\"scaleX\":0.6,\"scaleY\":0.6,\"translateX\":\"50px\",\"translateY\":\"45px\"}"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "character-scale-12"
                                ]
                            ],
                            {
                                transform: "{\"scaleX\":1.2,\"scaleY\":1.2,\"translateX\":\"-20px\",\"translateY\":\"15px\"}"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "character-scale-1"
                                ]
                            ],
                            {
                                transform: "{\"scaleX\":1,\"scaleY\":1,\"translateX\":\"0px\",\"translateY\":\"40px\"}"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "background-mask"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "100%",
                                height: "100%",
                                top: 0,
                                left: 0,
                                zIndex: 4
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "flashbang-mask"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundColor: "#ffffff",
                                zIndex: 1000
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "board"
                                ]
                            ],
                            {
                                position: "absolute",
                                objectFit: "contain",
                                bottom: 0,
                                zIndex: 5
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
                                top: "290px",
                                left: "30px",
                                right: "5px",
                                fontSize: "24px",
                                color: "#ffffff",
                                zIndex: 6
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "scroll2"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                justifyContent: "flex-start",
                                alignItems: "flex-start",
                                position: "absolute",
                                top: "330px",
                                bottom: "0px",
                                left: "15px",
                                right: "15px",
                                zIndex: 6
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "contect"
                                ]
                            ],
                            {
                                fontSize: "30px",
                                fontWeight: 100,
                                color: "#d495d4"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "choose"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                position: "absolute",
                                top: "80px",
                                maxHeight: "300px",
                                overflowY: "auto",
                                zIndex: 10,
                                width: "100%"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "choosetext"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                marginTop: "15px",
                                backgroundColor: "rgba(56, 189, 248, 0.16)", borderTopColor: "rgba(56, 189, 248, 0.45)", borderRightColor: "rgba(56, 189, 248, 0.45)", borderBottomColor: "rgba(56, 189, 248, 0.45)", borderLeftColor: "rgba(56, 189, 248, 0.45)", borderStyle: "solid", borderTopWidth: "1px", borderRightWidth: "1px", borderBottomWidth: "1px", borderLeftWidth: "1px",
                                paddingTop: "4px",
                                paddingRight: "8px",
                                paddingBottom: "4px",
                                paddingLeft: "8px",
                                borderRadius: "20px",
                                fontSize: "30px",
                                fontWeight: 800,
                                width: "80%",
                                boxSizing: "border-box",
                                textAlign: "center",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                whiteSpace: "normal",
                                wordBreak: "break-word"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn2"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: "20px",
                                right: "20px",
                                zIndex: 10,
                                backgroundColor: "rgba(56, 189, 248, 0.16)", borderTopColor: "rgba(56, 189, 248, 0.45)", borderRightColor: "rgba(56, 189, 248, 0.45)", borderBottomColor: "rgba(56, 189, 248, 0.45)", borderLeftColor: "rgba(56, 189, 248, 0.45)", borderStyle: "solid", borderTopWidth: "1px", borderRightWidth: "1px", borderBottomWidth: "1px", borderLeftWidth: "1px",
                                paddingTop: "5px",
                                paddingRight: "10px",
                                paddingBottom: "5px",
                                paddingLeft: "10px",
                                borderRadius: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn3"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: "20px",
                                right: "20px",
                                zIndex: 10,
                                backgroundColor: "rgba(56, 189, 248, 0.16)", borderTopColor: "rgba(56, 189, 248, 0.45)", borderRightColor: "rgba(56, 189, 248, 0.45)", borderBottomColor: "rgba(56, 189, 248, 0.45)", borderLeftColor: "rgba(56, 189, 248, 0.45)", borderStyle: "solid", borderTopWidth: "1px", borderRightWidth: "1px", borderBottomWidth: "1px", borderLeftWidth: "1px",
                                paddingTop: "5px",
                                paddingRight: "10px",
                                paddingBottom: "5px",
                                paddingLeft: "10px",
                                borderRadius: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn4"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: "20px",
                                right: "20px",
                                zIndex: 10,
                                backgroundColor: "rgba(56, 189, 248, 0.16)", borderTopColor: "rgba(56, 189, 248, 0.45)", borderRightColor: "rgba(56, 189, 248, 0.45)", borderBottomColor: "rgba(56, 189, 248, 0.45)", borderLeftColor: "rgba(56, 189, 248, 0.45)", borderStyle: "solid", borderTopWidth: "1px", borderRightWidth: "1px", borderBottomWidth: "1px", borderLeftWidth: "1px",
                                paddingTop: "5px",
                                paddingRight: "10px",
                                paddingBottom: "5px",
                                paddingLeft: "10px",
                                borderRadius: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn2"
                                ],
                                [
                                    2,
                                    "text"
                                ]
                            ],
                            {
                                fontSize: "24px",
                                color: "#ffffff50"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn3"
                                ],
                                [
                                    2,
                                    "text"
                                ]
                            ],
                            {
                                fontSize: "24px",
                                color: "#ffffff50"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "skip-btn4"
                                ],
                                [
                                    2,
                                    "text"
                                ]
                            ],
                            {
                                fontSize: "24px",
                                color: "#ffffff50"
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
                                width: "336px",
                                height: "480px",
                                left: 0,
                                position: "absolute",
                                backgroundColor: "rgba(30, 37, 72, 0.88)",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                bottom: 0,
                                top: 0,
                                zIndex: 20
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
                                backgroundColor: "rgba(56, 189, 248, 0.18)",
                                textAlign: "center"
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
                                fontSize: "35px",
                                color: "#eef1ff",
                                fontWeight: 800,
                                width: "80%",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "load3"
                                ]
                            ],
                            {
                                borderRadius: "28px",
                                marginTop: "20px",
                                fontSize: "24px",
                                color: "#eef1ff",
                                width: "80%",
                                backgroundColor: "rgba(56, 189, 248, 0.18)",
                                textAlign: "center"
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
                            {
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "save-add"
                                ]
                            ],
                            {
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "end-overlay"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundColor: "transparent",
                                justifyContent: "center",
                                alignItems: "center",
                                zIndex: 100
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "end-text"
                                ]
                            ],
                            {
                                fontSize: "36px",
                                fontWeight: "bold",
                                color: "#eef1ff",
                                textAlign: "center",
                                paddingTop: "20px",
                                paddingRight: "20px",
                                paddingBottom: "20px",
                                paddingLeft: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-overlay"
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
                                zIndex: 1100
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-card"
                                ]
                            ],
                            {
                                width: "78%",
                                backgroundColor: "rgba(28, 30, 44, 0.92)",
                                borderRadius: "18px",
                                paddingTop: "18px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-title"
                                ]
                            ],
                            {
                                fontSize: "20px",
                                fontWeight: "bold",
                                color: "#ffffff",
                                textAlign: "center",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-version"
                                ]
                            ],
                            {
                                fontSize: "13px",
                                color: "#9aa3c7",
                                textAlign: "center",
                                marginBottom: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-note"
                                ]
                            ],
                            {
                                fontSize: "14px",
                                color: "#dfe3f5",
                                textAlign: "left",
                                width: "100%",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "welcome-btn"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                fontWeight: "bold",
                                color: "#ffffff",
                                backgroundColor: "#3b6cff",
                                borderRadius: "20px",
                                textAlign: "center",
                                paddingTop: "8px",
                                paddingRight: "28px",
                                paddingBottom: "8px",
                                paddingLeft: "28px",
                                marginTop: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "exit-hold-bar"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: 0,
                                left: 0,
                                height: "4px",
                                backgroundColor: "#ff5a5a",
                                zIndex: 1200
                            }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.prompt"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system4 = _interopRequireDefault($app_require$1("@app-module/system.router"));
                        var _system5 = _interopRequireDefault($app_require$1("@app-module/system.device"));
                        var _gameEngine = _interopRequireDefault(__webpack_require__("./src/pages/detail/gameEngine.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            data: {
                                unreadColor: '#ffffff',
                                readColor: '#d495d4',
                                fontSize: 22,
                                currentTextFontSize: 22,
                                textSpeed: 25,
                                screenAlwaysOn: true,
                                boldText: false,
                                skipOnlyRead: false,
                                skipH: false,
                                hideSprites: false,
                                playerName: 'Zichen',
                                hRanges: [[6612,6789],[8890,9469],[10318,10749],[11273,11513],[12047,12581],[17101,17519],[17958,18459],[18985,19200],[19405,19667],[20367,20827],[25523,25947],[26625,26829],[26894,27025],[27107,27369],[27998,28415],[28645,28895],[34277,34741],[35338,35601],[35916,36133],[36418,36929],[37373,37865],[41216,41406],[43037,43320],[44072,44505],[44646,44893],[45132,45580],[45783,46039]],
                                isHeroineView: false,
                                autoPlayDelay: 2000,
                                pageShow: true,
                                viewed: false,
                                readProgress: 1,
                                readCount: 0,
                                progressPercent: 0,
                                quickMode: false,
                                animEnabled: true,
                                autoPlayOnEnter: false,
                                shapeFontScale: 1,
                                shapeName: 'band',
                                smartPreload: false,
                                smartTiming: true,
                                dialogDim: 0,
                                prefetchBg: "",
                                prefetchChar: "",
                                prefetchCg: "", 
                                historyList: [],
                                bookmarks: [],
                                overlayShow: false,
                                overlayTitle: '',
                                overlayList: [],
                                overlayMode: '',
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
                                saveShow: false,
                                contrlcenterShow: false,
                                currentBackground: "/common/bcgi/bg_placeholder.jpg",
                                nextBackground: "",
                                showNextBackground: false,
                                characterimg: "",
                                characterfaceimg: "",
                                cgimg: "",
                                nextCg: "",
                                showNextCg: false,
                                nextCharacterImg: "",
                                nextCharacterFaceImg: "",
                                showNextCharacter: false,
                                currentBackgroundScaleClass: 'bg-scale-1',
                                currentCharacterScaleClass: 'character-scale-1',
                                nextBackgroundScaleClass: '',
                                nextCharacterScaleClass: '',
                                character: " ",
                                displayCharacter: " ",
                                contect: "",
                                displayText: "......加载中......",
                                gameEngine: null,
                                isAutoing: false,
                                isTyping: false,
                                typewriterTimer: null,
                                currentTextIndex: 0,
                                autoPlayTimer: null,
                                choose1: "选项一",
                                choose2: "选项二",
                                choose3: "选项三",
                                choose4: "选项四",
                                choose5: "选项五",
                                choose1Visible: true,
                                choose2Visible: true,
                                choose3Visible: true,
                                choose4Visible: true,
                                choose5Visible: true,
                                choose1To: 1,
                                choose2To: 1,
                                choose3To: 1,
                                choose4To: 1,
                                choose5To: 1,
                                choose: false,
                                nowTime: "00:00",
                                timeTimer: null,
                                isGoing: false,
                                isBacking: false,
                                goTimer: null,
                                backTimer: null,
                                quickSpeed: 50,
                                isAnimating: false,
                                hideText: false,
                                maskColor: "rgba(0, 0, 0, 0.0)",
                                animationTimer: null,
                                animationStep: 0,
                                animatingProgressId: null,
                                readBlocks: {},
                                currentBlockIndex: 0,
                                blockSize: 500,
                                preloadDistance: 5,
                                isBlockLoading: false,
                                blockLoadingQueue: [],
                                pendingSaves: {},
                                saveThreshold: 10,
                                branchConfig: {
                                    noNextPages: {"4396":4628,"4438":4628,"4497":4628,"4540":4628,"4627":4628},
                                    noBackPages: {"4339":4338,"4397":4338,"4439":4338,"4498":4338,"4541":4338,"4628":4396,"4695":4694,"12996":4694,"21150":4694,"29190":4694,"38004":4694},
                                    hiddenPages: {},
                                    choices: {},
                                    end: {"12995":"— 甜蜜女友3 END —","21149":"— 甜蜜女友3 END —","29189":"— 甜蜜女友3 END —","38003":"— 甜蜜女友3 END —","46156":"— 甜蜜女友3 END —","46178":"— 甜蜜女友3 END —"}
                                },
                                mainScrollStartY: 0,
                                mainTouchMovedY: 0,
                                mainScrollAtBottom: false,
                                hideOnUpThreshold: -380,
                                isLoadingScript: false,
                                isGameEngineLoaded: false,
                                currentPageId: 1,
                                choose1Color: '#ffffff',
                                choose2Color: '#ffffff',
                                choose3Color: '#ffffff',
                                choose4Color: '#ffffff',
                                choose5Color: '#ffffff',
                                quickNavigationCache: {},
                                quickCacheSize: 30,
                                quickNavigationQueue: [],
                                quickPageStep: 0,
                                lastScrollTime: 0,
                                scrollThrottleDelay: 200,
                                lastSavedProgress: 1,
                                progressSaveDelay: 500,
                                progressSaveTimer: null,
                                blockSaveTimer: null,
                                fontParseCache: {},
                                fontParseCacheOrder: [],
                                isEnding: false,
                                endText: "",
                                endAnimationDone: false,
                                flashbangPages: [],
                                showFlashbang: false,
                                flashbangOpacity: 1.0,
                                flashbangTimer: null,
                                isFlashActive: false,
                                waitForFlashbang: false,
                                exitHoldTimer: null,
                                exitHoldProgress: 0,
                                exitHoldActive: false,
                                engineVersion: "2.0.2",
                                showWelcome: false
                            },
                            parseTextFontSize (text) {
                                if (!text) return {
                                    fontSize: this.fontSize,
                                    text: ""
                                };
                                const cacheKey = text;
                                if (this.fontParseCache[cacheKey]) return this.fontParseCache[cacheKey];
                                let fontSize = this.fontSize;
                                let processedText = text;
                                const pattern = /^%(\d+)\s*(.*)/;
                                const match = text.match(pattern);
                                if (match) {
                                    const percent = parseInt(match[1]);
                                    fontSize = Math.max(10, Math.min(100, Math.floor(this.fontSize * percent / 100)));
                                    processedText = match[2];
                                }
                                const result = {
                                    fontSize,
                                    text: processedText
                                };
                                if (this.fontParseCacheOrder.length > 200) {
                                    const oldestKey = this.fontParseCacheOrder.shift();
                                    delete this.fontParseCache[oldestKey];
                                }
                                this.fontParseCache[cacheKey] = result;
                                this.fontParseCacheOrder.push(cacheKey);
                                return result;
                            },
                            getCharacterScaleClass (z) {
                                if (1 === z) return 'character-scale-07';
                                if (2 === z) return 'character-scale-12';
                                return 'character-scale-1';
                            },
                            getBackgroundScaleClass (z) {
                                if (2 === z) return 'bg-scale-11';
                                return 'bg-scale-1';
                            },
                            updateImageIfNeeded (target, newSrc, type) {
                                if (this[target] !== newSrc) {
                                    this[target] = newSrc;
                                    return true;
                                }
                                return false;
                            },
                            onImageError (type, url) {
                                switch(type){
                                    case 'background':
                                        if (this.currentBackground === url) this.currentBackground = '';
                                        break;
                                    case 'nextBackground':
                                        if (this.nextBackground === url) {
                                            this.nextBackground = '';
                                            this.showNextBackground = false;
                                        }
                                        break;
                                    case 'cg':
                                        if (this.cgimg === url) this.cgimg = url && 0 === url.indexOf('internal://') ? '/common/cg_placeholder.jpg' : '';
                                        break;
                                    case 'nextCg':
                                        if (this.nextCg === url) {
                                            if (url && 0 === url.indexOf('internal://')) this.nextCg = '/common/cg_placeholder.jpg';
                                            else {
                                                this.nextCg = '';
                                                this.showNextCg = false;
                                            }
                                        }
                                        break;
                                    case 'character':
                                        if (this.characterimg === url) this.characterimg = '';
                                        break;
                                    case 'characterface':
                                        if (this.characterfaceimg === url) this.characterfaceimg = '';
                                        break;
                                    case 'nextCharacter':
                                        if (this.nextCharacterImg === url) {
                                            this.nextCharacterImg = '';
                                            this.showNextCharacter = false;
                                        }
                                        break;
                                    default:
                                        break;
                                }
                            },

                            cleanupFlashbang () {
                                if (this.flashbangTimer) {
                                    clearInterval(this.flashbangTimer);
                                    this.flashbangTimer = null;
                                }
                                if (this.showFlashbang) this.showFlashbang = false;
                                this.isFlashActive = false;
                                if (this.waitForFlashbang) this.startTypewriterAfterFlashbang();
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
                                // v1.0.21: 真实文件存在性检查 (access -> get -> list 逐级回退),
                                // 不写死清单; 结果按文件名缓存, onShow 时清缓存以便导入后刷新。
                                // 文件模块不可用/超时一律放行 (resolve true), 由图片 error 兜底换占位图。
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
                            async __displayCg (url) {
                                // 导入型 CG (internal://files/...) 未导入时换包内占位图, 不再黑屏
                                if (!url || 0 !== url.indexOf('internal://files/')) return url;
                                var okCg = await this.__cgExists(url.split('/').pop());
                                return okCg ? url : '/common/cg_placeholder.jpg';
                            },
                            startTypewriterAfterFlashbang () {
                                if (!this.waitForFlashbang) return;
                                this.waitForFlashbang = false;
                                this.displayCharacter = this.character;
                                this.displayText = "";
                                this.currentTextIndex = 0;
                                this.startTypewriter();
                            },
                            triggerFlashbang () {
                                if (this.isFlashActive) this.cleanupFlashbang();
                                if (this.isEnding || this.isAnimating) return;
                                this.isFlashActive = true;
                                this.showFlashbang = true;
                                this.flashbangOpacity = 1;
                                let opacity = 1;
                                const step = 0.05;
                                const intervalMs = 20;
                                if (this.flashbangTimer) clearInterval(this.flashbangTimer);
                                this.flashbangTimer = setInterval(()=>{
                                    opacity -= step;
                                    if (opacity <= 0) {
                                        clearInterval(this.flashbangTimer);
                                        this.flashbangTimer = null;
                                        this.cleanupFlashbang();
                                    } else this.flashbangOpacity = opacity;
                                }, intervalMs);
                            },
                            getBlockIndex (pageId) {
                                return Math.floor((pageId - 1) / this.blockSize);
                            },
                            getBlockOffset (pageId) {
                                return (pageId - 1) % this.blockSize;
                            },
                            async loadBlock (blockIndex) {
                                if (this.readBlocks[blockIndex]) return true;
                                return new Promise((resolve)=>{
                                    _system3.default.get({
                                        key: `readBlock_${blockIndex}`,
                                        success: (data)=>{
                                            try {
                                                if (data) this.readBlocks[blockIndex] = JSON.parse(data);
                                                else this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                                resolve(true);
                                            } catch (e) {
                                                this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                                resolve(true);
                                            }
                                        },
                                        fail: ()=>{
                                            this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                            resolve(true);
                                        }
                                    });
                                });
                            },
                            markBlockForSave (blockIndex) {
                                if (!this.readBlocks[blockIndex]) return;
                                this.pendingSaves[blockIndex] = [
                                    ...this.readBlocks[blockIndex]
                                ];
                            },
                            async savePendingBlocks () {
                                const pendingBlocks = Object.keys(this.pendingSaves);
                                if (0 === pendingBlocks.length) return;
                                const savePromises = [];
                                for (const blockIndex of pendingBlocks){
                                    const blockKey = `readBlock_${blockIndex}`;
                                    const blockData = this.pendingSaves[blockIndex];
                                    const promise = new Promise((resolve)=>{
                                        var __svDone = false;
                                        var __svFin = (v)=>{ if (!__svDone) { __svDone = true; resolve(v); } };
                                        setTimeout(()=>__svFin(false), 800);
                                        try {
                                            _system3.default.set({
                                                key: blockKey,
                                                value: JSON.stringify(blockData),
                                                success: ()=>{
                                                    delete this.pendingSaves[blockIndex];
                                                    __svFin(true);
                                                },
                                                fail: ()=>__svFin(false)
                                            });
                                        } catch (e) { __svFin(false); }
                                    });
                                    savePromises.push(promise);
                                }
                                await Promise.all(savePromises);
                            },
                            async saveOnBlockTransition (newPageId) {
                                const newBlockIndex = this.getBlockIndex(newPageId);
                                const currentBlockIndex = this.currentBlockIndex;
                                if (newBlockIndex !== currentBlockIndex && this.readBlocks[currentBlockIndex]) {
                                    this.markBlockForSave(currentBlockIndex);
                                    await this.savePendingBlocks();
                                }
                                this.currentBlockIndex = newBlockIndex;
                            },
                            async preloadAdjacentBlocks (currentPageId) {
                                const currentBlock = this.getBlockIndex(currentPageId);
                                const offset = this.getBlockOffset(currentPageId);
                                if (offset >= this.blockSize - this.preloadDistance) {
                                    const nextBlock = currentBlock + 1;
                                    if (!this.readBlocks[nextBlock]) this.loadBlock(nextBlock);
                                }
                                if (offset <= this.preloadDistance && currentBlock > 0) {
                                    const prevBlock = currentBlock - 1;
                                    if (!this.readBlocks[prevBlock]) this.loadBlock(prevBlock);
                                }
                            },
                            smartCleanBlocks (currentPageId) {
                                const currentBlock = this.getBlockIndex(currentPageId);
                                const blocksToKeep = [
                                    currentBlock,
                                    currentBlock - 1,
                                    currentBlock + 1
                                ];
                                Object.keys(this.readBlocks).forEach((blockIndex)=>{
                                    const index = parseInt(blockIndex);
                                    if (!blocksToKeep.includes(index)) delete this.readBlocks[blockIndex];
                                });
                            },
                            async markPageAsRead (progressId) {
                                if (!progressId) return;
                                const blockIndex = this.getBlockIndex(progressId);
                                const offset = this.getBlockOffset(progressId);
                                if (!this.readBlocks[blockIndex]) await this.loadBlock(blockIndex);
                                if (!this.readBlocks[blockIndex][offset]) {
                                    this.readBlocks[blockIndex][offset] = true;
                                    this.readCount++;
                                    this.saveReadCount();
                                    this.markBlockForSave(blockIndex);
                                    this.debouncedSaveBlocks();
                                    this.preloadAdjacentBlocks(progressId);
                                    if (offset >= this.preloadDistance && offset <= this.blockSize - this.preloadDistance) this.smartCleanBlocks(progressId);
                                }
                            },
                            recordHistory (progressId, script) {
                                try {
                                    const __total = this.gameEngine && this.gameEngine.getTotalProgress ? this.gameEngine.getTotalProgress() : 0;
                                    this.progressPercent = __total > 0 ? Math.min(100, Math.round(progressId / __total * 100)) : 0;
                                    const label = ((script && script.speaker) || '') + ' ' + (((script && script.text) || '').slice(0, 20));
                                    const last = this.historyList[this.historyList.length - 1];
                                    if (last && last.id === progressId) return;
                                    this.historyList.push({
                                        id: progressId,
                                        label: label
                                    });
                                    if (this.historyList.length > 50) this.historyList.shift();
                                } catch (e) {}
                            },
                            saveReadCount (force) {
                                if (!force && this.readCount % 10 !== 0) return;
                                try {
                                    _system3.default.set({
                                        key: 'readCountTotal',
                                        value: this.readCount.toString()
                                    });
                                } catch (e) {}
                            },
                            loadReadCount () {
                                try {
                                    _system3.default.get({
                                        key: 'readCountTotal',
                                        success: (data)=>{
                                            if (data) this.readCount = Number(data) || 0;
                                        },
                                        fail: ()=>{}
                                    });
                                } catch (e) {}
                            },
                            loadBookmarks () {
                                try {
                                    _system3.default.get({
                                        key: 'bookmarks',
                                        success: (data)=>{
                                            try {
                                                if (data) {
                                                    const arr = JSON.parse(data);
                                                    if (Array.isArray(arr)) this.bookmarks = arr.filter((b)=>b && b.id);
                                                }
                                            } catch (e) { this.bookmarks = []; }
                                        },
                                        fail: ()=>{}
                                    });
                                } catch (e) {}
                            },
                            __overlayItems (list, emptyLabel) {
                                const items = (list || []).filter((b)=>b && b.id);
                                return items.length ? items : [{ id: 0, label: emptyLabel }];
                            },
                            saveBookmarks () {
                                try {
                                    _system3.default.set({
                                        key: 'bookmarks',
                                        value: JSON.stringify(this.bookmarks)
                                    });
                                } catch (e) {}
                            },
                            addBookmark () {
                                const label = (this.character || '') + ' ' + ((this.contect || '').slice(0, 20));
                                this.bookmarks.unshift({
                                    id: this.readProgress,
                                    label: label
                                });
                                if (this.bookmarks.length > 100) this.bookmarks = this.bookmarks.slice(0, 100);
                                this.saveBookmarks();
                                _system.default.showToast({
                                    message: '已加书签'
                                });
                                this.contrlcenterShow = false;
                            },
                            openHistory () {
                                this.overlayMode = 'history';
                                this.overlayTitle = '历史记录（点一句跳回）';
                                this.overlayList = this.__overlayItems(this.historyList.slice().reverse(), '暂无历史记录');
                                this.overlayShow = true;
                                this.contrlcenterShow = false;
                            },
                            openBookmarks () {
                                this.overlayMode = 'bookmark';
                                this.overlayTitle = '书签（长按删除）';
                                this.overlayList = this.__overlayItems(this.bookmarks.slice(), '暂无书签');
                                this.overlayShow = true;
                                this.contrlcenterShow = false;
                            },
                            closeOverlay () {
                                this.overlayShow = false;
                                this.pageShow = true;
                            },
                            overlayJump (item) {
                                if (this.__bmDeletedAt && Date.now() - this.__bmDeletedAt < 900) return;
                                this.overlayShow = false;
                                this.pageShow = true;
                                if (!item || !item.id) return;
                                this.readProgress = item.id;
                                this.loadPage(this.readProgress);
                            },
                            overlayLongpress (item) {
                                if (this.overlayMode !== 'bookmark' || !item || !item.id) return;
                                const i = this.bookmarks.findIndex((b)=>b.id === item.id && b.label === item.label);
                                if (i > -1) {
                                    this.bookmarks.splice(i, 1);
                                    this.saveBookmarks();
                                    this.__bmDeletedAt = Date.now();
                                    const self = this;
                                    setTimeout(function () {
                                        try {
                                            if (self.__destroyed || !self.overlayShow || self.overlayMode !== 'bookmark') return;
                                            self.overlayList = self.__overlayItems(self.bookmarks.slice(), '暂无书签');
                                            _system.default.showToast({
                                                message: '书签已删除'
                                            });
                                        } catch (e) {}
                                    }, 350);
                                }
                            },
                            async isPageRead (progressId) {
                                if (!progressId) return false;
                                const blockIndex = this.getBlockIndex(progressId);
                                const offset = this.getBlockOffset(progressId);
                                if (this.readBlocks[blockIndex]) return true === this.readBlocks[blockIndex][offset];
                                await this.loadBlock(blockIndex);
                                return this.readBlocks[blockIndex] && true === this.readBlocks[blockIndex][offset];
                            },
                            async loadReadPages () {
                                return new Promise((resolve)=>{
                                    var done = false;
                                    var fin = ()=>{ if (!done) { done = true; resolve(); } };
                                    setTimeout(fin, 1000);
                                    const currentBlock = this.getBlockIndex(this.readProgress);
                                    this.currentBlockIndex = currentBlock;
                                    const blocksToLoad = [
                                        currentBlock
                                    ];
                                    if (currentBlock > 0) blocksToLoad.push(currentBlock - 1);
                                    Promise.all(blocksToLoad.map((blockIndex)=>this.loadBlock(blockIndex))).then(fin).catch(fin);
                                });
                            },
                            setKeepScreenOn (enabled) {
                                try {
                                    _system2.default.setKeepScreenOn({
                                        keepScreenOn: enabled
                                    });
                                } catch (e) {
                                    console.warn('屏幕常亮设置失败（不影响游戏）:', e);
                                }
                            },
                            updateTime () {
                                const date = new Date();
                                let hours = date.getHours();
                                let minutes = date.getMinutes();
                                hours = hours < 10 ? '0' + hours : hours;
                                minutes = minutes < 10 ? '0' + minutes : minutes;
                                const __t = `${hours}:${minutes}`; if (this.nowTime !== __t) this.nowTime = __t;
                            },
                            checkSpecialJump (progressId, direction) {
                                if ('next' === direction && this.branchConfig.noNextPages[progressId]) return this.branchConfig.noNextPages[progressId];
                                if ('back' === direction) {
                                    if (this.branchConfig.noBackPages[progressId]) return this.branchConfig.noBackPages[progressId];
                                }
                                return null;
                            },
                            applyHSkip (pageId) {
                                if (!this.skipH || !pageId) return pageId;
                                let target = pageId;
                                let moved = true;
                                while (moved) {
                                    moved = false;
                                    for (let i = 0; i < this.hRanges.length; i++) {
                                        const r = this.hRanges[i];
                                        if (target >= r[0] && target <= r[1]) {
                                            target = r[1] + 1;
                                            moved = true;
                                            break;
                                        }
                                    }
                                }
                                return target;
                            },
                            applyPlayerName (text) {
                                var name = (this.playerName || '').toString().trim();
                                if (!name || '乡野义大' === name) return text || '';
                                return (text || '').split('乡野义大').join(name).split('乡野').join(name).split('义大').join(name);
                            },
                            applyPlayerNameToSpeaker (speaker) {
                                var name = (this.playerName || '').toString().trim();
                                if (!name || '乡野义大' === name) return speaker || '';
                                if ('义大' === speaker) return name;
                                return speaker || '';
                            },
                            isHeroineViewPage (speaker, text) {
                                if ('诗梦' !== speaker && '叶梦' !== speaker && '纱由美' !== speaker && '冬桦' !== speaker && '蕾蒂' !== speaker) return false;
                                var t = (text || '').replace(/^%\d+\s*/, '');
                                return '（' === t.charAt(0);
                            },
                            checkHiddenPage (progressId) {
                                const idStr = progressId.toString();
                                if (this.branchConfig.hiddenPages && this.branchConfig.hiddenPages[idStr]) {
                                    const fn = this.branchConfig.hiddenPages[idStr];
                                    try {
                                        const mapped = fn(this.branchConfig.choices || {});
                                        const num = Number(mapped);
                                        return Number.isFinite(num) && !Number.isNaN(num) ? num : progressId;
                                    } catch (err) {
                                        return progressId;
                                    }
                                }
                                return progressId;
                            },
                            checkEndPage (progressId) {
                                return this.branchConfig.end[progressId] || null;
                            },
                            recordChoice (choicePageId, choiceValue) {
                                this.branchConfig.choices[choicePageId] = choiceValue;
                                _system3.default.set({
                                    key: 'branchChoices',
                                    value: JSON.stringify(this.branchConfig.choices)
                                });
                            },
                            debouncedSaveProgress () {
                                if (this.progressSaveTimer) clearTimeout(this.progressSaveTimer);
                                this.progressSaveTimer = setTimeout(()=>{
                                    this.saveProgressToStorage();
                                }, this.progressSaveDelay);
                            },
                            debouncedSaveBlocks () {
                                if (this.blockSaveTimer) clearTimeout(this.blockSaveTimer);
                                this.blockSaveTimer = setTimeout(()=>{
                                    this.savePendingBlocks();
                                }, this.progressSaveDelay);
                            },
                            startBackgroundAnimation (newBackground, newCg, newCharacterImg, newCharacterFaceImg, newCharacter, newContect, progressId, newCharacterScaleClass, newBackgroundScaleClass, textFontSize) {
                                if (this.isAnimating) this.finishAnimation();
                                this.isAnimating = true;
                                this.animationStep = 0;
                                this.nextBackground = newBackground;
                                this.nextCg = newCg;
                                this.nextCharacterImg = newCharacterImg;
                                this.nextCharacterFaceImg = newCharacterFaceImg;
                                this.nextCharacterScaleClass = newCharacterScaleClass;
                                this.nextBackgroundScaleClass = newBackgroundScaleClass;
                                this.character = newCharacter;
                                this.contect = newContect;
                                this.animatingProgressId = progressId;
                                this.currentTextFontSize = textFontSize;
                                if (false === this.animEnabled || this.__instantOnce) { this.__instantOnce = false;
                                    if (this.nextBackground) {
                                        this.currentBackground = this.nextBackground;
                                        this.currentBackgroundScaleClass = this.nextBackgroundScaleClass;
                                    }
                                    if (this.nextCg) this.cgimg = this.nextCg;
                                    if (this.nextCharacterImg) {
                                        this.characterimg = this.nextCharacterImg;
                                        this.characterfaceimg = this.nextCharacterFaceImg;
                                        this.currentCharacterScaleClass = this.nextCharacterScaleClass;
                                    }
                                    this.displayCharacter = this.character;
                                    this.displayText = "";
                                    this.hideText = false;
                                    this.finishAnimation();
                                    this.perfPrefetchNext(progressId);
                                    return;
                                }
                                this.playAnimation();
                            },
                            playAnimation () {
                                if (!this.isAnimating) return;
                                this.perfSample();
                                if (this.animationTimer) clearTimeout(this.animationTimer);
                                if (this.animationStep <= 2) {
                                    const opacity = (0.5 * this.animationStep).toFixed(2);
                                    this.maskColor = `rgba(0, 0, 0, ${opacity})`;
                                    this.hideText = true;
                                    if (2 === this.animationStep) {
                                        if (this.nextBackground) this.showNextBackground = true;
                                        if (this.nextCg) this.showNextCg = true;
                                        if (this.nextCharacterImg) this.showNextCharacter = true;
                                        this.characterimg = "";
                                        this.characterfaceimg = "";
                                        this.cgimg = "";
                                        this.displayCharacter = this.character;
                                        this.displayText = "";
                                    }
                                    this.animationStep++;
                                } else {
                                    if (!(this.animationStep <= 4)) {
                                        this.perfPrefetchNext(this.animatingProgressId || this.currentPageId);
                                        return void this.finishAnimation();
                                    }
                                    const opacity = ((4 - this.animationStep) * 0.5).toFixed(2);
                                    this.maskColor = `rgba(0, 0, 0, ${opacity})`;
                                    if (4 === this.animationStep) {
                                        if (this.nextBackground) {
                                            this.currentBackground = this.nextBackground;
                                            this.currentBackgroundScaleClass = this.nextBackgroundScaleClass;
                                            this.showNextBackground = false;
                                        }
                                        if (this.nextCg) this.cgimg = this.nextCg;
                                        this.showNextCg = false;
                                        if (this.nextCharacterImg) {
                                            this.characterimg = this.nextCharacterImg;
                                        this.characterfaceimg = this.nextCharacterFaceImg;
                                            this.currentCharacterScaleClass = this.nextCharacterScaleClass;
                                        }
                                        this.showNextCharacter = false;
                                        this.hideText = false;
                                    }
                                    this.animationStep++;
                                }
                                this.animationTimer = this.perfTimeout(()=>this.playAnimation(), 16, 'anim');
                            },
                            finishAnimation () {
                                this.isAnimating = false;
                                this.hideText = false;
                                this.maskColor = "rgba(0, 0, 0, 0.0)";
                                this.showNextBackground = false;
                                this.showNextCg = false;
                                this.showNextCharacter = false;
                                this.nextBackground = "";
                                this.nextCg = "";
                                this.nextCharacterImg = "";
                                this.nextCharacterFaceImg = "";
                                this.nextCharacterScaleClass = '';
                                this.nextBackgroundScaleClass = '';
                                if (this.isEnding) this.endAnimationDone = true;
                                else {
                                    if (this.animatingProgressId) {
                                        this.isPageRead(this.animatingProgressId).then((viewed)=>this.viewed = viewed).catch(()=>this.viewed = false);
                                        this.animatingProgressId = null;
                                    }
                                    if (this.waitForFlashbang) {
                                        this.displayCharacter = "";
                                        this.displayText = "";
                                    } else this.startTypewriter();
                                }
                            },
                            quickgo () {
                                if (this.isGoing) { this.stopQuickGo(); this.__lastQuickPersist = 0; this.__quickPersist(); this.loadPage(this.readProgress); }
                                else this.startQuickGo();
                                this.contrlcenterShow = false;
                            },
                            startQuickGo () {
                                this.toTop();
                                this.stopAutoplay();
                                this.stopQuickBack();
                                this.isGoing = true;
                                this.__quickGen = (this.__quickGen || 0) + 1;
                                this.quickPageStep = 0;
                                this.quickNavigationCache = {};
                                this.quickNavigationQueue = [];
                                this.quickSpeed = 150;
                                this.scheduleNextQuickPage();
                            },
                            stopQuickGo () {
                                this.isGoing = false;
                                this.__quickGen = (this.__quickGen || 0) + 1;
                                if (this.goTimer) clearTimeout(this.goTimer);
                            },
                            scheduleNextQuickPage () {
                                if (!this.isGoing) return;
                                if (this.goTimer) clearTimeout(this.goTimer);
                                this.goTimer = setTimeout(()=>{
                                    if (this.isGoing) this.nextQuickPage();
                                }, this.quickSpeed);
                            },
                            async nextQuickPage () {
                                var __gen = this.__quickGen;
                                if (this.isTyping) {
                                    if (this.skipOnlyRead && !await this.isPageRead(this.readProgress)) { this.stopQuickGo(); this.loadPage(this.readProgress); return; }
                                    this.skipTyping();
                                }
                                for (var __qs = 0; __qs < 3; __qs++) {
                                    if (!this.skipOnlyRead) this.__markReadFast(this.readProgress);
                                    const endText = this.checkEndPage(this.readProgress);
                                    if (endText) return void this.triggerEndSequence(endText);
                                    const hiddenJump = this.checkHiddenPage(this.readProgress);
                                    if (hiddenJump !== this.readProgress) { this.readProgress = hiddenJump; break; }
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'next');
                                    if (null != specialJump) { this.readProgress = this.applyHSkip(specialJump); break; }
                                    if (this.choose) break;
                                    this.readProgress++; this.readProgress = this.applyHSkip(this.readProgress);
                                    if (this.skipOnlyRead && !await this.isPageRead(this.readProgress)) { this.stopQuickGo(); this.loadPage(this.readProgress); return; }
                                }
                                if (this.choose) { this.stopQuickGo(); return; }
                                await this.saveOnBlockTransition(this.readProgress);
                                if (__gen !== this.__quickGen || !this.isGoing) return;
                                await this.loadQuickPage(this.readProgress);
                                if (__gen !== this.__quickGen || !this.isGoing) return;
                                this.__quickPersist();
                                this.scheduleNextQuickPage();
                            },
                            __markReadFast (progressId) {
                                try {
                                    const blockIndex = this.getBlockIndex(progressId);
                                    const offset = this.getBlockOffset(progressId);
                                    if (!this.readBlocks[blockIndex]) { this.markPageAsRead(progressId); return; }
                                    if (!this.readBlocks[blockIndex][offset]) {
                                        this.readBlocks[blockIndex][offset] = true;
                                        this.readCount++;
                                        this.markBlockForSave(blockIndex);
                                        if (0 === offset % 50) { this.preloadAdjacentBlocks(progressId); this.smartCleanBlocks(progressId); }
                                    }
                                } catch (e) {}
                            },
                            __quickPersist () {
                                var now = Date.now();
                                if (this.__lastQuickPersist && now - this.__lastQuickPersist < 10000) return;
                                this.__lastQuickPersist = now;
                                try { this.savePendingBlocks(); } catch (e) {}
                                try { this.saveProgressToStorage(); } catch (e) {}
                                var __qpSelf = this;
                                setTimeout(function () { try { if (!__qpSelf.__destroyed && !__qpSelf.__exiting) __qpSelf.saveReadCount(true); } catch (e) {} }, 400);
                            },
                            quickback () {
                                if (this.isBacking) { this.stopQuickBack(); this.__lastQuickPersist = 0; this.__quickPersist(); this.loadPage(this.readProgress); }
                                else this.startQuickBack();
                                this.contrlcenterShow = false;
                            },
                            startQuickBack () {
                                this.toTop();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.isBacking = true;
                                this.__quickGen = (this.__quickGen || 0) + 1;
                                this.quickPageStep = 0;
                                this.quickNavigationCache = {};
                                this.quickNavigationQueue = [];
                                this.quickSpeed = 150;
                                this.scheduleLastQuickPage();
                            },
                            stopQuickBack () {
                                this.isBacking = false;
                                this.__quickGen = (this.__quickGen || 0) + 1;
                                if (this.backTimer) clearTimeout(this.backTimer);
                            },
                            scheduleLastQuickPage () {
                                if (!this.isBacking) return;
                                if (this.backTimer) clearTimeout(this.backTimer);
                                this.backTimer = setTimeout(()=>{
                                    if (this.isBacking) this.lastQuickPage();
                                }, this.quickSpeed);
                            },
                            async lastQuickPage () {
                                var __gen = this.__quickGen;
                                for (var __qb = 0; __qb < 3; __qb++) {
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'back');
                                    if (null != specialJump) {
                                        if (specialJump !== this.readProgress) this.readProgress = this.applyHSkip(specialJump);
                                        break;
                                    }
                                    if (this.readProgress > 1) this.readProgress--;
                                    else break;
                                }
                                await this.saveOnBlockTransition(this.readProgress);
                                if (__gen !== this.__quickGen || !this.isBacking) return;
                                await this.loadQuickPage(this.readProgress);
                                if (__gen !== this.__quickGen || !this.isBacking) return;
                                this.__quickPersist();
                                if (this.readProgress > 1) this.scheduleLastQuickPage();
                                else this.stopQuickBack();
                            },
                            async loadQuickPage (progressId) {
                                if (this.isLoadingScript) return;
                                this.isLoadingScript = true;
                                try {
                                    if (this.quickNavigationCache[progressId]) {
                                        this.applyQuickPageScript(this.quickNavigationCache[progressId], progressId);
                                        this.isLoadingScript = false;
                                        return;
                                    }
                                    const endText = this.checkEndPage(progressId);
                                    if (endText) {
                                        this.triggerEndSequence(endText);
                                        this.isLoadingScript = false;
                                        return;
                                    }
                                    if (!this.gameEngine || !this.isGameEngineLoaded) {
                                        this.gameEngine = new _gameEngine.default();
                                        const loadSuccess = await this.gameEngine.loadGameScript();
                                        this.isGameEngineLoaded = loadSuccess;
                                        if (!loadSuccess) {
                                            this.displayText = "脚本加载失败，请重新启动应用";
                                            this.isLoadingScript = false;
                                            return;
                                        }
                                    }
                                    const script = await this.gameEngine.getScript(progressId);
                                    if (script) {
                                        this.cachePageScript(progressId, script);
                                        this.applyQuickPageScript(script, progressId);
                                    } else {
                                        this.contect = "加载失败，请检查脚本文件";
                                        this.displayText = this.contect;
                                    }
                                } catch (error) {
                                    this.contect = "加载页面失败";
                                    this.displayText = this.contect;
                                } finally{
                                    this.isLoadingScript = false;
                                }
                            },
                            cachePageScript (progressId, script) {
                                const cacheKeys = Object.keys(this.quickNavigationCache);
                                if (cacheKeys.length >= this.quickCacheSize) {
                                    const oldestKey = this.quickNavigationQueue.shift();
                                    if (oldestKey) delete this.quickNavigationCache[oldestKey];
                                }
                                this.quickNavigationCache[progressId] = script;
                                const index = this.quickNavigationQueue.indexOf(progressId);
                                if (index > -1) this.quickNavigationQueue.splice(index, 1);
                                this.quickNavigationQueue.push(progressId);
                            },
                            applyQuickPageScript (script, progressId) {
                                // 快进轻渲染：非选项页每 5 页才换图，其余只换文字（省解码）；选项页一定全渲染
                                if ((this.isGoing || this.isBacking) && !script.co) {
                                    this.quickPageStep++;
                                    if (0 !== this.quickPageStep % 8) {
                                        this.character = this.applyPlayerNameToSpeaker(script.speaker || "");
                                        const parsed = this.parseTextFontSize(this.applyPlayerName(script.text || ""));
                                        this.contect = parsed.text;
                                        this.currentTextFontSize = parsed.fontSize;
                                        this.setChoiceData(script, progressId);
                                        this.displayCharacter = this.character;
                                        this.displayText = this.contect;
                                        this.isTyping = false;
                                        this.currentPageId = progressId;
                                        return;
                                    }
                                }
                                const characterScaleClass = this.getCharacterScaleClass(script.z);
                                const backgroundScaleClass = this.getBackgroundScaleClass(script.z);
                                this.updateImageIfNeeded('currentBackground', script.background || "", 'background');
                                if (this.currentBackgroundScaleClass !== backgroundScaleClass) this.currentBackgroundScaleClass = backgroundScaleClass;
                                this.updateImageIfNeeded('cgimg', script.cg || "", 'cg');
                                this.updateImageIfNeeded('characterimg', script.character || "", 'character');
                                this.updateImageIfNeeded('characterfaceimg', script.characterFace || "", 'character');
                                if (this.currentCharacterScaleClass !== characterScaleClass) this.currentCharacterScaleClass = characterScaleClass;
                                this.character = this.applyPlayerNameToSpeaker(script.speaker || "");
                                const parsed = this.parseTextFontSize(this.applyPlayerName(script.text || ""));
                                this.contect = parsed.text;
                                this.isHeroineView = this.isHeroineViewPage(script.speaker || "", script.text || "");
                                this.currentTextFontSize = parsed.fontSize;
                                this.setChoiceData(script, progressId);
                                if (!this.isGoing && !this.isBacking) this.isPageRead(progressId).then((viewed)=>this.viewed = viewed).catch(()=>this.viewed = false);
                                this.displayCharacter = this.character;
                                this.displayText = this.contect;
                                this.isTyping = false;
                                this.currentPageId = progressId;
                                if (this.choose) {
                                    this.stopQuickGo();
                                    this.stopQuickBack();
                                }
                            },
                            async choose1c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 1);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.choose1To;
                                await this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose2c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 2);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.choose2To;
                                await this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose3c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 3);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.choose3To;
                                await this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose4c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 4);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.choose4To;
                                await this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose5c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 5);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.choose5To;
                                await this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            autoplay () {
                                this.isAutoing ? this.stopAutoplay() : this.startAutoplay();
                                this.contrlcenterShow = false;
                            },
                            startAutoplay () {
                                this.stopQuickGo();
                                this.stopQuickBack();
                                this.isAutoing = true;
                                if (this.isTyping) return;
                                this.scheduleNextPage();
                            },
                            stopAutoplay () {
                                this.isAutoing = false;
                                this.perfCancel('autoplay');
                                this.autoPlayTimer = null;
                            },
                            scheduleNextPage () {
                                if (!this.isAutoing) return;
                                this.perfCancel('autoplay');
                                var delay = this.perfComputeAutoDelay(this.contect);
                                this.autoPlayTimer = this.perfTimeout(()=>{
                                    if (this.isAutoing) this.nextPage();
                                }, delay, 'autoplay');
                            },
                            onInit () {
                                this.gameEngine = new _gameEngine.default();
                                this.__instantOnce = true;
                                this.updateTime();
                                this.timeTimer = setInterval(()=>this.updateTime(), 1000); var __initSelf = this; setTimeout(function () { if (!__initSelf.__destroyed) { __initSelf.loadReadCount(); __initSelf.loadBookmarks(); } }, 2000);
                                this.currentBackgroundScaleClass = 'bg-scale-1';
                                this.currentCharacterScaleClass = 'character-scale-1';
                            },
                            onHide () {
                                this.cancelExitHold();
                                if (!this.__exiting) this.saveReadCount(true);
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                this.perfCancelAll();
                                this.isAnimating = false; this.showNextBackground = false; this.showNextCg = false; this.showNextCharacter = false; this.nextBackground = ""; this.nextCg = ""; this.nextCharacterImg = ""; this.nextCharacterFaceImg = ""; this.prefetchBg = ""; this.prefetchChar = ""; this.prefetchCg = ""; 
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                if (this.animationTimer) clearTimeout(this.animationTimer);
                                if (this.progressSaveTimer) clearTimeout(this.progressSaveTimer);
                                this.cleanupFlashbang();
                                if (this.__exiting) return;
                                if (this.readProgress && this.readProgress > 0) {
                                    try {
                                        _system3.default.set({
                                            key: 'readProgress',
                                            value: this.readProgress.toString()
                                        });
                                    } catch (e) {}
                                }
                                if (this.blockSaveTimer) clearTimeout(this.blockSaveTimer);
                                if (this.readBlocks[this.currentBlockIndex]) this.markBlockForSave(this.currentBlockIndex);
                                if (Object.keys(this.pendingSaves).length > 0) this.savePendingBlocks();
                                if (this.gameEngine && this.isGameEngineLoaded) {
                                    try {
                                        _system3.default.set({
                                            key: 'branchChoices',
                                            value: JSON.stringify(this.branchConfig.choices || {})
                                        });
                                    } catch (e) {}
                                }
                            },
                            onDestroy () {
                                this.__destroyed = true;
                                this.isAnimating = false; this.showNextBackground = false; this.showNextCg = false; this.showNextCharacter = false; this.nextBackground = ""; this.nextCg = ""; this.nextCharacterImg = ""; this.nextCharacterFaceImg = ""; this.prefetchBg = ""; this.prefetchChar = ""; this.prefetchCg = ""; 
                                if (this.blockSaveTimer) clearTimeout(this.blockSaveTimer);
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                if (this.autoPlayTimer) clearTimeout(this.autoPlayTimer);
                                if (this.timeTimer) clearInterval(this.timeTimer);
                                if (this.goTimer) clearTimeout(this.goTimer);
                                if (this.backTimer) clearTimeout(this.backTimer);
                                if (this.animationTimer) clearTimeout(this.animationTimer);
                                if (this.progressSaveTimer) clearTimeout(this.progressSaveTimer);
                                this.cleanupFlashbang();
                                this.readBlocks = {};
                                this.currentBlockIndex = 0;
                                this.pendingSaves = {};
                                this.quickNavigationCache = {};
                                this.quickNavigationQueue = [];
                                this.fontParseCache = {};
                                this.fontParseCacheOrder = [];
                                if (this.gameEngine) this.gameEngine.clearAll();
                            },
                            async onShow () {
                                this.__cgExistCache = {}; // 回到阅读页时重查 CG 存在性, 导入后即时生效
                                if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; var __cgTry = function (n) { if (__selfCg.__destroyed) return; if ((__selfCg.isGoing || __selfCg.isBacking) && n < 10) { setTimeout(function () { __cgTry(n + 1); }, 3000); return; } try { __selfCg.__initCgReceiver(); } catch (e) {} }; setTimeout(function () { __cgTry(0); }, 15000); }
                                try {
                                    var progress = await this.getReadProgress();
                                    this.readProgress = progress;
                                    this.currentPageId = progress;
                                    this.lastSavedProgress = progress;
                                    await this.loadChoiceRecords();
                                    await new Promise((resolve)=>{
                                        var __hsLeft = 2;
                                        var __hsFin = ()=>{ if (--__hsLeft <= 0) resolve(); };
                                        setTimeout(()=>{ __hsLeft = 0; resolve(); }, 800);
                                        try {
                                            _system3.default.get({
                                                key: 'hideSpritesSetting',
                                                success: (data)=>{ this.hideSprites = 'true' === data; if (this.gameEngine) this.gameEngine.hideSprites = this.hideSprites; __hsFin(); },
                                                fail: ()=>__hsFin()
                                            });
                                            _system3.default.get({
                                                key: 'skipHSetting',
                                                success: (data)=>{ this.skipH = 'true' === data; __hsFin(); },
                                                fail: ()=>__hsFin()
                                            });
                                        } catch (e) { __hsLeft = 0; resolve(); }
                                    });
                                    this.readProgress = this.applyHSkip(this.readProgress); this.currentPageId = this.readProgress;
                                    var __slotTry = (n)=>{ if (this.__destroyed) return; if ((this.isGoing || this.isBacking) && n < 10) { setTimeout(()=>__slotTry(n + 1), 2500); return; } this.loadSaveSlots(); }; setTimeout(()=>__slotTry(0), 12000);
                                    if (!this.gameEngine) this.gameEngine = new _gameEngine.default();
                                    if (this.hideSprites) this.gameEngine.hideSprites = true;
                                    if (!this.isGameEngineLoaded) {
                                        const loadSuccess = await this.gameEngine.loadGameScript(progress);
                                        this.isGameEngineLoaded = loadSuccess;
                                        if (!loadSuccess) this.displayText = "脚本加载失败";
                                    }
                                    if (this.isGameEngineLoaded) {
                                        if (this.__shownOnce) this.__instantOnce = true; else this.__shownOnce = true;
                                        this.__firstFrameStagger = true;
                                        this.loadPage(this.readProgress);
                                    }
                                    var __deferSelf = this;
                                    setTimeout(async function () {
                                        try {
                                            if (__deferSelf.__destroyed || __deferSelf.__exiting) return;
                                            await __deferSelf.loadAllSettings();
                                            if (__deferSelf.gameEngine) __deferSelf.gameEngine.hideSprites = __deferSelf.hideSprites;
                                            if (__deferSelf.__destroyed || __deferSelf.__exiting) return;
                                            await __deferSelf.loadReadPages();
                                            __deferSelf.viewed = await __deferSelf.isPageRead(__deferSelf.readProgress);
                                        } catch (e) {}
                                    }, 1500);
                                } catch (error) {
                                    console.error('onShow执行出错:', error);
                                }
                                this.setKeepScreenOn(this.screenAlwaysOn);
                                if (this.autoPlayOnEnter && !this.isAutoing && this.isGameEngineLoaded) this.startAutoplay();
                                this.applyShape();
                                this.checkWelcome();
                            },
                            applyShape () {
                                var shapeFromSize = function (w, h) {
                                    return { name: 'band', fontScale: 1.0 };
                                };
                                var self = this;
                                var setShape = function (w, h) {
                                    var s = shapeFromSize(w, h);
                                    self.shapeFontScale = s.fontScale;
                                    self.shapeName = s.name;
                                };
                                try {
                                    var g = __webpack_require__.g;
                                    if (g && g.__shape) setShape(g.__shape.w, g.__shape.h);
                                } catch (err) {}
                                try {
                                    if (_system5.default && _system5.default.getInfo) _system5.default.getInfo({
                                        success: function (info) {
                                            var w = info && info.screenWidth || 336;
                                            var h = info && info.screenHeight || 480;
                                            setShape(w, h);
                                            try {
                                                var s = shapeFromSize(w, h);
                                                __webpack_require__.g.__shape = {
                                                    name: s.name,
                                                    w: w,
                                                    h: h,
                                                    fontScale: s.fontScale
                                                };
                                            } catch (err) {}
                                        },
                                        fail: function () {}
                                    });
                                } catch (err) {}
                            },
                            perfInit () {
                                if (!this.perf) this.perf = {
                                    timers: {},
                                    intervals: {},
                                    frameTimes: [],
                                    lastTick: 0,
                                    fps: 0,
                                    slow: false,
                                    typePause: 0
                                };
                            },
                            perfTimeout (fn, ms, tag) {
                                this.perfInit();
                                var self = this;
                                var id = setTimeout(()=>{
                                    delete self.perf.timers[tag];
                                    fn();
                                }, ms);
                                this.perf.timers[tag] = id;
                                return id;
                            },
                            perfInterval (fn, ms, tag) {
                                this.perfInit();
                                var id = setInterval(fn, ms);
                                this.perf.intervals[tag] = id;
                                return id;
                            },
                            perfCancel (tag) {
                                if (!this.perf) return;
                                if (this.perf.timers[tag]) {
                                    clearTimeout(this.perf.timers[tag]);
                                    delete this.perf.timers[tag];
                                }
                                if (this.perf.intervals[tag]) {
                                    clearInterval(this.perf.intervals[tag]);
                                    delete this.perf.intervals[tag];
                                }
                            },
                            perfCancelAll () {
                                if (!this.perf) return;
                                var self = this;
                                Object.keys(this.perf.timers).forEach((k)=>{
                                    clearTimeout(self.perf.timers[k]);
                                });
                                Object.keys(this.perf.intervals).forEach((k)=>{
                                    clearInterval(self.perf.intervals[k]);
                                });
                                this.perf.timers = {};
                                this.perf.intervals = {};
                            },
                            perfSample () {
                                this.perfInit();
                                var now = Date.now();
                                if (this.perf.lastTick) {
                                    var dt = now - this.perf.lastTick;
                                    if (dt > 0 && dt < 1000) {
                                        this.perf.frameTimes.push(dt);
                                        if (this.perf.frameTimes.length > 30) this.perf.frameTimes.shift();
                                        var avg = this.perf.frameTimes.reduce((a, b)=>a + b, 0) / this.perf.frameTimes.length;
                                        this.perf.fps = Math.round(1000 / avg);
                                        this.perf.slow = this.perf.fps > 0 && this.perf.fps < 30;
                                    }
                                }
                                this.perf.lastTick = now;
                            },
                            perfIsIdle () {
                                return !this.isAnimating && !this.isTyping;
                            },
                            perfComputeAutoDelay (text) {
                                if (!this.smartTiming) return this.autoPlayDelay;
                                var t = text || '';
                                var len = t.length;
                                var lenExtra = Math.max(0, len - 10) * 55;
                                if (lenExtra > 2500) lenExtra = 2500;
                                var strong = (t.match(/[。！？…]/g) || []).length;
                                var weak = (t.match(/[，、；：]/g) || []).length;
                                var punct = Math.min(strong, 3) * 350 + Math.min(weak, 4) * 120;
                                var d = this.autoPlayDelay + lenExtra + punct;
                                if (!Number.isFinite(d)) d = 2000;
                                if (d < 800) d = 800;
                                if (d > 8000) d = 8000;
                                return d;
                            },
                            perfPunctPause (ch) {
                                if (!this.smartTiming || !ch) return 0;
                                if ('。！？…'.indexOf(ch) >= 0) return 2;
                                if ('，、；：'.indexOf(ch) >= 0) return 1;
                                return 0;
                            },
                            async perfPrefetchNext (progressId, retry) {
                                return;
                                if (!this.perfIsIdle()) {
                                    if ((retry || 0) < 3) this.perfTimeout(()=>this.perfPrefetchNext(progressId, (retry || 0) + 1), 600, 'prefetch-retry');
                                    return;
                                }
                                try {
                                    var next = await this.gameEngine.getScript(progressId + 1);
                                    if (!next) return;
                                    var assets = [];
                                    if (next.background && next.background !== this.currentBackground) assets.push({
                                        url: next.background,
                                        type: 'background',
                                        field: 'prefetchBg'
                                    });
                                    if (next.character && next.character !== this.characterimg) assets.push({
                                        url: next.character,
                                        type: 'character',
                                        field: 'prefetchChar'
                                    });
                                    if (this.perf.slow) assets = assets.slice(0, 1);
                                    assets.forEach((a)=>{
                                        this[a.field] = a.url;
                                    });
                                } catch (e) {}
                            },
                            onPrefetchLoad (url) {},
                            onPrefetchError (url) {},
                            async loadAllSettings () {
                                return new Promise((resolve)=>{
                                    const settings = [
                                        {
                                            key: 'textSpeedSetting',
                                            prop: 'textSpeed',
                                            type: 'number'
                                        },
                                        {
                                            key: 'fontSizeSetting',
                                            prop: 'fontSize',
                                            type: 'number'
                                        },
                                        {
                                            key: 'unreadColorSetting',
                                            prop: 'unreadColor',
                                            type: 'string'
                                        },
                                        {
                                            key: 'readColorSetting',
                                            prop: 'readColor',
                                            type: 'string'
                                        },
                                        {
                                            key: 'screenAlwaysOnSetting',
                                            prop: 'screenAlwaysOn',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'boldTextSetting',
                                            prop: 'boldText',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'skipOnlyReadSetting',
                                            prop: 'skipOnlyRead',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'skipHSetting',
                                            prop: 'skipH',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'hideSpritesSetting',
                                            prop: 'hideSprites',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'playerNameSetting',
                                            prop: 'playerName',
                                            type: 'string'
                                        },
                                        {
                                            key: 'autoPlayDelaySetting',
                                            prop: 'autoPlayDelay',
                                            type: 'number'
                                        },
                                        {
                                            key: 'quickModeSetting',
                                            prop: 'quickMode',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'animEnabledSetting',
                                            prop: 'animEnabled',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'autoPlayOnEnterSetting',
                                            prop: 'autoPlayOnEnter',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'quickSpeedSetting',
                                            prop: 'quickSpeed',
                                            type: 'number'
                                        },
                                        {
                                            key: 'dialogDimSetting',
                                            prop: 'dialogDim',
                                            type: 'number'
                                        },
                                        {
                                            key: 'smartPreloadSetting',
                                            prop: 'smartPreload',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'smartTimingSetting',
                                            prop: 'smartTiming',
                                            type: 'boolean'
                                        }
                                    ];
                                    let done = false;
                                    const fin = ()=>{ if (!done) { done = true; resolve(); } };
                                    setTimeout(fin, 1200);
                                    let idx = 0;
                                    const nextBatch = ()=>{
                                        if (done || idx >= settings.length) { fin(); return; }
                                        const batch = settings.slice(idx, idx + 4);
                                        idx += 4;
                                        let left = batch.length;
                                        batch.forEach(({ key, prop, type })=>{
                                            try {
                                                _system3.default.get({
                                                    key,
                                                    success: (data)=>{
                                                        if (null != data) if ('number' === type) { const __nv = Number(data); if (Number.isFinite(__nv)) this[prop] = __nv; }
                                                        else if ('boolean' === type) this[prop] = 'true' === data;
                                                        else this[prop] = data;
                                                        left--;
                                                        if (left <= 0) nextBatch();
                                                    },
                                                    fail: ()=>{
                                                        left--;
                                                        if (left <= 0) nextBatch();
                                                    }
                                                });
                                            } catch (e) {
                                                left--;
                                                if (left <= 0) nextBatch();
                                            }
                                        });
                                    };
                                    nextBatch();
                                });
                            },
                            async loadSaveSlots () {
                                try {
                                    const saveSlotsData = await new Promise((resolve)=>{
                                        _system3.default.get({
                                            key: 'saveSlots',
                                            success: (data)=>{
                                                try {
                                                    resolve(JSON.parse(data));
                                                } catch (e) {
                                                    resolve(null);
                                                }
                                            },
                                            fail: ()=>resolve(null)
                                        });
                                    });
                                    if (saveSlotsData && Array.isArray(saveSlotsData)) this.saveSlots = saveSlotsData;
                                    const loadPromises = [];
                                    for(let i = 0; i < this.saveSlots.length; i++)loadPromises.push(new Promise((resolve)=>{
                                        _system3.default.get({
                                            key: `p${i + 1}`,
                                            success: (data)=>{
                                                const progress = Number(data) || 1;
                                                this.saveSlots[i].progress = progress;
                                                this.saveSlots[i].text = 1 === progress ? "空" : `进度${progress}`;
                                                resolve(true);
                                            },
                                            fail: ()=>{
                                                this.saveSlots[i].progress = 1;
                                                this.saveSlots[i].text = "空";
                                                resolve(false);
                                            }
                                        });
                                    }));
                                    await Promise.all(loadPromises);
                                } catch (error) {
                                    console.error('加载存档时出错:', error);
                                }
                            },
                            saveSlotsConfig () {
                                const slotsToSave = this.saveSlots.map((slot)=>({
                                        id: slot.id,
                                        text: slot.text,
                                        progress: slot.progress
                                    }));
                                _system3.default.set({
                                    key: 'saveSlots',
                                    value: JSON.stringify(slotsToSave)
                                });
                            },
                            addSaveSlot () {
                                if (this.saveSlots.length >= this.maxSaveSlots) return void _system.default.showToast({
                                    message: `已达到最大存档位数量(${this.maxSaveSlots})`,
                                    duration: 2000
                                });
                                const newSlotId = this.saveSlots.length + 1;
                                this.saveSlots.push({
                                    id: newSlotId,
                                    text: "空",
                                    progress: 1
                                });
                                this.saveSlotsConfig();
                                _system.default.showToast({
                                    message: `已添加存档位${newSlotId}`,
                                    duration: 2000
                                });
                            },
                            saveToSlot (slotIndex) {
                                if (slotIndex > this.saveSlots.length) return void _system.default.showToast({
                                    message: '存档位不存在',
                                    duration: 2000
                                });
                                const slot = this.saveSlots[slotIndex - 1];
                                _system3.default.set({
                                    key: `p${slotIndex}`,
                                    value: this.readProgress.toString(),
                                    success: ()=>{
                                        slot.progress = this.readProgress;
                                        slot.text = `进度${this.readProgress}`;
                                        this.saveSlots = [
                                            ...this.saveSlots
                                        ];
                                        _system.default.showToast({
                                            message: '保存成功',
                                            duration: 2000
                                        });
                                    },
                                    fail: ()=>_system.default.showToast({
                                            message: '保存失败',
                                            duration: 2000
                                        })
                                });
                            },
                            async deleteSlot (slotIndex) {
                                if (slotIndex <= 0 || slotIndex > this.saveSlots.length) return void _system.default.showToast({
                                    message: '存档位不存在',
                                    duration: 1000
                                });
                                const totalSlots = this.saveSlots.length;
                                const allSlotData = {};
                                for(let i = 1; i <= totalSlots; i++)allSlotData[i] = await new Promise((resolve)=>_system3.default.get({
                                        key: `p${i}`,
                                        success: resolve,
                                        fail: ()=>resolve(null)
                                    }));
                                for(let i = 1; i <= totalSlots; i++)await new Promise((resolve)=>_system3.default.delete({
                                        key: `p${i}`,
                                        success: resolve,
                                        fail: resolve
                                    }));
                                let newSlotNum = 1;
                                for(let oldSlotNum = 1; oldSlotNum <= totalSlots; oldSlotNum++)if (oldSlotNum !== slotIndex && allSlotData[oldSlotNum]) {
                                    await new Promise((resolve)=>_system3.default.set({
                                            key: `p${newSlotNum}`,
                                            value: allSlotData[oldSlotNum],
                                            success: resolve,
                                            fail: resolve
                                        }));
                                    newSlotNum++;
                                }
                                this.saveSlots.splice(slotIndex - 1, 1);
                                for(let i = 0; i < this.saveSlots.length; i++){
                                    const slotNum = i + 1;
                                    this.saveSlots[i].id = slotNum;
                                    await new Promise((resolve)=>_system3.default.get({
                                            key: `p${slotNum}`,
                                            success: (data)=>{
                                                if (data) {
                                                    const progress = Number(data);
                                                    this.saveSlots[i].progress = progress;
                                                    this.saveSlots[i].text = `进度${progress}`;
                                                } else {
                                                    this.saveSlots[i].progress = 1;
                                                    this.saveSlots[i].text = "空";
                                                }
                                                resolve();
                                            },
                                            fail: ()=>{
                                                this.saveSlots[i].progress = 1;
                                                this.saveSlots[i].text = "空";
                                                resolve();
                                            }
                                        }));
                                }
                                this.saveSlots = [
                                    ...this.saveSlots
                                ];
                                this.saveSlotsConfig();
                                _system.default.showToast({
                                    message: `存档位${slotIndex}已删除`,
                                    duration: 1500
                                });
                            },
                            async reloadAllSaveSlots () {
                                const promises = [];
                                for(let i = 0; i < this.saveSlots.length; i++){
                                    const promise = new Promise((resolve)=>{
                                        const slotIndex = i + 1;
                                        _system3.default.get({
                                            key: `p${slotIndex}`,
                                            success: (data)=>{
                                                if (data) {
                                                    const progress = Number(data);
                                                    this.saveSlots[i].progress = progress;
                                                    this.saveSlots[i].text = `进度${progress}`;
                                                } else {
                                                    this.saveSlots[i].progress = 1;
                                                    this.saveSlots[i].text = "空";
                                                }
                                                resolve(true);
                                            },
                                            fail: ()=>{
                                                this.saveSlots[i].progress = 1;
                                                this.saveSlots[i].text = "空";
                                                resolve(true);
                                            }
                                        });
                                    });
                                    promises.push(promise);
                                }
                                await Promise.all(promises);
                                this.saveSlots = [
                                    ...this.saveSlots
                                ];
                                return true;
                            },
                            quickSave () {
                                this.saveToSlot(1);
                                this.contrlcenterShow = false;
                            },
                            loadSlot (slotIndex) {
                                this.pageloading();
                                _system3.default.get({
                                    key: `p${slotIndex}`,
                                    success: async (data)=>{
                                        const savedProgress = Number(data) || 1;
                                        await this.handleBlockChange(savedProgress);
                                        this.readProgress = savedProgress;
                                        this.loadPage(this.readProgress);
                                        this.loadShow = false;
                                        this.contrlcenterShow = false;
                                        this.stopAutoplay();
                                        this.stopQuickGo();
                                        this.stopQuickBack();
                                    },
                                    fail: ()=>_system.default.showToast({
                                            message: '加载失败',
                                            duration: 2000
                                        })
                                });
                            },
                            loadStart (slotIndex) {
                                this.loadSlot(slotIndex);
                                this.contrlcenterShow = false;
                            },
                            async handleBlockChange (newPageId) {
                                const newBlockIndex = this.getBlockIndex(newPageId);
                                const oldBlockIndex = this.currentBlockIndex;
                                if (newBlockIndex !== oldBlockIndex) {
                                    if (Object.keys(this.pendingSaves).length > 0) await this.savePendingBlocks();
                                    await this.loadBlock(newBlockIndex);
                                    this.currentBlockIndex = newBlockIndex;
                                    this.preloadAdjacentBlocks(newPageId);
                                    this.smartCleanBlocks(newPageId);
                                }
                            },
                            saveProgressToStorage () {
                                if (this.readProgress !== this.lastSavedProgress) {
                                    this.lastSavedProgress = this.readProgress;
                                    _system3.default.set({
                                        key: 'readProgress',
                                        value: this.readProgress.toString()
                                    });
                                }
                            },
                            async loadPage (progressId) {
                                if (this.__destroyed || this.__exiting) return;
                                if (this.isLoadingScript) return;
                                this.isLoadingScript = true;
                                var __loadGap = this.__lastLoadAt ? Date.now() - this.__lastLoadAt : 99999;
                                this.__lastLoadAt = Date.now();
                                try {
                                    const endText = this.checkEndPage(progressId);
                                    if (endText) ;
                                    if (!this.gameEngine || !this.isGameEngineLoaded) {
                                        this.gameEngine = new _gameEngine.default();
                                        const loadSuccess = await this.gameEngine.loadGameScript();
                                        this.isGameEngineLoaded = loadSuccess;
                                        if (!loadSuccess) {
                                            this.displayText = "脚本加载失败，请重新启动应用";
                                            this.isLoadingScript = false;
                                            return;
                                        }
                                    }
                                    const script = await this.gameEngine.getScript(progressId);
                                    if (this.__destroyed || this.__exiting) return;
                                    if (!script) {
                                        this.contect = "加载失败，请检查脚本文件";
                                        this.displayText = this.contect;
                                        this.displayCharacter = "系统";
                                        this.isLoadingScript = false;
                                        return;
                                    }
                                    const characterScaleClass = this.getCharacterScaleClass(script.z);
                                    const backgroundScaleClass = this.getBackgroundScaleClass(script.z);
                                    const newBackground = script.background || "";
                                    const newCharacter = this.applyPlayerNameToSpeaker(script.speaker || "");
                                    const newContect = this.applyPlayerName(script.text || "");
                                    this.isHeroineView = this.isHeroineViewPage(script.speaker || "", script.text || "");
                                    const newCg = script.cg || "";
                                    const newCharacterImg = script.character || "";
                                    const newCharacterFaceImg = script.characterFace || "";
                                    const parsed = this.parseTextFontSize(newContect);
                                    const actualContect = parsed.text;
                                    const textFontSize = parsed.fontSize;
                                    const shouldAnimate = !this.__firstFrameStagger && !this.quickMode && __loadGap >= 900 && newBackground && newBackground !== this.currentBackground;
                                    if (shouldAnimate) {
                                        this.startBackgroundAnimation(newBackground, newCg, newCharacterImg, newCharacterFaceImg, newCharacter, actualContect, progressId, characterScaleClass, backgroundScaleClass, textFontSize);
                                        this.setChoiceData(script, progressId);
                                        this.currentPageId = progressId;
                                        if (this.flashbangPages.includes(progressId)) {
                                            this.waitForFlashbang = true;
                                            this.displayCharacter = "";
                                            this.displayText = "";
                                        }
                                    } else {
                                        this.updateImageIfNeeded('currentBackground', newBackground, 'background');
                                        if (this.currentBackgroundScaleClass !== backgroundScaleClass) this.currentBackgroundScaleClass = backgroundScaleClass;
                                        if (this.currentCharacterScaleClass !== characterScaleClass) this.currentCharacterScaleClass = characterScaleClass;
                                        this.character = newCharacter;
                                        this.contect = actualContect;
                                        this.currentTextFontSize = textFontSize;
                                        this.setChoiceData(script, progressId);
                                        this.displayCharacter = this.character;
                                        this.currentPageId = progressId;
                                        if (this.__firstFrameStagger) {
                                            this.__firstFrameStagger = false;
                                            this.displayText = actualContect;
                                            this.isTyping = false;
                                            var __ffSelf = this;
                                            setTimeout(function () {
                                                try {
                                                    if (__ffSelf.__destroyed || __ffSelf.__exiting) return;
                                                    if (__ffSelf.currentPageId !== progressId) return;
                                                    __ffSelf.updateImageIfNeeded('cgimg', newCg, 'cg');
                                                    __ffSelf.updateImageIfNeeded('characterimg', newCharacterImg, 'character');
                                                    __ffSelf.updateImageIfNeeded('characterfaceimg', newCharacterFaceImg, 'character');
                                                } catch (e) {}
                                            }, 400);
                                        } else {
                                            this.updateImageIfNeeded('cgimg', newCg, 'cg');
                                            this.updateImageIfNeeded('characterimg', newCharacterImg, 'character');
                                            this.updateImageIfNeeded('characterfaceimg', newCharacterFaceImg, 'character');
                                            this.isPageRead(progressId).then((viewed)=>this.viewed = viewed).catch(()=>this.viewed = false);
                                            if (this.flashbangPages.includes(progressId)) {
                                                this.waitForFlashbang = true;
                                                this.displayCharacter = "";
                                                this.displayText = "";
                                            } else this.startTypewriter();
                                        }
                                        this.perfPrefetchNext(progressId);
                                    }
                                    if (!this.isEnding && this.flashbangPages.includes(progressId)) {
                                        const delay = shouldAnimate ? 650 : 80;
                                        setTimeout(()=>{
                                            this.triggerFlashbang();
                                        }, delay);
                                    }
                                    this.recordHistory(progressId, script);
                                } catch (error) {
                                    console.error('加载页面失败:', error);
                                    this.contect = "加载页面失败，请稍后重试";
                                    this.displayText = this.contect;
                                    this.displayCharacter = "系统";
                                } finally{
                                    this.isLoadingScript = false;
                                }
                            },
                            setChoiceData (script, progressId) {
                                this.choose = script.choose || false;
                                this.choose1 = script.choose1 || "";
                                this.choose2 = script.choose2 || "";
                                this.choose3 = script.choose3 || "";
                                this.choose4 = script.choose4 || "";
                                this.choose5 = script.choose5 || "";
                                this.choose1To = script.choose1To || progressId;
                                this.choose2To = script.choose2To || progressId;
                                this.choose3To = script.choose3To || progressId;
                                this.choose4To = script.choose4To || progressId;
                                this.choose5To = script.choose5To || progressId;
                                this.choose1Visible = Boolean((this.choose1 || "").toString().trim());
                                this.choose2Visible = Boolean((this.choose2 || "").toString().trim());
                                this.choose3Visible = Boolean((this.choose3 || "").toString().trim());
                                this.choose4Visible = Boolean((this.choose4 || "").toString().trim());
                                this.choose5Visible = Boolean((this.choose5 || "").toString().trim());
                                this.choose = Boolean(this.choose && (this.choose1Visible || this.choose2Visible || this.choose3Visible || this.choose4Visible || this.choose5Visible));
                                if (this.choose) this.setChooseColors(progressId);
                            },
                            startTypewriter () {
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                if (this.quickMode) {
                                    this.displayText = this.contect;
                                    this.currentTextIndex = this.contect.length;
                                    this.isTyping = false;
                                    if (this.isAutoing) this.scheduleNextPage();
                                    return;
                                }
                                this.displayText = "";
                                this.currentTextIndex = 0;
                                this.isTyping = true;
                                this.perfInit();
                                this.perf.typePause = 0;
                                const __spd = Number.isFinite(this.textSpeed) && this.textSpeed > 0 ? this.textSpeed : 25;
                                const __tick = Math.max(30, __spd * 2);
                                const __step = Math.max(1, Math.round(__tick / Math.max(1, __spd))) * 3;
                                this.typewriterTimer = this.perfInterval(()=>{
                                    if (this.perf.typePause > 0) {
                                        this.perf.typePause--;
                                        return;
                                    }
                                    if (this.currentTextIndex < this.contect.length) {
                                        const __n = Math.min(this.contect.length, this.currentTextIndex + __step);
                                        this.displayText = this.contect.slice(0, __n);
                                        this.currentTextIndex = __n;
                                        var __lastCh = this.contect[this.currentTextIndex - 1];
                                        var __pause = this.perfPunctPause(__lastCh);
                                        if (__pause > 0) this.perf.typePause = __pause;
                                        if (this.currentTextIndex % 60 === 0 || this.currentTextIndex === this.contect.length) {
                                            const now = Date.now();
                                            if (now - this.lastScrollTime > this.scrollThrottleDelay) {
                                                this.$element('Scroll').scrollTo({
                                                    top: 9999
                                                });
                                                this.lastScrollTime = now;
                                            }
                                        }
                                    } else {
                                        this.isTyping = false;
                                        clearInterval(this.typewriterTimer);
                                        const now = Date.now();
                                        if (now - this.lastScrollTime > this.scrollThrottleDelay) {
                                            this.$element('Scroll').scrollTo({
                                                top: 9999
                                            });
                                            this.lastScrollTime = now;
                                        }
                                        if (this.isAutoing) this.scheduleNextPage();
                                    }
                                }, __tick, 'typewriter');
                            },
                            skipTyping () {
                                if (this.skipOnlyRead) this.isPageRead(this.readProgress).then((viewed)=>{
                                    if (viewed) this.completeSkipTyping();
                                }).catch(()=>this.completeSkipTyping());
                                else this.completeSkipTyping();
                            },
                            completeSkipTyping () {
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                this.displayText = this.contect;
                                this.isTyping = false;
                                const now = Date.now();
                                if (now - this.lastScrollTime > this.scrollThrottleDelay) {
                                    this.$element('Scroll').scrollTo({
                                        top: 9999
                                    });
                                    this.lastScrollTime = now;
                                }
                            },
                            triggerEndSequence (text) {
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                this.isTyping = false;
                                this.isEnding = true;
                                this.endText = text;
                                this.endAnimationDone = false;
                                this.choose = false;
                                this.hideText = true;
                                this.pageShow = true;
                                this.startBackgroundAnimation('/common/bcgi/画面_白.jpg', '', '', '', '', null, '', 'bg-scale-1', this.fontSize);
                            },
                            endClickReturn () {
                                this.indexRoute();
                            },
                            playPage () {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                if (this.isEnding && this.endAnimationDone) return;
                                if (this.isFlashActive) return;
                                if (false === this.pageShow) this.pageShow = !this.pageShow;
                            },
                            async nextPage () {
                                // v1.0.21 连点防重入: 推进未完成期间的点按一律合并忽略;
                                // 两次有效推进间隔 <200ms 的连点同样合并。旧实现 nextPage
                                // 自身无锁, markPageAsRead/saveOnBlockTransition 的 await
                                // 窗口内 isLoadingScript 尚未置位, 第二下点按能整段重入,
                                // 与第一下并发跑存档写入与整屏换图 (详见构建报告)。
                                var __now = Date.now();
                                if (this.__advBusy) return;
                                if (this.__advLastAt && __now - this.__advLastAt < 200) return;
                                if (this.isTyping) return;
                                if (this.isAnimating) {
                                    // 点按打断转场：立刻显示新画面，不吞点按
                                    this.__advLastAt = __now;
                                    if (this.animationTimer) clearTimeout(this.animationTimer);
                                    this.perfCancel('anim');
                                    this.perfPrefetchNext(this.animatingProgressId || this.currentPageId);
                                    this.finishAnimation();
                                    return;
                                }
                                if (this.isGoing || this.isBacking || this.isLoadingScript) return;
                                if (this.isFlashActive) return;
                                if (true === this.choose) return void this.stopAutoplay();
                                this.__advBusy = true;
                                this.__advLastAt = __now;
                                try {
                                    const endText = this.checkEndPage(this.readProgress);
                                    if (endText) return void this.triggerEndSequence(endText);
                                    if (this.branchConfig.hiddenPages[this.readProgress]) {
                                        const targetId = this.branchConfig.hiddenPages[this.readProgress](this.branchConfig.choices);
                                        if (targetId !== this.readProgress) {
                                            await this.markPageAsRead(this.readProgress);
                                            this.readProgress = this.applyHSkip(targetId);
                                            await this.saveOnBlockTransition(this.readProgress);
                                            await this.loadPage(this.readProgress);
                                            return;
                                        }
                                    }
                                    await this.markPageAsRead(this.readProgress);
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'next');
                                    if (null != specialJump) {
                                        this.readProgress = this.applyHSkip(specialJump);
                                        await this.saveOnBlockTransition(this.readProgress);
                                        await this.loadPage(this.readProgress);
                                        return;
                                    }
                                    if (!this.choose) {
                                        this.readProgress++; this.readProgress = this.applyHSkip(this.readProgress);
                                        await this.saveOnBlockTransition(this.readProgress);
                                        await this.loadPage(this.readProgress);
                                    }
                                } finally{
                                    this.__advBusy = false;
                                }
                            },
                            async jumpToNextChoice () {
                                if (this.isLoadingScript || this.isAnimating || this.isGoing || this.isBacking || this.isAutoing) return;
                                if (this.choose) return;
                                this.contrlcenterShow = false;
                                try {
                                    if (!this.gameEngine || !this.isGameEngineLoaded) {
                                        this.gameEngine = new _gameEngine.default();
                                        const loadSuccess = await this.gameEngine.loadGameScript();
                                        this.isGameEngineLoaded = loadSuccess;
                                        if (!loadSuccess) return void _system.default.showToast({ message: '脚本加载失败' });
                                    }
                                    _system.default.showToast({ message: '正在查找下一个选项…' });
                                    const target = await this.gameEngine.findNextChoice(this.readProgress);
                                    if (null == target) return void _system.default.showToast({ message: '后面没有选项了' });
                                    await this.markPageAsRead(this.readProgress);
                                    this.readProgress = target;
                                    await this.saveOnBlockTransition(this.readProgress);
                                    this.loadPage(this.readProgress);
                                } catch (e) {
                                    _system.default.showToast({ message: '查找失败，请重试' });
                                }
                            },
                            displayPage () {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                if (this.isAnimating || this.isAutoing || this.isGoing || this.isBacking || this.contrlcenterShow || this.isEnding) return;
                                if (this.isFlashActive) return;
                                this.pageShow = !this.pageShow;
                            },
                            onExitHoldStart () {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                if (this.exitHoldTimer) return;
                                if (this.showWelcome || this.contrlcenterShow || this.choose) return;
                                this.exitHoldActive = true;
                                this.exitHoldProgress = 0;
                                this.exitHoldTimer = setInterval(()=>{
                                    this.exitHoldProgress += 1;
                                    if (this.exitHoldProgress >= 100) {
                                        this.cancelExitHold();
                                        this.exitGame();
                                    }
                                }, 100);
                            },
                            onExitHoldEnd () {
                                this.cancelExitHold();
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                            },
                            cancelExitHold () {
                                if (this.exitHoldTimer) {
                                    clearInterval(this.exitHoldTimer);
                                    this.exitHoldTimer = null;
                                }
                                this.exitHoldActive = false;
                                this.exitHoldProgress = 0;
                            },
                            exitGame () {
                                if (this.__exiting) return;
                                this.__exiting = true;
                                this.cancelExitHold();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                if (this.animationTimer) clearTimeout(this.animationTimer);
                                if (this.timeTimer) clearInterval(this.timeTimer);
                                if (this.progressSaveTimer) clearTimeout(this.progressSaveTimer);
                                if (this.blockSaveTimer) clearTimeout(this.blockSaveTimer);
                                this.cleanupFlashbang();
                                try { this.perfCancelAll(); } catch (e) {}
                                this.isAnimating = false;
                                this.contrlcenterShow = false;
                                this.overlayShow = false;
                                this.loadShow = false;
                                this.saveShow = false;
                                try { this.saveProgressToStorage(); } catch (e) {}
                                try { this.saveReadCount(true); } catch (e) {}
                                try { if (this.readBlocks[this.currentBlockIndex]) this.markBlockForSave(this.currentBlockIndex); } catch (e) {}
                                try { this.savePendingBlocks(); } catch (e) {}
                                try {
                                    if (this.gameEngine && this.isGameEngineLoaded) _system3.default.set({
                                        key: 'branchChoices',
                                        value: JSON.stringify(this.branchConfig.choices || {})
                                    });
                                } catch (e) {}
                                setTimeout(()=>{
                                    try {
                                        _system4.default.replace({
                                            uri: 'pages/index'
                                        });
                                    } catch (e) {}
                                }, 350);
                            },
                            checkWelcome () {
                                _system3.default.get({
                                    key: 'welcomeShownVersion',
                                    success: (data)=>{
                                        if (data !== this.engineVersion) this.showWelcome = true;
                                    },
                                    fail: ()=>{
                                        this.showWelcome = true;
                                    }
                                });
                            },
                            dismissWelcome () {
                                this.showWelcome = false;
                                _system3.default.set({
                                    key: 'welcomeShownVersion',
                                    value: this.engineVersion
                                });
                            },
                            settingsRoute () {
                                this.contrlcenterShow = false;
                                this.pageloading();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                _system4.default.push({
                                    uri: 'pages/settings'
                                });
                            },
                            lctRoute () {
                                this.contrlcenterShow = false;
                                this.pageloading();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                _system4.default.push({
                                    uri: 'pages/lct'
                                });
                            },
                            indexRoute () {
                                if (this.__exiting) return;
                                this.__exiting = true;
                                this.cancelExitHold();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                if (this.typewriterTimer) clearInterval(this.typewriterTimer);
                                if (this.animationTimer) clearTimeout(this.animationTimer);
                                if (this.timeTimer) clearInterval(this.timeTimer);
                                if (this.progressSaveTimer) clearTimeout(this.progressSaveTimer);
                                if (this.blockSaveTimer) clearTimeout(this.blockSaveTimer);
                                this.cleanupFlashbang();
                                try { this.perfCancelAll(); } catch (e) {}
                                this.isAnimating = false;
                                this.contrlcenterShow = false;
                                this.overlayShow = false;
                                this.loadShow = false;
                                this.saveShow = false;
                                try { this.saveProgressToStorage(); } catch (e) {}
                                try { this.saveReadCount(true); } catch (e) {}
                                try { if (this.readBlocks[this.currentBlockIndex]) this.markBlockForSave(this.currentBlockIndex); } catch (e) {}
                                try { this.savePendingBlocks(); } catch (e) {}
                                try {
                                    if (this.gameEngine && this.isGameEngineLoaded) _system3.default.set({
                                        key: 'branchChoices',
                                        value: JSON.stringify(this.branchConfig.choices || {})
                                    });
                                } catch (e) {}
                                setTimeout(()=>{
                                    try {
                                        _system4.default.replace({
                                            uri: 'pages/index'
                                        });
                                    } catch (e) {}
                                }, 350);
                            },
                            pageloading () {
                                this.currentBackground = "/common/bcgi/bg_placeholder.jpg";
                                this.currentBackgroundScaleClass = 'bg-scale-1';
                                this.characterimg = "";
                                this.cgimg = "";
                                this.currentCharacterScaleClass = 'character-scale-1';
                                this.displayText = "......加载中......";
                                this.displayCharacter = " ";
                                this.currentTextFontSize = this.fontSize;
                            },
                            toTop () {
                                this.$element('Scroll').scrollTo({
                                    top: 0,
                                    left: 0
                                });
                            },
                            hidecontrlcenter () {
                                this.contrlcenterShow = false;
                            },
                            pageSwipe (e) {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                if (this.isEnding) return;
                                if (this.isFlashActive) return;
                                if ('right' === e.direction && this.readProgress > 1 && false === this.contrlcenterShow && true === this.pageShow && !this.isAnimating) {
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'back');
                                    if (null != specialJump) {
                                        if (specialJump !== this.readProgress) this.readProgress = this.applyHSkip(specialJump);
                                        this.loadPage(this.readProgress);
                                    } else {
                                        this.readProgress--;
                                        this.loadPage(this.readProgress);
                                    }
                                } else if ('down' === e.direction) {
                                    if (this.isAnimating) this.finishAnimation();
                                    this.contrlcenterShow = true;
                                    this.saveProgressToStorage();
                                    this.savePendingBlocks();
                                }
                            },
                            loadSaveSwipe (e) {
                                if ('right' === e.direction) {
                                    if (this.loadShow) this.loadconShow();
                                    else if (this.saveShow) this.saveconShow();
                                }
                            },
                            controlCenterSwipe (e) {
                                if ('right' === e.direction) this.hidecontrlcenter();
                            },
                            loadconShow () {
                                this.loadShow = !this.loadShow;
                                if (this.loadShow) {
                                    this.stopAutoplay();
                                    this.stopQuickGo();
                                    this.stopQuickBack();
                                }
                            },
                            saveconShow () {
                                this.saveShow = !this.saveShow;
                                if (this.saveShow) {
                                    this.stopAutoplay();
                                    this.stopQuickGo();
                                    this.stopQuickBack();
                                }
                            },
                            async loadChoiceRecords () {
                                return new Promise((resolve)=>{
                                    var done = false;
                                    var fin = ()=>{ if (!done) { done = true; resolve(); } };
                                    setTimeout(fin, 800);
                                    try {
                                        _system3.default.get({
                                            key: 'branchChoices',
                                            success: (data)=>{
                                                try {
                                                    this.branchConfig.choices = JSON.parse(data);
                                                } catch (e) {
                                                    this.branchConfig.choices = {};
                                                }
                                                fin();
                                            },
                                            fail: ()=>{
                                                this.branchConfig.choices = {};
                                                fin();
                                            }
                                        });
                                    } catch (e) { fin(); }
                                });
                            },
                            setChooseColors (progressId) {
                                const choice = this.branchConfig.choices[progressId];
                                this.choose1Color = 1 === choice ? this.readColor : this.unreadColor;
                                this.choose2Color = 2 === choice ? this.readColor : this.unreadColor;
                                this.choose3Color = 3 === choice ? this.readColor : this.unreadColor;
                                this.choose4Color = 4 === choice ? this.readColor : this.unreadColor;
                                this.choose5Color = 5 === choice ? this.readColor : this.unreadColor;
                            },
                            getReadProgress () {
                                return new Promise((resolve)=>{
                                    var done = false;
                                    var fin = (v)=>{ if (!done) { done = true; resolve(v); } };
                                    setTimeout(()=>fin(1), 800);
                                    try {
                                        _system3.default.get({
                                            key: 'readProgress',
                                            success: (data)=>fin(Number(data) || 1),
                                            fail: ()=>fin(1)
                                        });
                                    } catch (e) { fin(1); }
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
        __ack2({ type: 'amakano3.app.hello-ok', requestId: msg.requestId || '', protocol: 1, appVersion: '1.0.28', versionCode: 49, features: ['packs', 'sync3'], syncProtocol: 3, maxChunkBytes: 9000, chunkBytes: 9000, receiveWindow: 4 });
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
                                        return _vm_.pageSwipe(evt);
                                    },
                                    longpress: function(evt) {
                                        return _vm_.displayPage(evt);
                                    },
                                    click: function(evt) {
                                        return _vm_.playPage(evt);
                                    },
                                    touchstart: function(evt) {
                                        return _vm_.onExitHoldStart(evt);
                                    },
                                    touchend: function(evt) {
                                        return _vm_.onExitHoldEnd(evt);
                                    },
                                    touchcancel: function(evt) {
                                        return _vm_.onExitHoldEnd(evt);
                                    }
                                }
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "prefetch-img"
                                    ],
                                    src: function() {
                                        return _vm_.prefetchBg;
                                    },
                                    events: {
                                        load: function(evt) {
                                            return _vm_.onPrefetchLoad(_vm_.prefetchBg, evt);
                                        },
                                        error: function(evt) {
                                            return _vm_.onPrefetchError(_vm_.prefetchBg, evt);
                                        }
                                    }
                                }
                            }, []),
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "prefetch-img"
                                    ],
                                    src: function() {
                                        return _vm_.prefetchChar;
                                    },
                                    events: {
                                        load: function(evt) {
                                            return _vm_.onPrefetchLoad(_vm_.prefetchChar, evt);
                                        },
                                        error: function(evt) {
                                            return _vm_.onPrefetchError(_vm_.prefetchChar, evt);
                                        }
                                    }
                                }
                            }, []),
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "prefetch-img"
                                    ],
                                    src: function() {
                                        return _vm_.prefetchCg;
                                    },
                                    events: {
                                        load: function(evt) {
                                            return _vm_.onPrefetchLoad(_vm_.prefetchCg, evt);
                                        },
                                        error: function(evt) {
                                            return _vm_.onPrefetchError(_vm_.prefetchCg, evt);
                                        }
                                    }
                                }
                            }, []),
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: function() {
                                        const $classValue$ = "backgroundimg " + _vm_.currentBackgroundScaleClass;
                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                        return $classValue$;
                                    },
                                    src: function() {
                                        return _vm_.currentBackground;
                                    },
                                    events: {
                                        error: function(evt) {
                                            return _vm_.onImageError("background", _vm_.currentBackground, evt);
                                        },
                                        touchend: function(evt) {
                                            return _vm_.onExitHoldEnd(evt);
                                        },
                                        touchcancel: function(evt) {
                                            return _vm_.onExitHoldEnd(evt);
                                        }
                                    }
                                }
                            }, []),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showNextBackground;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "backgroundimg next-background " + _vm_.nextBackgroundScaleClass;
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            },
                                            src: function() {
                                                return _vm_.nextBackground;
                                            },
                                            events: {
                                                error: function(evt) {
                                                    return _vm_.onImageError("nextBackground", _vm_.nextBackground, evt);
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
                                        return _vm_.cgimg;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "cgimg"
                                            ],
                                            src: function() {
                                                return _vm_.cgimg;
                                            },
                                            events: {
                                                error: function(evt) {
                                                    return _vm_.onImageError("cg", _vm_.cgimg, evt);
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
                                        return _vm_.showNextCg;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "cgimg",
                                                "next-cg"
                                            ],
                                            src: function() {
                                                return _vm_.nextCg;
                                            },
                                            events: {
                                                error: function(evt) {
                                                    return _vm_.onImageError("nextCg", _vm_.nextCg, evt);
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
                                        return _vm_.characterimg;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "character-container"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: function() {
                                                    const $classValue$ = "characterimg " + _vm_.currentCharacterScaleClass;
                                                    if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                    return $classValue$;
                                                },
                                                src: function() {
                                                    return _vm_.characterimg;
                                                },
                                                events: {
                                                    error: function(evt) {
                                                        return _vm_.onImageError("character", _vm_.characterimg, evt);
                                                    }
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.characterfaceimg;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: function() {
                                                            const $classValue$ = "characterfaceimg " + _vm_.currentCharacterScaleClass;
                                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                            return $classValue$;
                                                        },
                                                        src: function() {
                                                            return _vm_.characterfaceimg;
                                                        },
                                                        events: {
                                                            error: function(evt) {
                                                                return _vm_.onImageError("characterface", _vm_.characterfaceimg, evt);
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
                                        return _vm_.isHeroineView && true === _vm_.pageShow && !_vm_.hideText && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "heroine-badge"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                value: "女主视角"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.nextCharacterImg && _vm_.showNextCharacter;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "character-container"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: function() {
                                                    const $classValue$ = "characterimg next-character " + _vm_.nextCharacterScaleClass;
                                                    if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                    return $classValue$;
                                                },
                                                src: function() {
                                                    return _vm_.nextCharacterImg;
                                                },
                                                events: {
                                                    error: function(evt) {
                                                        return _vm_.onImageError("nextCharacter", _vm_.nextCharacterImg, evt);
                                                    }
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.nextCharacterFaceImg && _vm_.showNextCharacter;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: function() {
                                                            const $classValue$ = "characterfaceimg next-character " + _vm_.nextCharacterScaleClass;
                                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                            return $classValue$;
                                                        },
                                                        src: function() {
                                                            return _vm_.nextCharacterFaceImg;
                                                        },
                                                        events: {
                                                            error: function(evt) {
                                                                return _vm_.onImageError("nextCharacterFace", _vm_.nextCharacterFaceImg, evt);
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
                                        return true === _vm_.pageShow && !_vm_.hideText && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "board"
                                            ],
                                            src: "/pages/detail/board.png",
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.nextPage(evt);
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
                                        return true === _vm_.pageShow && !_vm_.hideText && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "character"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$(" color: " + (_vm_.viewed ? _vm_.readColor : _vm_.unreadColor) + "; font-weight: " + (_vm_.boldText ? "bold" : "normal") + ";");
                                            },
                                            value: function() {
                                                return _vm_.displayCharacter;
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("scroll", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            id: "Scroll",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("background-color: rgba(0, 0, 0, " + (_vm_.dialogDim / 100).toFixed(2) + ");");
                                            },
                                            classList: [
                                                "scroll2"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.nextPage(evt);
                                                }
                                            },
                                            scrollY: function() {
                                                return true;
                                            },
                                            bounces: function() {
                                                return true;
                                            }
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return true === _vm_.pageShow && !_vm_.hideText;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "contect"
                                                        ],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + (_vm_.viewed ? _vm_.readColor : _vm_.unreadColor) + "; font-size: " + Math.round(_vm_.currentTextFontSize * _vm_.shapeFontScale) + "px; font-weight: " + (_vm_.boldText ? "bold" : "normal") + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.displayText;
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
                                        return _vm_.isAnimating;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "background-mask"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("background-color: " + _vm_.maskColor + ";");
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showFlashbang;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "flashbang-mask"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.nextPage(evt);
                                                }
                                            },
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.flashbangOpacity + ";");
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.isAutoing && !_vm_.contrlcenterShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "skip-btn2"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.stopAutoplay(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                value: "停止自动播放"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.isGoing && !_vm_.contrlcenterShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "skip-btn3"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.stopQuickGo(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                value: "停止快进"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.isBacking && !_vm_.contrlcenterShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "skip-btn4"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.stopQuickBack(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                value: "停止快退"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.choose && true === _vm_.pageShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "choose"
                                            ],
                                            events: {
                                                swipe: function(evt) {
                                                    return _vm_.pageSwipe(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.choose1Visible;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "choosetext"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.choose1c(evt);
                                                            }
                                                        },
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + _vm_.choose1Color + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.choose1;
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.choose2Visible;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "choosetext"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.choose2c(evt);
                                                            }
                                                        },
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + _vm_.choose2Color + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.choose2;
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.choose3Visible;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "choosetext"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.choose3c(evt);
                                                            }
                                                        },
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + _vm_.choose3Color + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.choose3;
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.choose4Visible;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "choosetext"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.choose4c(evt);
                                                            }
                                                        },
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + _vm_.choose4Color + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.choose4;
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.choose5Visible;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "choosetext"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.choose5c(evt);
                                                            }
                                                        },
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("color: " + _vm_.choose5Color + ";");
                                                        },
                                                        value: function() {
                                                            return _vm_.choose5;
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
                                        return _vm_.contrlcenterShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "page1"
                                            ],
                                            events: {
                                                swipe: function(evt) {
                                                    return _vm_.controlCenterSwipe(evt);
                                                }
                                            }
                                        }
                                    }, [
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
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "load2"
                                                    ],
                                                    value: function() {
                                                        return _vm_.nowTime + " | 第" + _vm_.readProgress + "页 · 已读" + _vm_.readCount + "页" + (_vm_.progressPercent ? " · " + _vm_.progressPercent + "%" : "");
                                                    }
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
                                                            return _vm_.hidecontrlcenter(evt);
                                                        }
                                                    },
                                                    value: "返回"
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
                                                            return _vm_.saveconShow(evt);
                                                        }
                                                    },
                                                    value: "保存"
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
                                                            return _vm_.loadconShow(evt);
                                                        }
                                                    },
                                                    value: "加载"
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
                                                            return _vm_.quickSave(evt);
                                                        }
                                                    },
                                                    value: "快速存档"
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
                                                            return _vm_.loadStart(1, evt);
                                                        }
                                                    },
                                                    value: "快速读档"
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
                                                            return _vm_.openHistory(evt);
                                                        }
                                                    },
                                                    value: "历史记录"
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
                                                            return _vm_.addBookmark(evt);
                                                        }
                                                    },
                                                    value: "加书签"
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
                                                            return _vm_.openBookmarks(evt);
                                                        }
                                                    },
                                                    value: "书签"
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
                                                            return _vm_.indexRoute(evt);
                                                        }
                                                    },
                                                    value: "返回主页"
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
                                                            return _vm_.settingsRoute(evt);
                                                        }
                                                    },
                                                    value: "设置"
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
                                                            return _vm_.lctRoute(evt);
                                                        }
                                                    },
                                                    value: "流程图"
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return false === _vm_.isBacking && false === _vm_.isGoing;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "load"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.autoplay(evt);
                                                                }
                                                            },
                                                            value: function() {
                                                                return _vm_.isAutoing ? "\u505C\u6B62\u81EA\u52A8\u64AD\u653E" : "\u81EA\u52A8\u64AD\u653E";
                                                            }
                                                        }
                                                    }, [])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return false === _vm_.isBacking && false === _vm_.isAutoing;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "load"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.quickgo(evt);
                                                                }
                                                            },
                                                            value: function() {
                                                                return _vm_.isGoing ? "\u505C\u6B62\u5FEB\u8FDB" : "\u5FEB\u8FDB";
                                                            }
                                                        }
                                                    }, [])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return false === _vm_.isAutoing && false === _vm_.isGoing;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "load"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.quickback(evt);
                                                                }
                                                            },
                                                            value: function() {
                                                                return _vm_.isBacking ? "\u505C\u6B62\u5FEB\u9000" : "\u5FEB\u9000";
                                                            }
                                                        }
                                                    }, [])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return false === _vm_.isAutoing && false === _vm_.isGoing && false === _vm_.isBacking;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "load"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.jumpToNextChoice(evt);
                                                                }
                                                            },
                                                            value: "下一选项"
                                                        }
                                                    }, [])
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
                                        return _vm_.overlayShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "page1"
                                            ],
                                            events: {
                                                swipe: function(evt) {
                                                    return _vm_.closeOverlay(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "load3"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.closeOverlay(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.overlayTitle;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("scroll", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                id: "v12Scroll",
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
                                                        return _vm_.overlayList;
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
                                                                    return _vm_.overlayJump(item, evt);
                                                                },
                                                                longpress: function(evt) {
                                                                    return _vm_.overlayLongpress(item, evt);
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
                                                                    return item.label;
                                                                }
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            })
                                        ])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.loadShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "page1"
                                            ],
                                            events: {
                                                swipe: function(evt) {
                                                    return _vm_.loadSaveSwipe(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "load3"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.loadconShow(evt);
                                                    }
                                                },
                                                value: "点击跳转至对应页面"
                                            }
                                        }, []),
                                        aiot.__ce__("scroll", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                id: "loadScroll",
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
                                        return _vm_.saveShow && !_vm_.isAnimating && !_vm_.isEnding;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "page1"
                                            ],
                                            events: {
                                                swipe: function(evt) {
                                                    return _vm_.loadSaveSwipe(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "load3"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.saveconShow(evt);
                                                    }
                                                },
                                                value: "长按删除存档位"
                                            }
                                        }, []),
                                        aiot.__ce__("scroll", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                id: "saveScroll",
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
                                                                    longpress: function(evt) {
                                                                        return _vm_.deleteSlot(index + 1, evt);
                                                                    },
                                                                    click: function(evt) {
                                                                        return _vm_.saveToSlot(index + 1, evt);
                                                                    }
                                                                },
                                                                value: function() {
                                                                    return "存档" + (index + 1) + ": " + item.text;
                                                                }
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "save-add"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.addSaveSlot(evt);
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
                                                        value: "[ + 添加存档位 ]"
                                                    }
                                                }, [])
                                            ]),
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
                                        return _vm_.isEnding && _vm_.endAnimationDone;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "end-overlay"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.endClickReturn(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "end-text"
                                                ],
                                                value: function() {
                                                    return _vm_.endText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.exitHoldActive;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "exit-hold-bar"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("width: " + _vm_.exitHoldProgress + "%;");
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showWelcome;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "welcome-overlay"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.dismissWelcome(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "welcome-card"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-title"
                                                    ],
                                                    value: "欢迎使用全新的流光引擎"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-version"
                                                    ],
                                                    value: function() {
                                                        return "流光引擎 v" + _vm_.engineVersion;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-note"
                                                    ],
                                                    value: "· 性能优化：复杂场景不再掉帧"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-note"
                                                    ],
                                                    value: "· 转场可打断：点按立刻出新画面"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-note"
                                                    ],
                                                    value: "· 新增「跳转到下一个选项」"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-note"
                                                    ],
                                                    value: "· 已读进度不再丢失"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-note"
                                                    ],
                                                    value: "· 长按 10 秒退出游戏"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "welcome-btn"
                                                    ],
                                                    value: "知道了"
                                                }
                                            }, [])
                                        ])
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
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
