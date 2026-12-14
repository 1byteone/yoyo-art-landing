# YOYO 视觉系统扩展方向：高质量图片与视频参考

> 前提：16 场景、透明前景、16 模块、6 核心视频、落地页已完成。以下只列**新增价值高**的方向，不重复已有资产。全部沿用既有 Style Lock：主紫 #7139E8、柠檬绿 #B8F32F 小面积焦点、暖灰白背景、左前上方等距平行投影、方形基座与积木凸点、细描边、哑光纸模型质感、2–3 头身小人、白色圆润机器人配紫色面罩、无可读文字。

## S 级：最值得先做（补齐品牌与传播短板）

### I-09 Hero 主视觉三件套（桌面 / 移动 / 社交分享）

- 用途：官网首屏静态兜底、OG 分享图、应用商店与社交封面。目前只有视频，没有一张可直接投放的静态 KV。
- 规格：桌面 2560×1080、移动 1080×1920、分享 1200×630；上半部留标题安全区，下半部倾斜卡片墙 + 透明前景压下缘。
- Prompt 要点：`static hero key visual, tilted wall of white cards with tiny purple-lime isometric scenes in lower half, enlarged foreground cluster overlapping bottom edge, generous warm off-white negative space above for typography, no text, editorial composition`
- 风险：低。卡片内场景会被模型重绘，只作氛围不作细节展示。

### I-10 吉祥物角色表 + 表情贴纸组

- 用途：把白色机器人升级为品牌 IP；同时解决 14 场景机器人比例偏大的问题，给出标准小比例版本。
- 规格：角色表 2048×2048（正面/侧面/背面/四分之三 + 8 个动作）；贴纸组 12 枚透明 PNG（挥手、思考、庆祝、搬运方块、指向、睡觉等）。
- Prompt 要点：`character sheet of one rounded white robot with purple visor and lime chest light, consistent proportions, eight poses in a clean grid, plus tiny 2.5-head-tall human companions, flat matte shading, thin outlines, plain warm off-white background, no text`
- 风险：中。同一角色多姿态易漂移，需以 03 机器人实验室为参考并逐格 QA。

### I-11 应用方向 Mockup 四件套

- 用途：证明视觉系统能落到真实载体，作品集与提案最有说服力的一组。
- 内容：① 海报墙（美术馆白墙挂 3 张场景海报）② App 引导页（手机框内场景 + 空白文案区）③ 演示文稿封面（笔记本屏幕 + 桌面小模块）④ 展位（等距展台、灯箱、立体字块留空）。
- 规格：各 1920×1280；所有文字区留空，后期排字，杜绝假字。
- Prompt 要点：`isometric application mockup, [carrier] displaying purple-lime modular scene artwork, blank white areas reserved for typography, soft studio shadows, warm off-white environment, no readable text`
- 风险：中。载体透视与插画等距视角需统一，优先做海报墙与 App 两张验证。

### I-12 图标系统 24 枚

- 用途：落地页与产品 UI 直接可用，是资产库从“插画”升级为“系统”的关键一步。
- 内容：建造、连接、节点、图层、场景、模块、机器人、数据、协作、发布等 24 个概念；统一 2px 紫色描边、柠檬绿单点缀、圆角几何。
- 规格：资产表 2048×2048（6×4），再拆 24 枚透明 PNG。
- Prompt 要点：`coherent icon set, 24 minimal geometric icons in a strict grid, purple line icons with one lime accent each, rounded corners, consistent stroke weight, plain white background, no text, no labels`
- 风险：中高。模型画图标易不一致，需拆分后逐枚筛选，必要时矢量重描。

### V-07 品牌片头 Logo Sting（5–10 秒）

- 用途：所有视频的统一开场，品牌识别度最高的一段动态资产。
- 分镜：散落模块滑入 → 拼成紫色立方体 → 柠檬绿方块落下点亮 → 立方体静止，下方留字幕/Logo 安全区。
- Prompt 要点：`modules slide in and assemble into one purple cube, final lime cube drops and lights the scene, locked isometric camera, clean negative space below for logo, calm premium motion, no text`
- 风险：低。动作单一、几何明确。

### V-08 竖屏社交循环三件套（9:16）

