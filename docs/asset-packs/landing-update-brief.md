# YOYO 落地页更新简报（S+A+B 全部新素材）

目标：更新现有空间 `yoyo-mo-kuai-hua-shi-jue-luo-di-ye`，保留原有全部板块与交互（Hero V-01、视觉基因、Scene Builder、16 场景、核心视频、模块游乐场、资产浏览器），新增以下板块/内容，把 S+A+B 新素材全部纳入页面与资产浏览器。素材根目录 `~/workspace/yoyo-art-landing/`，下述路径均相对该目录。视频一律用 final/ 下去音轨版，懒加载+海报帧（frames/ 或 .thumbnails/），hover/点击播放。页面语言简体中文，视觉系统不变（紫 #7139E8、柠檬绿 #B8F32F、暖灰白底、细描边、编辑排版）。不要公开分享。

## S 级（s-tier/）

- 主视觉三件套：media-generation-i09a-desktop-hero-kv-*.webp（2352×1008）、i09b-mobile-hero-kv（1152×2048）、i09c-og-share-kv（2048×1072）→「主视觉」板块，三端并排展示，标注尺寸与用途（桌面/移动/分享图）。
- 吉祥物：i10a-mascot-character-sheet（1600×1600 角色表）、stickers/01–12 共 12 枚透明贴纸 →「吉祥物 IP」板块，角色表大图 + 12 贴纸网格（透明底用棋盘格或浅色卡衬托），点击放大。
- Mockup 四件套：i11a-poster-wall-single.jpg、i11b-app-onboarding、i11c-presentation-cover、i11d-exhibition-booth →「应用载体」四卡。
- 图标系统：i12-icon-system-24 图标表 + icons/01–24 共 24 枚透明图标（含 24-node.svg）→ 图标网格，悬停显示名称，点击下载原文件。
- 视频 6 段（s-tier/videos/final/）：v07 品牌片头、v08a 竖版搭建、v08b 竖版 Workflow、v08c 竖版 Motion Poster、v09 产品演示、v10 视差长卷 → 并入动态实验区或新增「S 级动态」组，竖版三段用竖卡。注：v08b 含 Platform 标签、v10 文件大（20MB）务必懒加载。

## A 级（a-tier/）

- i13-isometric-city-panorama（2048×1152 城市全景）→ 全幅横贯板块，可横向拖动平移查看。
- 深色模式四张：i14-dark-01/06/09/12 → 「昼夜」板块，与对应白天场景做滑杆对比（01/06/09/12 原图在 first-batch/ 与 final-batch/），至少一组可拖动对比，其余并排。
- 四季同岛：i15-spring/summer/autumn/winter → 四季切换器，点击春夏秋冬切换同一岛屿（交叉淡化）。
- i16-seamless-pattern + i16-pattern-tiling-test.jpg → 纹样板块，展示单块与平铺效果，可切换平铺密度预览。
- i17-empty-state、i18-print-poster → 空状态与印刷海报两卡。
- 视频（a-tier/videos/final/）：v11 昼夜转换、v12 四季流转、v13-robot-story-30s（30 秒完整版，另有 v13a/b/c 三段）、v14-loading-loop（方形）→ 并入动态区，机器人故事用 30 秒版为主卡。

## B 级实验（b-tier/，明确标注「实验」与已知局限）

- i19-360-panorama（2240×1120）→ 横向拖动平移预览，注：边缘非无缝、非真等距柱状投影。
- i20-ar-sprite-sequence + sprites/frame-01–08 透明帧 + sprites/jump-wave-preview.gif → 序列帧板块，GIF 循环播放 + 8 帧条。
- final/v15-pseudo-3d-orbit、final/v16-animated-sticker → 实验视频两卡，注形变/靴子腿局限。

## 资产浏览器更新

- 原 42 项基础上新增全部 S+A+B 素材条目（图片、贴纸、图标、视频、序列帧、GIF），分类筛选增加：主视觉/吉祥物/Mockup/图标/深色/四季/纹样/实验，搜索可用，条目可下载原文件。总数在页面上如实标注。

## 质量要求

- 移动端单列、无横向溢出；视频全部懒加载不自动全播（Hero 除外）；键盘可达、Esc 关闭弹窗、焦点可见；图片 alt 文本中文。
- 构建后审计：无破图、无控制台错误，逐项验证新板块交互（主视觉展示、贴纸放大、图标下载、昼夜滑杆、四季切换、纹样平铺、城市/360 拖动、GIF 播放、资产搜索筛选）。
