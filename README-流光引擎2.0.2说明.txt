流光引擎 2.0.2 优化版引擎原文件
================================
基准：甜蜜女友三 code49 手环包（amakano3-code49-band/）
常轨 UI 大变版单独一份（hamidashi-code14-band-ui/，含 cgdiag 页、深蓝大字列表菜单）
真爱 code20、谜语 code50 与甜三同引擎，仅剧本/资源/hRanges 区间不同，未重复收录。
不含游戏剧本与 CG/立绘资源。注意：detail.js 内嵌 hRanges 区间表和游戏名等游戏数据，套新游戏时要换。

文件：app.js、manifest.json、manifest-watch.json、config-watch.json、i18n/、
pages/index|detail|settings|more|lct(流程图)|cgs(鉴赏)|cgimport|about 的 .js（编译后单文件页，含模板+样式+逻辑）。

2.0.2 配方清单
- 入口串行：onShow 只串行读进度/分支/隐藏立绘开关，首帧背景+文字，CG/立绘延 400ms
- CG 接收器延后 15 秒（全部页面），存档槽延后读
- 设置存储串行小批读（每批4个+800ms超时），保存只写改过的 key
- 内容屏蔽=跳 H 片段：hRanges 区间表，顺序前进/快进/选项跳转/继续落入 H 段都跳
- 隐藏立绘开关 hideSpritesSetting
- 胶囊上滑开菜单；下滑开菜单；纵向滑动永不关菜单（只滚列表），关菜单点「返回」或右滑
- detail board 不写宽高，cgimg 写死表型尺寸（手环336x480）；page1 写死尺寸
- logo 必须 RGBA（调色板 logo 会装不上），立绘调色板可以
- manifest 必须声明 system.device（代码 require 了就必须声明）
- 无 CSS transition/animation，转场 JS 逐帧
- 快进合并：150ms 走3页只渲染落点，10秒批量落盘；退出只存一遍；书签 overlay 守卫

四表型几何
- 手环 band 336x480（9 Pro/10 Pro）
- 圆表 round 466x466
- 胶囊 capsule 192x490
- 红米 rw6 432x514

脸层 left（各游戏不同，勿抄）
- 甜三：手环70 圆表138 胶囊-4 红米111
- 谜语：手环70 圆表135 胶囊-2 红米118
- 常轨：手环70 圆表135 胶囊-2 红米118
- 真爱：手环70（196x480,top60）胶囊-4（200x490）红米111
