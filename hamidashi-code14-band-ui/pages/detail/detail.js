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
                        const PACK_BG = {"ev_asu_01a": 1, "ev_asu_02a": 1, "ev_asu_02b": 1, "ev_asu_02c": 1, "ev_asu_02d": 1, "ev_asu_02e": 1, "ev_asu_02f": 1, "ev_asu_03a": 1, "ev_asu_03b": 1, "ev_asu_03c": 1, "ev_asu_03d": 1, "ev_asu_04a": 1, "ev_asu_04b": 1, "ev_asu_04c": 1, "ev_asu_04c2": 1, "ev_asu_04d": 1, "ev_asu_04d2": 1, "ev_asu_04e": 1, "ev_asu_04e2": 1, "ev_asu_04f": 1, "ev_asu_04f2": 1, "ev_asu_05a": 1, "ev_asu_05b": 1, "ev_asu_06a": 1, "ev_asu_06b": 1, "ev_asu_06c": 1, "ev_asu_07a": 1, "ev_asu_08a": 1, "ev_asu_08b": 1, "ev_asu_08b2": 1, "ev_asu_08b3": 1, "ev_asu_08c": 1, "ev_asu_08d": 1, "ev_asu_08e": 1, "ev_asu_h02a": 1, "ev_asu_h02b": 1, "ev_asu_h02c": 1, "ev_asu_h02c2": 1, "ev_asu_h02c3": 1, "ev_asu_h02c4": 1, "ev_asu_h02d": 1, "ev_asu_h02e": 1, "ev_asu_h02e2": 1, "ev_asu_h02e3": 1, "ev_asu_h02e4": 1, "ev_asu_h02e5": 1, "ev_asu_h02e6": 1, "ev_asu_h02f": 1, "ev_asu_h02g": 1, "ev_asu_h02g2": 1, "ev_asu_h02h": 1, "ev_asu_h02i": 1, "ev_asu_h02j": 1, "ev_com_00a": 1, "ev_com_01a": 1, "ev_com_01b": 1, "ev_com_01c": 1, "ev_com_01c2": 1, "ev_com_01d": 1, "ev_com_01e": 1, "ev_com_01f": 1, "ev_com_01g": 1, "ev_com_02a": 1, "ev_com_02a2": 1, "ev_com_02b": 1, "ev_com_02c": 1, "ev_com_02c2": 1, "ev_com_02c3": 1, "ev_com_02l": 1, "ev_com_03a": 1, "ev_com_03b": 1, "ev_com_03c": 1, "ev_com_03c2": 1, "ev_com_03d": 1, "ev_com_03e": 1, "ev_com_03e2": 1, "ev_com_04a": 1, "ev_com_04a2": 1, "ev_com_04b": 1, "ev_com_04c": 1, "ev_com_04c2": 1, "ev_com_04d": 1, "ev_com_04e": 1, "ev_com_05a": 1, "ev_com_05a2": 1, "ev_com_05b": 1, "ev_com_06a": 1, "ev_com_06b": 1, "ev_com_06c": 1, "ev_com_06d": 1, "ev_com_06e": 1, "ev_com_06e2": 1, "ev_com_06f": 1, "ev_com_06f2": 1, "ev_com_06f3": 1, "ev_com_06g": 1, "ev_com_07a": 1, "ev_com_07a2": 1, "ev_com_07b": 1, "ev_com_07c": 1, "ev_com_07d": 1, "ev_com_08a": 1, "ev_com_08a2": 1, "ev_com_08b": 1, "ev_com_08b2": 1, "ev_com_08c": 1, "ev_com_08d": 1, "ev_com_08e": 1, "ev_com_08f": 1, "ev_com_08g2": 1, "ev_com_10a": 1, "ev_com_10b": 1, "ev_com_10c": 1, "ev_com_10c2": 1, "ev_com_10d": 1, "ev_com_10e": 1, "ev_com_10f": 1, "ev_com_10g": 1, "ev_com_10h": 1, "ev_com_11a": 1, "ev_com_11b": 1, "ev_com_11c": 1, "ev_com_11d": 1, "ev_com_11e": 1, "ev_com_11f": 1, "ev_com_11g": 1, "ev_com_11h": 1, "ev_com_12a": 1, "ev_com_12b": 1, "ev_com_12c": 1, "ev_com_12d": 1, "ev_com_12e": 1, "ev_com_12f": 1, "ev_com_12g": 1, "ev_com_12h": 1, "ev_com_13a": 1, "ev_com_13a2": 1, "ev_com_13b": 1, "ev_com_13c": 1, "ev_com_13d": 1, "ev_com_13e": 1, "ev_com_13f": 1, "ev_com_13g": 1, "ev_com_13h": 1, "ev_com_13i": 1, "ev_hiy_01a": 1, "ev_hiy_01b": 1, "ev_hiy_01c": 1, "ev_hiy_01d": 1, "ev_hiy_01e": 1, "ev_hiy_01f": 1, "ev_hiy_01g": 1, "ev_hiy_01h": 1, "ev_hiy_02a": 1, "ev_hiy_02a2": 1, "ev_hiy_02b": 1, "ev_hiy_02c": 1, "ev_hiy_03a": 1, "ev_hiy_03b": 1, "ev_hiy_03c": 1, "ev_hiy_03d": 1, "ev_hiy_03e": 1, "ev_hiy_03f": 1, "ev_hiy_03g": 1, "ev_hiy_03g2": 1, "ev_hiy_03h": 1, "ev_hiy_03i": 1, "ev_hiy_03j": 1, "ev_hiy_04a": 1, "ev_hiy_04b": 1, "ev_hiy_04c": 1, "ev_hiy_04d": 1, "ev_hiy_04e": 1, "ev_hiy_05a": 1, "ev_hiy_05b": 1, "ev_hiy_05c": 1, "ev_hiy_05d": 1, "ev_hiy_06a": 1, "ev_hiy_06b": 1, "ev_hiy_06c": 1, "ev_hiy_06d": 1, "ev_hiy_06e": 1, "ev_hiy_06e2": 1, "ev_hiy_07a": 1, "ev_hiy_07b": 1, "ev_hiy_07c": 1, "ev_hiy_h03a": 1, "ev_hiy_h03b": 1, "ev_hiy_h03c": 1, "ev_hiy_h03d": 1, "ev_hiy_h03e": 1, "ev_hiy_h03f": 1, "ev_hiy_h03g": 1, "ev_kan_01a": 1, "ev_kan_01b": 1, "ev_kan_01c": 1, "ev_kan_01d": 1, "ev_kan_01d2": 1, "ev_kan_01e": 1, "ev_kan_01f": 1, "ev_kan_01g": 1, "ev_kan_02a": 1, "ev_kan_02b": 1, "ev_kan_02c": 1, "ev_kan_03a": 1, "ev_kan_03b": 1, "ev_kan_04a": 1, "ev_kan_05a": 1, "ev_kan_05b": 1, "ev_kan_05c": 1, "ev_kan_05c2": 1, "ev_kan_06a": 1, "ev_kan_06b": 1, "ev_kan_06c": 1, "ev_kan_06d": 1, "ev_kan_06e": 1, "ev_kan_h04a": 1, "ev_kan_h04b": 1, "ev_sio_01a": 1, "ev_sio_01b": 1, "ev_sio_02a": 1, "ev_sio_02b": 1, "ev_sio_03a": 1, "ev_sio_03b": 1, "ev_sio_03c": 1, "ev_sio_03d": 1, "ev_sio_03e": 1, "ev_sio_03f": 1, "ev_sio_04a": 1, "ev_sio_04a2": 1, "ev_sio_04b": 1, "ev_sio_04c": 1, "ev_sio_04d": 1, "ev_sio_04e": 1, "ev_sio_04f": 1, "ev_sio_05a": 1, "ev_sio_05b": 1, "ev_sio_05c": 1, "ev_sio_05d": 1, "ev_sio_06a": 1, "ev_sio_06b": 1, "ev_sio_07a": 1, "ev_sio_07b": 1, "ev_sio_07c": 1, "ev_sio_h03a": 1, "ev_sio_h03a2": 1, "ev_sio_h03b": 1, "ev_sio_h03b2": 1};
                        const PACK_CG = {"catch01.jpg": 1, "catch02.jpg": 1, "catch03.jpg": 1, "catch04.jpg": 1, "catch05.jpg": 1, "catch06.jpg": 1, "cutin_001.jpg": 1, "cutin_002.jpg": 1, "cutin_004.jpg": 1, "cutin_007.jpg": 1, "cutin_008.jpg": 1, "cutin_009.jpg": 1, "scene-25c.jpg": 1, "trialend.jpg": 1};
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
                            async loadGameScript() {
                                if (this.loadPromise) return this.loadPromise;
                                if (this.isLoaded) return true;
                                this.loadPromise = new Promise(async (resolve)=>{
                                    try {
                                        console.log('启动游戏脚本加载...');
                                        this.scripts = {};
                                        this.loadedChunks = {};
                                        await this.loadMinimalChunk(1);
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
                                            fail: ()=>resolve(false)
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
                                if (positionInChunk >= this.chunkSize - 50) {
                                    const nextChunk = targetChunk + 1;
                                    if (!this.loadedChunks[nextChunk] && !this.pendingLoads[nextChunk]) setTimeout(()=>{
                                        this.loadMinimalChunk(nextChunk).catch(()=>{});
                                    }, 100);
                                } else if (positionInChunk <= 50 && targetChunk > 1) {
                                    const prevChunk = targetChunk - 1;
                                    if (!this.loadedChunks[prevChunk] && !this.pendingLoads[prevChunk]) setTimeout(()=>{
                                        this.loadMinimalChunk(prevChunk).catch(()=>{});
                                    }, 100);
                                }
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
                                    background: script.b ? (PACK_BG[script.b] ? `internal://files/${script.b}.jpg` : `/common/bcgi/${script.b}.jpg`) : "",
                                    character: !this.hideSprites && script.c ? `/common/cimg/${script.c}.png` : "",
                                    characterFace: !this.hideSprites && script.cf ? `/common/cimg/${script.cf}.png` : "",
                                    cg: script.cg ? (PACK_CG[script.cg] ? `internal://files/${script.cg}` : `/common/evig/${script.cg}`) : "",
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
                                const list = [1782, 2362, 4375, 5697, 7887, 8037, 9305, 9759, 13871, 15696, 19639, 21336, 23473, 24102, 24262, 25110, 31508];
                                for (const id of list) {
                                    if (id > (fromPageId || 0)) return id;
                                }
                                return null;
                            }
                            getFallbackScript(progressId = 0) {
                                return {
                                    id: progressId,
                                    background: "/common/bcgi/画面_白.jpg",
                                    character: "",
                                    characterFace: "",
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
                                position: "absolute",
                                flexDirection: "column",
                                alignItems: "center",
                                objectFit: "cover",
                                objectPosition: "center",
                                height: "480px", width: "336px",
                                top: 0,
                                left: 0,
                                zIndex: 2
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
                            { position: "absolute", top: "60px", left: "70px", width: "196px", height: "480px", zIndex: 3 }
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
                                    "next-characterface"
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
                                position: "absolute",
                                backgroundColor: "rgba(24, 30, 62, 0.97)",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                width: "336px",
                                height: "480px",
                                left: 0,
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
paddingTop: "8px", paddingBottom: "8px", boxSizing: "border-box",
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
                                    "cc"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                top: "-480px",
                                width: "100%",
                                height: "100%",
                                backgroundColor: "rgba(18, 22, 42, 0.30)",
                                borderTopWidth: "1px",
                                borderTopColor: "rgba(255, 255, 255, 0.25)",
                                flexDirection: "column",
                                alignItems: "center",
                                zIndex: 20
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-tint"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                top: 0,
                                width: "100%",
                                height: "100%",
                                backgroundColor: "rgba(10, 12, 24, 0.25)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-info"
                                ]
                            ],
                            {
                                width: "308px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-info-l"
                                ]
                            ],
                            {
                                fontSize: "22px",
                                fontWeight: 700,
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-info-r"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "rgba(255, 255, 255, 0.85)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-edit"
                                ]
                            ],
                            {
                                width: "308px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-edit-btn"
                                ]
                            ],
                            {
                                backgroundColor: "rgba(255, 255, 255, 0.16)",
                                borderRadius: "14px",
                                paddingTop: "5px",
                                paddingBottom: "5px",
                                paddingLeft: "12px",
                                paddingRight: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-edit-t"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-edit-hint"
                                ]
                            ],
                            {
                                fontSize: "14px",
                                color: "rgba(255, 255, 255, 0.7)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-caprow"
                                ]
                            ],
                            {
                                width: "316px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "154px",
                                height: "56px",
                                borderRadius: "28px",
                                backgroundColor: "rgba(255, 255, 255, 0.14)",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap-ico"
                                ]
                            ],
                            {
                                width: "44px",
                                height: "44px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(255, 255, 255, 0.16)",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-circ-on"
                                ]
                            ],
                            {
                                backgroundColor: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap-icon"
                                ]
                            ],
                            {
                                width: "24px",
                                height: "24px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap-txt"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                marginLeft: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap-name"
                                ]
                            ],
                            {
                                fontSize: "19px",
                                fontWeight: 700,
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-cap-state"
                                ]
                            ],
                            {
                                fontSize: "14px",
                                color: "rgba(255, 255, 255, 0.65)",
                                marginTop: "2px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-btn"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "84px",
                                height: "84px",
                                flexDirection: "column",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-circ"
                                ]
                            ],
                            {
                                width: "58px",
                                height: "58px",
                                borderRadius: "29px",
                                backgroundColor: "rgba(255, 255, 255, 0.16)",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-icon"
                                ]
                            ],
                            {
                                width: "30px",
                                height: "30px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-label"
                                ]
                            ],
                            {
                                marginTop: "4px",
                                fontSize: "15px",
                                color: "#ffffff",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cc-dim"
                                ]
                            ],
                            {
                                opacity: 0.35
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
                        var CC_IDS = [
                            'auto',
                            'ff',
                            'stop',
                            'rew',
                            'next',
                            'qsave',
                            'qload',
                            'history',
                            'save',
                            'load',
                            'addbm',
                            'bm',
                            'flow',
                            'settings',
                            'home',
                            'close'
                        ];
                        var CC_OLD14 = [
                            'stop',
                            'rew',
                            'next',
                            'qsave',
                            'qload',
                            'history',
                            'save',
                            'load',
                            'addbm',
                            'bm',
                            'flow',
                            'settings',
                            'home',
                            'close'
                        ];
                        var CC_NAMES = {
                            auto: "自动播放",
                            ff: "快进",
                            stop: "停止",
                            rew: "快退",
                            next: "下一选项",
                            qsave: "快速存档",
                            qload: "快速读档",
                            history: "历史",
                            save: "保存",
                            load: "加载",
                            addbm: "加书签",
                            bm: "书签",
                            flow: "流程图",
                            settings: "设置",
                            home: "主页",
                            close: "关闭"
                        };
                        var CC_DESCS = {
                            stop: "停止自动/快进/快退",
                            next: "跳到下一个选项",
                            qsave: "存到槽位 1",
                            qload: "读取槽位 1",
                            history: "回看已读台词",
                            save: "打开保存面板",
                            load: "打开加载面板",
                            addbm: "把本页加入书签",
                            bm: "打开书签列表",
                            flow: "章节流程图",
                            settings: "引擎设置",
                            home: "返回标题页",
                            close: "返回阅读页"
                        };
                        var CC_ICONS = {
                            auto: "/common/cc/auto.png",
                            ff: "/common/cc/ff.png",
                            stop: "/common/cc/stop.png",
                            rew: "/common/cc/rew.png",
                            next: "/common/cc/next.png",
                            qsave: "/common/cc/qsave.png",
                            qload: "/common/cc/qload.png",
                            history: "/common/cc/history.png",
                            save: "/common/cc/save.png",
                            load: "/common/cc/load.png",
                            addbm: "/common/cc/addbm.png",
                            bm: "/common/cc/bm.png",
                            flow: "/common/cc/flow.png",
                            settings: "/common/cc/settings.png",
                            home: "/common/cc/home.png",
                            close: "/common/cc/close.png"
                        };
                        var CC_RECTS = [
                            {
                                x: 10,
                                y: 51,
                                w: 154,
                                h: 56
                            },
                            {
                                x: 172,
                                y: 51,
                                w: 154,
                                h: 56
                            }
                        ];
                        for (var gi = 0; gi < 14; gi++) CC_RECTS.push({
                            x: gi % 4 * 84,
                            y: 113 + Math.floor(gi / 4) * 84,
                            w: 84,
                            h: 84
                        });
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
                                hideSprites: false,
                                skipH: false,
                                hRanges: [[12484, 12711], [18060, 18165], [23127, 23327], [30177, 30318]],
                                autoPlayDelay: 2000,
                                pageShow: true,
                                viewed: false,
                                readProgress: 1,
                                readCount: 0,
                                progressPercent: 0,
                                quickMode: false,
                                animEnabled: true,
                                ccY: 0,
                                ccH: 480,
                                ccTarget: 0,
                                ccFrom: 0,
                                ccTo: 0,
                                ccT0: 0,
                                ccDur: 200,
                                ccIgnoreUntil: 0,
                                ccDragOn: true,
                                ccDrag: null,
                                ccPendY: 0,
                                ccInfoTime: '',
                                ccLastW: 0,
                                ccBusy: false,
                                ccMode: false,
                                ccEdit: false,
                                ccOrder: null,
                                ccDragId: '',
                                ccDragDX: 0,
                                ccDragDY: 0,
                                ccDragOX: 0,
                                ccDragOY: 0,
                                ccDragLastW: 0,
                                ccDragPendDX: 0,
                                ccDragPendDY: 0,
                                ccSuppressSlot: -1,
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
                                characterfaceimg: "",
                                characterimg: "",
                                cgimg: "",
                                nextCg: "",
                                showNextCg: false,
                                nextCharacterFaceImg: "",
                                nextCharacterImg: "",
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
    noNextPages: {1792: 1802, 2408: 2441, 5090: 4376, 6378: 6544, 7983: 8055, 8048: 8055, 9409: 9442, 9874: 10036, 13894: 13925, 15262: 15263, 15713: 15725, 15724: 15738, 15737: 15751, 19647: 19655, 19654: 19698, 19697: 19741, 20871: 20872, 21341: 21353, 21352: 21371, 21370: 21389, 23493: 23515, 24120: 24138, 24283: 24308, 25136: 25164, 26800: 26801, 31523: 31542, 31541: 31551, 31550: 31560, 31717: 31718},
    noBackPages: {1783: 1782, 1793: 1782, 1802: 1792, 2363: 2362, 2409: 2362, 2441: 2408, 4376: 5090, 4721: 4375, 5698: 5697, 6544: 6378, 7888: 7887, 7984: 7887, 8038: 8037, 8049: 8037, 8055: 7983, 9306: 9305, 9410: 9305, 9442: 9409, 9760: 9759, 9875: 9759, 10036: 9874, 13872: 13871, 13895: 13871, 13925: 13894, 15263: 15262, 15697: 15696, 15714: 15696, 15725: 15713, 15738: 15724, 15751: 15737, 19640: 19639, 19648: 19639, 19655: 19647, 19698: 19654, 19741: 19697, 20872: 20871, 21337: 21336, 21342: 21336, 21353: 21341, 21371: 21352, 21389: 21370, 23474: 23473, 23494: 23473, 23515: 23493, 24103: 24102, 24121: 24102, 24138: 24120, 24263: 24262, 24284: 24262, 24308: 24283, 25111: 25110, 25137: 25110, 25164: 25136, 26801: 26800, 31509: 31508, 31524: 31508, 31542: 31523, 31551: 31541, 31560: 31550, 31718: 31717},
    hiddenPages: {        "3759": function (choices) { if (choices[1782] === 1) { return 3760; } if (choices[1782] === 2) { return 3812; } return 3812; },
        "4559": function (choices) { if (choices[4375] === 1) { return 4560; } if (choices[4375] === 2) { return 5091; } return 5091; },
        "4942": function (choices) { if (choices[4375] === 1) { return 5091; } if (choices[4375] === 2) { return 4943; } return 4943; },
        "6188": function (choices) { if (choices[5697] === 1) { return 6189; } if (choices[5697] === 2) { return 6379; } return 6379; },
        "8223": function (choices) { if (choices[7887] === 1) { return 8224; } if (choices[7887] === 2) { return 8464; } return 8464; },
        "10164": function (choices) { if (choices[4375] === 1) { if (choices[2362] === 1) { if (choices[5697] === 1) { if (choices[1782] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 15766; } return 10303; } if (choices[1782] === 2) { return 15766; } return 15766; } if (choices[5697] === 2) { return 15766; } return 15766; } if (choices[2362] === 2) { if (choices[7887] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 15766; } return 10303; } if (choices[5697] === 2) { return 15766; } return 15766; } if (choices[1782] === 2) { return 15766; } return 15766; } if (choices[7887] === 2) { if (choices[9759] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 21403; } return 10303; } if (choices[5697] === 2) { return 21403; } return 21403; } if (choices[1782] === 2) { return 21403; } return 21403; } if (choices[9759] === 2) { if (choices[8037] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 27290; } return 10303; } if (choices[5697] === 2) { return 27290; } return 27290; } if (choices[1782] === 2) { return 27290; } return 27290; } if (choices[8037] === 2) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 10165; } return 10303; } if (choices[5697] === 2) { return 10165; } return 10165; } if (choices[1782] === 2) { return 10165; } return 10165; } return 27290; } return 21403; } return 15766; } return 15766; } if (choices[4375] === 2) { if (choices[2362] === 1) { if (choices[9759] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 21403; } return 10303; } if (choices[5697] === 2) { return 21403; } return 21403; } if (choices[1782] === 2) { return 21403; } return 21403; } if (choices[9759] === 2) { if (choices[7887] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 10165; } return 10303; } if (choices[5697] === 2) { return 10165; } return 10165; } if (choices[1782] === 2) { return 10165; } return 10165; } if (choices[7887] === 2) { if (choices[8037] === 1) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 27290; } return 10303; } if (choices[5697] === 2) { return 27290; } return 27290; } if (choices[1782] === 2) { return 27290; } return 27290; } if (choices[8037] === 2) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 10165; } return 10303; } if (choices[5697] === 2) { return 10165; } return 10165; } if (choices[1782] === 2) { return 10165; } return 10165; } return 27290; } return 10165; } return 21403; } if (choices[2362] === 2) { if (choices[1782] === 1) { if (choices[5697] === 1) { if (choices[9305] === 1) { return 10303; } if (choices[9305] === 2) { return 21403; } return 10303; } if (choices[5697] === 2) { return 21403; } return 21403; } if (choices[1782] === 2) { return 21403; } return 21403; } return 21403; } return 21403; }},
    choices: {},
    end: {10302: "BAD END", 15765: "全文完", 21402: "全文完", 27289: "全文完", 32098: "全文完"}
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
                                        if (this.cgimg === url) this.cgimg = '';
                                        break;
                                    case 'nextCg':
                                        if (this.nextCg === url) {
                                            this.nextCg = '';
                                            this.showNextCg = false;
                                        }
                                        break;
                                    case 'character':
                                        if (this.characterimg === url) this.characterimg = '';
                                        break;
                                    case 'nextCharacter':
                                        if (this.nextCharacterImg === url) {
                                            this.nextCharacterImg = '';
                                            this.showNextCharacter = false;
                                        }
                                        break;
                                    case 'characterface':
                                        if (this.characterfaceimg === url) this.characterfaceimg = '';
                                        break;
                                    case 'nextCharacterFace':
                                        if (this.nextCharacterFaceImg === url) {
                                            this.nextCharacterFaceImg = '';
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
                            __packReadBlock (arr) {
                                var out = "";
                                for (var i = 0; i < arr.length; i += 8) {
                                    var b = 0;
                                    for (var j = 0; j < 8; j++) { if (arr[i + j]) b |= (1 << j); }
                                    out += ("0" + b.toString(16)).slice(-2);
                                }
                                return out;
                            },
                            __unpackReadBlock (str) {
                                var arr = new Array(this.blockSize).fill(false);
                                for (var i = 0; i * 8 < this.blockSize && i * 2 + 2 <= str.length; i++) {
                                    var b = parseInt(str.substr(i * 2, 2), 16);
                                    for (var j = 0; j < 8; j++) { if (i * 8 + j < this.blockSize) arr[i * 8 + j] = !!(b & (1 << j)); }
                                }
                                return arr;
                            },
                            async loadBlock (blockIndex) {
                                if (this.readBlocks[blockIndex]) return true;
                                return new Promise((resolve)=>{
                                    var __blkDone = false;
                                    var __blkFin = (v)=>{ if (!__blkDone) { __blkDone = true; resolve(v); } };
                                    setTimeout(()=>{ if (!this.readBlocks[blockIndex]) this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false); __blkFin(true); }, 1000);
                                    _system3.default.get({
                                        key: `readBlock_${blockIndex}`,
                                        success: (data)=>{
                                            try {
                                                if (data) this.readBlocks[blockIndex] = (data.charAt(0) === "[") ? JSON.parse(data) : this.__unpackReadBlock(data);
                                                else this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                                __blkFin(true);
                                            } catch (e) {
                                                this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                                __blkFin(true);
                                            }
                                        },
                                        fail: ()=>{
                                            this.readBlocks[blockIndex] = new Array(this.blockSize).fill(false);
                                            __blkFin(true);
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
                                                value: this.__packReadBlock(blockData),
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
                                this.ccClose();
                            },
                            __overlayItems (list, emptyLabel) {
                                const items = (list || []).filter((b)=>b && b.id);
                                return items.length ? items : [{ id: 0, label: emptyLabel }];
                            },
                            openHistory () {
                                this.overlayMode = 'history';
                                this.overlayTitle = '历史记录（点一句跳回）';
                                this.overlayList = this.__overlayItems(this.historyList.slice().reverse(), '暂无历史记录');
                                this.overlayShow = true;
                                this.ccClose();
                            },
                            openBookmarks () {
                                this.overlayMode = 'bookmark';
                                this.overlayTitle = '书签（长按删除）';
                                this.overlayList = this.__overlayItems(this.bookmarks.slice(), '暂无书签');
                                this.overlayShow = true;
                                this.ccClose();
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
                                this.readProgress = this.applyHSkip(item.id);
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
                                    const currentBlock = this.getBlockIndex(this.readProgress);
                                    this.currentBlockIndex = currentBlock;
                                    const blocksToLoad = [
                                        currentBlock
                                    ];
                                    if (currentBlock > 0) blocksToLoad.push(currentBlock - 1);
                                    Promise.all(blocksToLoad.map((blockIndex)=>this.loadBlock(blockIndex))).then(()=>resolve()).catch(()=>resolve());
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
                                if (false) return;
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
                            startBackgroundAnimation (newBackground, newCg, newCharacterImg, newCharacter, newContect, progressId, newCharacterScaleClass, newBackgroundScaleClass, textFontSize, newCharacterFaceImg) {
                                if (this.isAnimating) this.finishAnimation();
                                this.isAnimating = true;
                                this.animationStep = 0;
                                this.nextBackground = newBackground;
                                this.nextCg = newCg;
                                this.nextCharacterImg = newCharacterImg;
                                this.nextCharacterFaceImg = newCharacterFaceImg || "";
                                this.nextCharacterScaleClass = newCharacterScaleClass;
                                this.nextBackgroundScaleClass = newBackgroundScaleClass;
                                this.character = newCharacter;
                                this.contect = newContect;
                                this.animatingProgressId = progressId;
                                this.currentTextFontSize = textFontSize;
                                if (false === this.animEnabled) {
                                    if (this.nextBackground) {
                                        this.currentBackground = this.nextBackground;
                                        this.currentBackgroundScaleClass = this.nextBackgroundScaleClass;
                                    }
                                    if (this.nextCg) this.cgimg = this.nextCg;
                                    if (this.nextCharacterImg) {
                                        this.characterimg = this.nextCharacterImg;
                                        this.currentCharacterScaleClass = this.nextCharacterScaleClass;
                                    }
                                    this.characterfaceimg = this.nextCharacterFaceImg || "";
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
                                if (this.animationStep <= 8) {
                                    const opacity = (0.125 * this.animationStep).toFixed(2);
                                    this.maskColor = `rgba(0, 0, 0, ${opacity})`;
                                    this.hideText = true;
                                    if (8 === this.animationStep) {
                                        if (this.nextBackground) this.showNextBackground = true;
                                        if (this.nextCg) this.showNextCg = true;
                                        if (this.nextCharacterImg) this.showNextCharacter = true;
                                        this.characterimg = "";
                                        this.characterfaceimg = "";
                                        this.cgimg = "";
                                        this.displayCharacter = this.character;
                                        this.displayText = "";
                                    }
                                    this.animationStep += 4;
                                } else {
                                    if (!(this.animationStep <= 16)) {
                                        this.perfPrefetchNext(this.animatingProgressId || this.currentPageId);
                                        return void this.finishAnimation();
                                    }
                                    const opacity = ((16 - this.animationStep) * 0.125).toFixed(2);
                                    this.maskColor = `rgba(0, 0, 0, ${opacity})`;
                                    if (16 === this.animationStep) {
                                        if (this.nextBackground) {
                                            this.currentBackground = this.nextBackground;
                                            this.currentBackgroundScaleClass = this.nextBackgroundScaleClass;
                                            this.showNextBackground = false;
                                        }
                                        if (this.nextCg) this.cgimg = this.nextCg;
                                        this.showNextCg = false;
                                        if (this.nextCharacterImg) {
                                            this.characterimg = this.nextCharacterImg;
                                            this.currentCharacterScaleClass = this.nextCharacterScaleClass;
                                        }
                                        this.characterfaceimg = this.nextCharacterFaceImg || "";
                                        this.showNextCharacter = false;
                                        this.hideText = false;
                                    }
                                    this.animationStep += 4;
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
                                this.ccClose();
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
                                this.quickSpeed = 50;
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
                                    if (this.isGoing) {
                                        if (this.contrlcenterShow) this.scheduleNextQuickPage();
                                        else this.nextQuickPage();
                                    }
                                }, this.quickSpeed * 3);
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
                                    if (hiddenJump !== this.readProgress) { this.readProgress = this.applyHSkip(hiddenJump); break; }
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
                            quickback () {
                                if (this.isBacking) { this.stopQuickBack(); this.__lastQuickPersist = 0; this.__quickPersist(); this.loadPage(this.readProgress); }
                                else this.startQuickBack();
                                this.ccClose();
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
                                this.quickSpeed = 50;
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
                                    if (this.isBacking) {
                                        if (this.contrlcenterShow) this.scheduleLastQuickPage();
                                        else this.lastQuickPage();
                                    }
                                }, this.quickSpeed * 3);
                            },
                            async lastQuickPage () {
                                var __gen = this.__quickGen;
                                for (var __qb = 0; __qb < 3; __qb++) {
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'back');
                                    if (null != specialJump) {
                                        if (specialJump !== this.readProgress) this.readProgress = specialJump;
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
                                        this.character = script.speaker || "";
                                        const parsed = this.parseTextFontSize(script.text || "");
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
                                this.__guardEnter(progressId);
                                this.updateImageIfNeeded('cgimg', script.cg || "", 'cg');
                                this.updateImageIfNeeded('characterimg', script.character || "", 'character');
                                        this.updateImageIfNeeded('characterfaceimg', script.characterFace || "", 'characterface');
                                if (this.currentCharacterScaleClass !== characterScaleClass) this.currentCharacterScaleClass = characterScaleClass;
                                this.character = script.speaker || "";
                                const parsed = this.parseTextFontSize(script.text || "");
                                this.contect = parsed.text;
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
                                this.readProgress = this.applyHSkip(this.choose1To);
                                this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose2c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 2);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.applyHSkip(this.choose2To);
                                this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose3c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 3);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.applyHSkip(this.choose3To);
                                this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose4c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 4);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.applyHSkip(this.choose4To);
                                this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            async choose5c () {
                                await this.markPageAsRead(this.readProgress);
                                this.recordChoice(this.readProgress, 5);
                                this.setChooseColors(this.readProgress);
                                this.readProgress = this.applyHSkip(this.choose5To);
                                this.saveOnBlockTransition(this.readProgress);
                                this.loadPage(this.readProgress);
                            },
                            autoplay () {
                                this.isAutoing ? this.stopAutoplay() : this.startAutoplay();
                                this.ccClose();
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
                                    if (this.isAutoing) {
                                        if (this.contrlcenterShow) this.scheduleNextPage();
                                        else this.nextPage();
                                    }
                                }, delay, 'autoplay');
                            },
                            onInit () {
                                this.gameEngine = new _gameEngine.default();
                                this.updateTime();
                                this.ccLoadOrder();
                                this.timeTimer = setInterval(()=>this.updateTime(), 10000); this.loadReadCount(); this.loadBookmarks();
                                this.currentBackgroundScaleClass = 'bg-scale-1';
                                this.currentCharacterScaleClass = 'character-scale-1';
                            },
                            onHide () {
                                if (!this.__exiting) this.__guardClear();
                                this.cancelExitHold();
                                if (!this.__exiting) this.saveReadCount(true);
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                this.perfCancelAll();
                                this.ccBusy = false;
                                this.ccMode = false;
                                this.contrlcenterShow = false;
                                this.ccEdit = false;
                                this.ccDrag = null;
                                this.ccDragId = '';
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
                                this.ccMode = false; this.contrlcenterShow = false; this.ccBusy = false;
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
                                if (!this.__exiting && this.readBlocks[this.currentBlockIndex]) this.markBlockForSave(this.currentBlockIndex);
                                if (!this.__exiting && Object.keys(this.pendingSaves).length > 0) this.savePendingBlocks();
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
                                this.__destroyed = false;
                                this.__exiting = false;
                                if (!this.__cgReceiverInited) { this.__cgReceiverInited = true; var __selfCg = this; var __cgTry = function (n) { if (__selfCg.__destroyed) return; if ((__selfCg.isGoing || __selfCg.isBacking) && n < 10) { setTimeout(function () { __cgTry(n + 1); }, 3000); return; } try { __selfCg.__initCgReceiver(); } catch (e) {} }; setTimeout(function () { __cgTry(0); }, 15000); }
                                try {
                                    var __wdSelf = this;
                                    setTimeout(function () { try { if (!__wdSelf.__destroyed && __wdSelf.displayText && __wdSelf.displayText.indexOf('加载中') >= 0) { __wdSelf.isLoadingScript = false; __wdSelf.isGameEngineLoaded = false; __wdSelf.loadPage(__wdSelf.readProgress || 1); } } catch (e) {} }, 6000);
                                    var progress = await this.getReadProgress();
                                    await this.loadChoiceRecords();
                                    await new Promise((resolve)=>{
                                        var __hbLeft = 2;
                                        var __hbFin = ()=>{ if (--__hbLeft <= 0) resolve(); };
                                        setTimeout(()=>{ __hbLeft = 0; resolve(); }, 800);
                                        try {
                                            _system3.default.get({
                                                key: 'hideSpritesSetting',
                                                success: (data)=>{ this.hideSprites = 'true' === data; if (this.gameEngine) this.gameEngine.hideSprites = this.hideSprites; __hbFin(); },
                                                fail: ()=>__hbFin()
                                            });
                                            _system3.default.get({
                                                key: 'skipHSetting',
                                                success: (data)=>{
                                                    if (null != data) { this.skipH = 'true' === data; if (this.gameEngine) this.gameEngine.skipH = this.skipH; __hbFin(); }
                                                    else _system3.default.get({
                                                        key: 'contentBlockSetting',
                                                        success: (old)=>{ this.skipH = 'true' === old; if (this.gameEngine) this.gameEngine.skipH = this.skipH; __hbFin(); },
                                                        fail: ()=>__hbFin()
                                                    });
                                                },
                                                fail: ()=>__hbFin()
                                            });
                                        } catch (e) { __hbLeft = 0; resolve(); }
                                    });
                                    this.readProgress = this.applyHSkip(progress);
                                    this.currentPageId = this.readProgress;
                                    this.lastSavedProgress = progress;
                                    var __slotTry = (n)=>{ if (this.__destroyed) return; if ((this.isGoing || this.isBacking) && n < 10) { setTimeout(()=>__slotTry(n + 1), 2500); return; } this.loadSaveSlots(); }; setTimeout(()=>__slotTry(0), 12000);
                                    if (!this.gameEngine) this.gameEngine = new _gameEngine.default();
                                    this.gameEngine.hideSprites = this.hideSprites;
                                    this.gameEngine.skipH = this.skipH;
                                    if (!this.isGameEngineLoaded) {
                                        const loadSuccess = await this.gameEngine.loadGameScript();
                                        this.isGameEngineLoaded = loadSuccess;
                                        if (!loadSuccess) this.displayText = "脚本加载失败";
                                    }
                                    if (this.isGameEngineLoaded) this.loadPage(this.readProgress);
                                    var __deferSelf = this;
                                    setTimeout(async function () {
                                        try {
                                            if (__deferSelf.__destroyed || __deferSelf.__exiting) return;
                                            await __deferSelf.loadAllSettings();
                                            if (__deferSelf.gameEngine) { __deferSelf.gameEngine.hideSprites = __deferSelf.hideSprites; __deferSelf.gameEngine.skipH = __deferSelf.skipH; }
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
                                    _system5.default.getInfo({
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
                                if (d < 800) d = 800;
                                if (d > 8000) d = 8000;
                                return d;
                            },
                            perfPunctPause (ch) {
                                if (!this.smartTiming || !ch) return 0;
                                if ('。！？…'.indexOf(ch) >= 0) return 1;
                                if ('，、；：'.indexOf(ch) >= 0) return 1;
                                return 0;
                            },
                            async perfPrefetchNext (progressId, retry) {
                                if (!this.smartPreload || !this.gameEngine) return;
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
                                    var __setDone = false;
                                    var __setFin = ()=>{ if (!__setDone) { __setDone = true; resolve(); } };
                                    setTimeout(__setFin, 3000);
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
                                        },
                                        {
                                            key: 'hideSpritesSetting',
                                            prop: 'hideSprites',
                                            type: 'boolean'
                                        },
                                        {
                                            key: 'skipHSetting',
                                            prop: 'skipH',
                                            type: 'boolean'
                                        }
                                    ];
                                    let loadedCount = 0;
                                    var __setQueue = settings.slice();
                                    var __setRunning = 0;
                                    var __setPump = ()=>{
                                        while (__setRunning < 4 && __setQueue.length) {
                                            const { key, prop, type } = __setQueue.shift();
                                            __setRunning++;
                                            let __jobDone = false;
                                            let __jobFin = ()=>{
                                                if (__jobDone) return;
                                                __jobDone = true;
                                                __setRunning--;
                                                loadedCount++;
                                                if (loadedCount === settings.length) __setFin();
                                                __setPump();
                                            };
                                            setTimeout(__jobFin, 800);
                                            try {
                                                _system3.default.get({
                                                    key,
                                                    success: (data)=>{
                                                        if (null != data) if ('number' === type) this[prop] = Number(data);
                                                        else if ('boolean' === type) this[prop] = 'true' === data;
                                                        else this[prop] = data;
                                                        __jobFin();
                                                    },
                                                    fail: ()=>__jobFin()
                                                });
                                            } catch (e) { __jobFin(); }
                                        }
                                    };
                                    __setPump();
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
                                this.ccClose();
                            },
                            loadSlot (slotIndex) {
                                this.pageloading();
                                _system3.default.get({
                                    key: `p${slotIndex}`,
                                    success: async (data)=>{
                                        const savedProgress = Number(data) || 1;
                                        await this.handleBlockChange(savedProgress);
                                        this.readProgress = this.applyHSkip(savedProgress);
                                        this.loadPage(this.readProgress);
                                        this.loadShow = false;
                                        this.ccClose();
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
                                this.ccClose();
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
                            __guardEnter (pageId) {
                                return;
                                try {
                                    if (!pageId) return;
                                    var g = this.__guard;
                                    this.__guard = { page: pageId, count: g && g.page === pageId ? g.count + 1 : 1 };
                                    _system3.default.set({ key: 'crashGuard', value: JSON.stringify(this.__guard) });
                                    if (this.__guardTimer) clearTimeout(this.__guardTimer);
                                    var self = this;
                                    this.__guardTimer = setTimeout(function () {
                                        try {
                                            if (!self.__destroyed) {
                                                self.__guard = null;
                                                _system3.default.set({ key: 'crashGuard', value: '' });
                                            }
                                        } catch (e) {}
                                    }, 4000);
                                } catch (e) {}
                            },
                            __guardClear () {
                                return;
                                try {
                                    if (this.__guardTimer) clearTimeout(this.__guardTimer);
                                    this.__guard = null;
                                    _system3.default.set({ key: 'crashGuard', value: '' });
                                } catch (e) {}
                            },
                            __guardRead () {
                                return new Promise((resolve)=>{
                                    var done = false;
                                    var fin = (v)=>{ if (!done) { done = true; resolve(v); } };
                                    setTimeout(()=>fin(null), 800);
                                    try {
                                        _system3.default.get({
                                            key: 'crashGuard',
                                            success: (data)=>{
                                                try { fin(data ? JSON.parse(data) : null); } catch (e) { fin(null); }
                                            },
                                            fail: ()=>fin(null)
                                        });
                                    } catch (e) { fin(null); }
                                });
                            },
                            __markReadFast (progressId) {
                                try {
                                    const blockIndex = this.getBlockIndex(progressId);
                                    const offset = this.getBlockOffset(progressId);
                                    if (!this.readBlocks[blockIndex]) { this.markPageAsRead(progressId); return; }
                                    if (!this.readBlocks[blockIndex][offset]) {
                                        this.readBlocks[blockIndex][offset] = true;
                                        this.readCount++;
                                        this.pendingSaves[blockIndex] = this.readBlocks[blockIndex];
                                        if (0 === offset % 50) { this.preloadAdjacentBlocks(progressId); this.smartCleanBlocks(progressId); }
                                    }
                                } catch (e) {}
                            },
                            __quickPersist () {
                                var now = Date.now();
                                if (this.__lastQuickPersist && now - this.__lastQuickPersist < 5000) return;
                                this.__lastQuickPersist = now;
                                try { this.savePendingBlocks(); } catch (e) {}
                                try { this.saveProgressToStorage(); } catch (e) {}
                                try { this.saveReadCount(true); } catch (e) {}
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
                                this.__guardEnter(progressId);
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
                                    const newCharacter = script.speaker || "";
                                    const newContect = script.text || "";
                                    const newCg = script.cg || "";
                                    const newCharacterImg = script.character || "";
                                    const newCharacterFaceImg = script.characterFace || "";
                                    const parsed = this.parseTextFontSize(newContect);
                                    const actualContect = parsed.text;
                                    const textFontSize = parsed.fontSize;
                                    const shouldAnimate = !this.quickMode && newBackground && newBackground !== this.currentBackground;
                                    if (shouldAnimate) {
                                        this.startBackgroundAnimation(newBackground, newCg, newCharacterImg, newCharacter, actualContect, progressId, characterScaleClass, backgroundScaleClass, textFontSize, newCharacterFaceImg);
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
                                        this.updateImageIfNeeded('cgimg', newCg, 'cg');
                                        this.updateImageIfNeeded('characterimg', newCharacterImg, 'character');
                                        this.updateImageIfNeeded('characterfaceimg', newCharacterFaceImg, 'characterface');
                                        if (this.currentCharacterScaleClass !== characterScaleClass) this.currentCharacterScaleClass = characterScaleClass;
                                        this.character = newCharacter;
                                        this.contect = actualContect;
                                        this.currentTextFontSize = textFontSize;
                                        this.setChoiceData(script, progressId);
                                        this.displayCharacter = this.character;
                                        this.isPageRead(progressId).then((viewed)=>this.viewed = viewed).catch(()=>this.viewed = false);
                                        this.currentPageId = progressId;
                                        if (this.flashbangPages.includes(progressId)) {
                                            this.waitForFlashbang = true;
                                            this.displayCharacter = "";
                                            this.displayText = "";
                                        } else this.startTypewriter();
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
                                const __tick = 50;
                                const __pauseTicks = Math.max(1, Math.ceil(Math.max(30, this.textSpeed * 6) / __tick));
                                let __carry = 0;
                                this.typewriterTimer = this.perfInterval(()=>{
                                    if (false) return;
                                    if (this.perf.typePause > 0) {
                                        this.perf.typePause--;
                                        return;
                                    }
                                    if (this.currentTextIndex < this.contect.length) {
                                        __carry += __tick / Math.max(1, this.textSpeed);
                                        const __step = Math.max(1, Math.floor(__carry));
                                        __carry -= __step;
                                        const __from = this.currentTextIndex;
                                        const __n = Math.min(this.contect.length, __from + __step);
                                        this.displayText = this.contect.slice(0, __n);
                                        this.currentTextIndex = __n;
                                        var __pause = 0;
                                        for (var __p = Math.ceil((__from + 1) / 6) * 6; __p <= __n; __p += 6) {
                                            if (this.perfPunctPause(this.contect[__p - 1]) > 0) __pause += __pauseTicks;
                                        }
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
                                var __now = Date.now();
                                if (this.__advBusy) return;
                                if (this.__advLastAt && __now - this.__advLastAt < 200) return;
                                if (this.isTyping) return;
                                if (this.isAnimating) {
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
                                            this.saveOnBlockTransition(this.readProgress);
                                            await this.loadPage(this.readProgress);
                                            return;
                                        }
                                    }
                                    await this.markPageAsRead(this.readProgress);
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'next');
                                    if (null != specialJump) {
                                        this.readProgress = this.applyHSkip(specialJump);
                                        this.saveOnBlockTransition(this.readProgress);
                                        await this.loadPage(this.readProgress);
                                        return;
                                    }
                                    if (!this.choose) {
                                        this.readProgress++; this.readProgress = this.applyHSkip(this.readProgress);
                                        this.saveOnBlockTransition(this.readProgress);
                                        await this.loadPage(this.readProgress);
                                    }
                                } finally{
                                    this.__advBusy = false;
                                }
                            },
                            async jumpToNextChoice () {
                                if (this.isLoadingScript || this.isAnimating || this.isGoing || this.isBacking || this.isAutoing) return;
                                if (this.choose) return;
                                this.ccClose();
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
                                    this.readProgress = this.applyHSkip(target);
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
                            onExitHoldStart (evt) {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                var _tp = null;
                                if (evt) {
                                    if (evt.touches && evt.touches.length) _tp = evt.touches[0];
                                    else if (evt.changedTouches && evt.changedTouches.length) _tp = evt.changedTouches[0];
                                    else if (typeof evt.clientX === 'number') _tp = evt;
                                }
                                if (_tp && typeof _tp.clientX === 'number' && typeof _tp.clientY === 'number') {
                                    this._swipeStartX = _tp.clientX;
                                    this._swipeStartY = _tp.clientY;
                                }
                                if (this.exitHoldTimer) return;
                                if (this.showWelcome || this.contrlcenterShow) return;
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
                            },
                            cancelExitHold () {
                                if (this.exitHoldTimer) {
                                    clearInterval(this.exitHoldTimer);
                                    this.exitHoldTimer = null;
                                }
                                this.exitHoldActive = false;
                                this.exitHoldProgress = 0;
                            },
                            onPageTouchEnd (evt) {
                                this.cancelExitHold();
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                var _tp = null;
                                if (evt) {
                                    if (evt.changedTouches && evt.changedTouches.length) _tp = evt.changedTouches[0];
                                    else if (evt.touches && evt.touches.length) _tp = evt.touches[0];
                                    else if (typeof evt.clientX === 'number') _tp = evt;
                                }
                                var _sx = this._swipeStartX;
                                var _sy = this._swipeStartY;
                                this._swipeStartX = null;
                                this._swipeStartY = null;
                                if (!_tp || typeof _sx !== 'number' || typeof _sy !== 'number') return;
                                if (typeof _tp.clientX !== 'number' || typeof _tp.clientY !== 'number') return;
                                var _dx = _tp.clientX - _sx;
                                var _dy = _tp.clientY - _sy;
                                if (Math.abs(_dy) >= 40 && Math.abs(_dy) > Math.abs(_dx) && !this.contrlcenterShow && (_dy > 0 || 'capsule' === this.shapeName)) {
                                    var self = this;
                                    setTimeout(()=>{ self.pageSwipe({ direction: 'down' }); }, 50);
                                }
                            },
                            onPageTouchCancel () {
                                this.cancelExitHold();
                                this._swipeStartX = null;
                                this._swipeStartY = null;
                            },
                            __exitToIndex () {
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
                                this.ccMode = false;
                                this.ccBusy = false;
                                this.overlayShow = false;
                                this.loadShow = false;
                                this.saveShow = false;
                                try { this.__guardClear(); } catch (e) {}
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
                            exitGame () {
                                this.__exitToIndex();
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
                                this.ccEdit = false;
                                this.contrlcenterShow = false;
                                this.ccMode = false;
                                this.pageloading();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                _system4.default.push({
                                    uri: 'pages/settings'
                                });
                            },
                            lctRoute () {
                                this.ccEdit = false;
                                this.contrlcenterShow = false;
                                this.ccMode = false;
                                this.pageloading();
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                _system4.default.push({
                                    uri: 'pages/lct'
                                });
                            },
                            indexRoute () {
                                this.__exitToIndex();
                            },
                            pageloading () {
                                this.currentBackground = "/common/bcgi/bg_placeholder.jpg";
                                this.currentBackgroundScaleClass = 'bg-scale-1';
                                this.characterimg = "";
                                this.characterfaceimg = "";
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
                            ccOpen () {
                                this.ccMode = false;
                                this.ccBusy = false;
                                this.ccEdit = false;
                                this.ccDrag = null;
                                this.contrlcenterShow = true;
                            },
                            ccClose () {
                                this.contrlcenterShow = false;
                                this.ccMode = false;
                                this.ccEdit = false;
                                this.ccBusy = false;
                                this.ccDrag = null;
                                this.ccDragId = '';
                            },
                            ccSettle () {
                                this.ccMode = false;
                                this.ccBusy = false;
                            },
                            ccSettleClose () {
                                this.ccClose();
                            },
                            ccPointXY (evt) {
                                if (!evt) return null;
                                var t = (evt.touches && evt.touches[0]) || (evt.changedTouches && evt.changedTouches[0]) || evt;
                                var pick = function (names) {
                                    for (var i = 0; i < names.length; i++) {
                                        var v = t[names[i]];
                                        if ('number' === typeof v && isFinite(v)) return v;
                                    }
                                    return null;
                                };
                                var y = pick([
                                    'clientY',
                                    'pageY',
                                    'offsetY',
                                    'y'
                                ]);
                                if (null === y) return null;
                                var x = pick([
                                    'clientX',
                                    'pageX',
                                    'offsetX',
                                    'x'
                                ]);
                                return {
                                    x: x,
                                    y: y
                                };
                            },
                            ccTouchStart () {},
                            ccTouchMove () {},
                            ccTouchEnd () {},
                            ccOrderList () {
                                var o = this.ccOrder;
                                if (!o || o.length !== CC_IDS.length) return CC_IDS;
                                for (var i = 0; i < CC_IDS.length; i++) if (o.indexOf(CC_IDS[i]) < 0) return CC_IDS;
                                return o;
                            },
                            ccLoadOrder () {
                                var self = this;
                                try {
                                    _system3.default.get({
                                        key: 'ccOrderV1',
                                        success: (data)=>{
                                            try {
                                                var arr = JSON.parse(data);
                                                if (Array.isArray(arr)) {
                                                    if (arr.length === CC_IDS.length && CC_IDS.every((id)=>arr.indexOf(id) >= 0)) self.ccOrder = arr;
                                                    else if (arr.length === CC_OLD14.length && CC_OLD14.every((id)=>arr.indexOf(id) >= 0)) self.ccOrder = [
                                                        'auto',
                                                        'ff'
                                                    ].concat(arr);
                                                }
                                            } catch (e) {}
                                        },
                                        fail: ()=>{}
                                    });
                                } catch (e) {}
                            },
                            ccSaveOrder () {
                                try {
                                    _system3.default.set({
                                        key: 'ccOrderV1',
                                        value: JSON.stringify(this.ccOrderList())
                                    });
                                } catch (e) {}
                            },

                            ccStopAll () {
                                this.stopAutoplay();
                                this.stopQuickGo();
                                this.stopQuickBack();
                                this.ccClose();
                            },
                            ccSlotId (s) {
                                return this.ccOrderList()[s];
                            },
                            ccStateOn (id) {
                                if ('auto' === id) return this.isAutoing;
                                if ('ff' === id) return this.isGoing;
                                if ('rew' === id) return this.isBacking;
                                return false;
                            },
                            ccSlotName (s) {
                                return CC_NAMES[this.ccSlotId(s)] || '';
                            },
                            ccSlotDesc (s) {
                                var id = this.ccSlotId(s);
                                if ('auto' === id || 'ff' === id || 'rew' === id) return this.ccStateOn(id) ? '已开启' : '已关闭';
                                return CC_DESCS[id] || '';
                            },
                            ccSlotIcon (s) {
                                var id = this.ccSlotId(s);
                                if (this.ccStateOn(id)) return '/common/cc/stop_d.png';
                                return CC_ICONS[id] || '';
                            },
                            ccCapClass (s) {
                                return 'cc-cap' + (this.ccDragId && this.ccDragId === this.ccSlotId(s) ? ' cc-dim' : '');
                            },
                            ccCapIcoClass (s) {
                                return 'cc-cap-ico' + (this.ccStateOn(this.ccSlotId(s)) ? ' cc-circ-on' : '');
                            },
                            ccBtnClass (s) {
                                return 'cc-btn' + (this.ccDragId && this.ccDragId === this.ccSlotId(s) ? ' cc-dim' : '');
                            },
                            ccCircClass (s) {
                                return 'cc-circ' + (this.ccStateOn(this.ccSlotId(s)) ? ' cc-circ-on' : '');
                            },
                            ccGhostStyle () {
                                return 'left: ' + this.ccDragOX + 'px; top: ' + this.ccDragOY + 'px; transform: {"translateX":"' + this.ccDragDX + 'px","translateY":"' + this.ccDragDY + 'px"}; z-index: 30;';
                            },
                            ccGhostIcon () {
                                return CC_ICONS[this.ccDragId] || '';
                            },
                            ccGhostName () {
                                return CC_NAMES[this.ccDragId] || '';
                            },
                            ccTapSlot (s, evt) {
                                if (this.ccSuppressSlot === s) {
                                    this.ccSuppressSlot = -1;
                                    return;
                                }
                                if (this.ccEdit) return;
                                var id = this.ccSlotId(s);
                                if ('auto' === id) this.ccAuto(evt);
                                else if ('ff' === id) this.ccGo(evt);
                                else if ('rew' === id) this.ccBack(evt);
                                else if ('stop' === id) this.ccStopAll();
                                else if ('next' === id) this.ccNext(evt);
                                else if ('qsave' === id) this.quickSave(evt);
                                else if ('qload' === id) this.loadStart(1, evt);
                                else if ('history' === id) this.openHistory(evt);
                                else if ('save' === id) this.saveconShow(evt);
                                else if ('load' === id) this.loadconShow(evt);
                                else if ('addbm' === id) this.addBookmark(evt);
                                else if ('bm' === id) this.openBookmarks(evt);
                                else if ('flow' === id) this.lctRoute(evt);
                                else if ('settings' === id) this.settingsRoute(evt);
                                else if ('home' === id) this.indexRoute(evt);
                                else if ('close' === id) this.ccClose();
                            },
                            ccSlotTouchStart (s, evt) {
                                if (this.ccSess) return;
                                var p = this.ccPointXY(evt);
                                if (!p) return;
                                var sess = {
                                    slot: s,
                                    x0: p.x,
                                    y0: p.y,
                                    live: false,
                                    longFired: false,
                                    mode: 'pending'
                                };
                                this.ccSess = sess;
                                if (this.ccEdit) {
                                    sess.mode = 'drag';
                                    return;
                                }
                                this.perfCancel('ccbt');
                                var self = this;
                                this.perfTimeout(()=>{ self.ccLongFire(); }, 500, 'ccbt');
                            },
                            ccLongFire () {
                                var sess = this.ccSess;
                                if (!sess || 'pending' !== sess.mode) return;
                                sess.mode = 'drag';
                                sess.longFired = true;
                                this.ccEdit = true;
                                this.ccBeginDrag(sess);
                                this.ccSuppressSlot = sess.slot;
                            },
                            ccBeginDrag (sess) {
                                var r = CC_RECTS[sess.slot];
                                this.ccDragId = this.ccSlotId(sess.slot);
                                this.ccDragOX = r.x;
                                this.ccDragOY = r.y;
                                this.ccDragPendDX = 0;
                                this.ccDragPendDY = 0;
                                this.ccDragDX = 0;
                                this.ccDragDY = 0;
                            },
                            ccSlotTouchMove (evt) {
                                var sess = this.ccSess;
                                if (!sess) return;
                                var p = this.ccPointXY(evt);
                                if (!p) return;
                                var dx = p.x - sess.x0, dy = p.y - sess.y0;
                                if ('pending' === sess.mode) {
                                    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
                                        this.perfCancel('ccbt');
                                        this.ccSess = null;
                                    }
                                    return;
                                }
                                if (!sess.live) {
                                    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
                                    sess.live = true;
                                    if (!this.ccDragId) this.ccBeginDrag(sess);
                                    this.ccSuppressSlot = sess.slot;
                                }
                                this.ccDragSetPos(dx, dy);
                            },
                            ccDragSetPos (dx, dy) {
                                this.ccDragPendDX = dx;
                                this.ccDragPendDY = dy;
                                var now = Date.now();
                                if (now - this.ccDragLastW >= 33) {
                                    this.perfCancel('ccbw');
                                    this.ccDragFlushPos();
                                } else if (!this.perf || !this.perf.timers['ccbw']) {
                                    var self = this;
                                    this.perfTimeout(()=>{ self.ccDragSetPos(self.ccDragPendDX, self.ccDragPendDY); }, 33 - (now - this.ccDragLastW), 'ccbw');
                                }
                            },
                            ccDragFlushPos () {
                                var dx = this.ccDragPendDX, dy = this.ccDragPendDY;
                                if (dx === this.ccDragDX && dy === this.ccDragDY) return;
                                if ((dx || dy) && Math.abs(dx - this.ccDragDX) < 3 && Math.abs(dy - this.ccDragDY) < 3) return;
                                this.ccDragDX = dx;
                                this.ccDragDY = dy;
                                this.ccDragLastW = Date.now();
                            },
                            ccDropTarget (from, dx, dy) {
                                var r = CC_RECTS[from];
                                var cx = r.x + r.w / 2 + dx, cy = r.y + r.h / 2 + dy;
                                for (var i = 0; i < CC_RECTS.length; i++) {
                                    var t = CC_RECTS[i];
                                    if (cx >= t.x && cx < t.x + t.w && cy >= t.y && cy < t.y + t.h) return i;
                                }
                                return from;
                            },
                            ccSlotTouchEnd (evt) {
                                var sess = this.ccSess;
                                if (!sess) return;
                                this.ccSess = null;
                                this.perfCancel('ccbt');
                                if ('drag' !== sess.mode) return;
                                this.perfCancel('ccbw');
                                if (sess.live || sess.longFired) {
                                    this.ccDragFlushPos();
                                    var order = this.ccOrderList().slice();
                                    var from = sess.slot;
                                    var target = this.ccDropTarget(from, this.ccDragDX, this.ccDragDY);
                                    if (target !== from && target >= 0) {
                                        var other = order[target];
                                        order[target] = order[from];
                                        order[from] = other;
                                        this.ccOrder = order;
                                        this.ccSaveOrder();
                                    }
                                }
                                this.ccDragId = '';
                                this.ccDragDX = 0;
                                this.ccDragDY = 0;
                                this.ccDragPendDX = 0;
                                this.ccDragPendDY = 0;
                            },
                            ccEditDone () {
                                this.ccEdit = false;
                            },
                            ccEditReset () {
                                this.ccOrder = null;
                                try {
                                    _system3.default.set({
                                        key: 'ccOrderV1',
                                        value: ''
                                    });
                                } catch (e) {}
                            },

                            ccAuto () {
                                if (this.isBacking || this.isGoing) return;
                                this.autoplay();
                            },
                            ccGo () {
                                if (this.isAutoing || this.isBacking) return;
                                this.ccSettleClose();
                                this.quickgo();
                            },
                            ccBack () {
                                if (this.isAutoing || this.isGoing) return;
                                this.ccSettleClose();
                                this.quickback();
                            },
                            ccNext () {
                                if (this.isAutoing || this.isGoing || this.isBacking) return;
                                this.jumpToNextChoice();
                            },
                            hidecontrlcenter () {
                                this.ccClose();
                            },
                            pageSwipe (e) {
                                if (this.overlayShow || this.loadShow || this.saveShow) return;
                                if (this.isEnding) return;
                                if (this.isFlashActive) return;
                                if ('right' === e.direction && this.readProgress > 1 && false === this.contrlcenterShow && true === this.pageShow && !this.isAnimating) {
                                    const specialJump = this.checkSpecialJump(this.readProgress, 'back');
                                    if (null != specialJump) {
                                        if (specialJump !== this.readProgress) this.readProgress = specialJump;
                                        this.loadPage(this.readProgress);
                                    } else {
                                        this.readProgress--;
                                        this.loadPage(this.readProgress);
                                    }
                                } else if ('down' === e.direction) {
                                    if (this.isAnimating) this.finishAnimation();
                                    this.ccOpen();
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
                                if ('right' === e.direction) this.ccClose();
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
                                    var __chDone = false;
                                    var __chFin = ()=>{ if (!__chDone) { __chDone = true; resolve(); } };
                                    setTimeout(__chFin, 800);
                                    _system3.default.get({
                                        key: 'branchChoices',
                                        success: (data)=>{
                                            try {
                                                this.branchConfig.choices = JSON.parse(data);
                                            } catch (e) {
                                                this.branchConfig.choices = {};
                                            }
                                            __chFin();
                                        },
                                        fail: ()=>{
                                            this.branchConfig.choices = {};
                                            __chFin();
                                        }
                                    });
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
                                    var __rpDone = false;
                                    var __rpFin = (v)=>{ if (!__rpDone) { __rpDone = true; resolve(v); } };
                                    setTimeout(()=>__rpFin(1), 800);
                                    try {
                                        _system3.default.get({
                                            key: 'readProgress',
                                            success: (data)=>__rpFin(Number(data) || 1),
                                            fail: ()=>__rpFin(1)
                                        });
                                    } catch (e) { __rpFin(1); }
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
        __ack2({ type: 'hamidashi.app.hello-ok', requestId: msg.requestId || '', protocol: 1, appVersion: '1.0.11', versionCode: 14, features: ['packs', 'sync3'], syncProtocol: 3, maxChunkBytes: 9000, chunkBytes: 9000, receiveWindow: 4 });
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
                                        _vm_.onExitHoldStart(evt);
                                    },
                                    touchend: function(evt) {
                                        _vm_.onPageTouchEnd(evt);
                                    },
                                    touchcancel: function(evt) {
                                        _vm_.onPageTouchCancel(evt);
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
                                            _vm_.onExitHoldEnd(evt);
                                        },
                                        touchcancel: function(evt) {
                                            _vm_.onExitHoldEnd(evt);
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
                                            ],
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                }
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
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "character-container"
                                            ],
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                }
                                        }
                                    }, [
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
                                            ],
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                }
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
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "character-container"
                                            ],
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: function() {
                                                    const $classValue$ = "characterfaceimg next-characterface " + _vm_.nextCharacterScaleClass;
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
                                    ])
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
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                },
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
                                                            events: {
                                                                touchend: function(evt) {
                                                                }
                                                            },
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
                                                events: {
                                                    touchend: function(evt) {
                                                    }
                                                },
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
                                            ]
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
                                                            aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return _vm_.contrlcenterShow && !_vm_.isAnimating && !_vm_.isEnding; } } }, function() { return [ aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["page1"], events: { swipe: function(evt) { return _vm_.controlCenterSwipe(evt); } } } }, [ aiot.__ce__("scroll", { __vm__: _vm_, __opts__: { id: "mainScroll", classList: ["scroll"], scrollY: function() { return true; }, bounces: function() { return true; } } }, [ aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load2"], value: function() { return _vm_.nowTime + " | 第" + _vm_.readProgress + "页 · 已读" + _vm_.readCount + "页" + (_vm_.progressPercent ? " · " + _vm_.progressPercent + "%" : ""); } } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.hidecontrlcenter(evt); } }, value: "返回" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.autoplay(evt); } }, value: function() { return _vm_.isAutoing ? "停止自动播放" : "自动播放"; } } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.quickgo(evt); } }, value: function() { return _vm_.isGoing ? "停止快进" : "快进"; } } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.quickback(evt); } }, value: function() { return _vm_.isBacking ? "停止快退" : "快退"; } } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.ccStopAll(evt); } }, value: "停止" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.jumpToNextChoice(evt); } }, value: "下一选项" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.quickSave(evt); } }, value: "快速存档" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.loadStart(1, evt); } }, value: "快速读档" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.openHistory(evt); } }, value: "历史记录" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.saveconShow(evt); } }, value: "保存" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.loadconShow(evt); } }, value: "加载" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.addBookmark(evt); } }, value: "加书签" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.openBookmarks(evt); } }, value: "书签" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.lctRoute(evt); } }, value: "流程图" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.settingsRoute(evt); } }, value: "设置" } }, []), aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["load"], events: { click: function(evt) { return _vm_.indexRoute(evt); } }, value: "返回主页" } }, []) ]) ]) ]; }),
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