- 用途：小红书/抖音/Reels 投放；现有视频全是横屏，竖屏是明确缺口。
- 内容：① 竖版模块搭建 ② 竖版 Workflow 点亮 ③ 竖版 Motion Poster 呼吸；主体居中偏下，上方留标题区。
- 风险：低。复用已验证的 V-03/V-04/V-05 动作逻辑，只改画幅与构图。

### V-09 Prompt-to-Scene 产品演示（10 秒）

- 用途：把“AI 生成场景”的产品故事讲清楚，适合落地页功能区。
- 分镜：空白画布 + 光标 → 抽象提示条（无字）→ 模块逐个生成落位 → 完整岛屿 + 前景升起。
- Prompt 要点：`blank canvas interface with abstract prompt bar, modular island generates block by block in isometric view, lime nodes light up as each part completes, no readable text, locked camera`
- 风险：中。界面元素易生成假字，必须强调 abstract bars only。

### V-10 三层视差长卷（10 秒）

- 用途：首屏滚动叙事或展厅大屏；把已有透明前景的价值放大。
- 分镜：背景卡片墙慢移、中景 16 岛屿横向展开、前景树木平台反向漂移，三层速度差形成深度。
- 风险：中。层间遮挡关系需在 Prompt 中明确写死。

## A 级：扩展世界观与复用面

### I-13 等距城市全景图

16 座岛屿由桥、管道与节点连成一座城市，作世界观总图与长卷海报。规格 2560×1440。风险中高（元素多易糊），建议分左右两半生成后拼接，或接受氛围级细节。

### I-14 深色模式四场景

01/06/09/12 的夜间版：深紫夜空背景、柠檬绿节点发光、窗口暖光。用于深色落地页与夜间投放。风险低，但需锁死“同一构图、只换光照”。

### I-15 四季同岛系列

同一建造工坊岛的春夏秋冬：植被与积雪变化、人物服装小改。适合季节营销与日历。风险中（构图漂移），以 01 为参考逐张生成。

### I-16 无缝纹样 + 空状态插图

模块几何平铺纹样（包装、背景、周边）与 6 张空状态小插图（无数据、加载、完成、出错、搜索为空、欢迎）。风险低，复用率高。

### I-17 信息图与图解组

流程图、系统架构、数据看板三张等距图解，抽象图形无假字。适合白皮书与提案。风险中（连线易乱），节点数控制在 8 以内。

### I-18 印刷海报系列

A3 竖版 4 张：大面积留白 + 单岛居中 + 编号与色块，文字后期排。适合展览与作品集。风险低。

### V-11 昼夜转换（10 秒）

同一岛屿从白天平滑转入夜晚，节点逐个点亮。承接 I-14。风险中（曝光漂移，参考 V-04 修复经验，Prompt 写死背景色值渐变路径）。

### V-12 四季流转（10 秒）

同一岛屿四季渐变，植被颜色与积雪生长/消融。风险中。

### V-13 机器人小故事（30 秒，三段拼接）

机器人搬运方块 → 与小人协作搭建 → 完成庆祝。叙事性最强，适合品牌短片。风险中高（角色一致性），需先完成 I-10 角色表再生成。

### V-14 加载与微交互循环组

4 段 3–5 秒小循环：方块弹跳组装、节点呼吸、机器人眨眼、进度条模块填充。用于产品加载与悬停状态。风险低。

## B 级：实验性（有余力再做）

- 360° 等距全景：城市环绕长图，拼接难度高。
- 限幅环绕镜头：岛屿 ±15° 缓慢摆动，伪 3D 转台；模型易形变，只作实验。
- 动态贴纸/表情包：机器人 8 枚透明底小动画。
- AR 就绪精灵图：模块逐帧组装序列帧，供交互开发调用。

## 推荐生产顺序

1. 第一批图片（4 张）：I-09 桌面 KV、I-10 角色表、I-11 海报墙、I-13 城市全景——先补品牌门面与 IP。
2. 第一批视频（4 段）：V-07 片头、V-08 竖屏三件套中的搭建版、V-09 产品演示、V-11 昼夜转换。
3. 第二批：I-11 其余三张、I-12 图标系统、I-14 深色四场景；视频补齐竖屏其余两段与 V-14 微交互。
4. 第三批：I-15 四季、I-16 纹样空状态、I-17 图解、I-18 海报；V-13 机器人故事（依赖 I-10 冻结）。
