# YOYO 落地页构建简报

## 目标

用本目录已生成的全部素材，搭一个可交互的中文落地页，呈现 YOYO 模块化视觉系统。素材根目录：`~/workspace/yoyo-art-landing/`。不要用占位图、不要外链图片，全部使用下列本地素材并打包进页面；视频懒加载、静音、循环、playsinline，并提供海报帧或首帧占位，避免首屏卡顿。

## 视觉系统

- 主紫 #7139E8、柠檬绿 #B8F32F（小面积焦点）、纸白 #FFFFFF、墨色 #171717、暖灰白背景 #F5F3EC 左右。
- 编辑式版式：中文粗黑大标题两行断句、英文全大写宽字距眉题与编号、细分隔线、超大留白、小圆角卡片、1px 浅灰边框、极轻阴影。
- 动效克制：缓慢滑动、轻微视差、图层淡入落位、节点点亮；无弹跳、无大幅旋转。尊重 prefers-reduced-motion。

## 素材清单

### 16 场景图（1920×1280 WebP）

01 模块化建造工坊 first-batch/media-generation-01-modular-build-workshop-0-39a45435-8c48-40c4-971d-ec63ec28b50e.webp
02 AI 创作工作台 second-batch/media-generation-02-ai-creative-workstation-0-a1ba1dce-78bc-478a-aa9c-5aa0172a5dcc.webp
03 机器人实验室 second-batch/media-generation-03-robot-laboratory-0-ce1ed24b-1c60-46ac-a097-fa6fbcfce401.webp
04 模块化数字校园 second-batch/media-generation-04-modular-digital-campus-0-b73311ae-bb36-45a6-a69f-41cd7eed6b97.webp
05 共创社区 second-batch/media-generation-05-co-creation-community-0-2e5dc049-4b79-462d-a030-a14a4ee9183b.webp
06 知识图书馆 first-batch/media-generation-06-knowledge-library-0-392e5134-f33f-445f-89fb-9fd16511a52c.webp
07 软件连接网络 third-batch/media-generation-07-software-connection-network-0-81aee4ed-0455-4670-88b2-eea79617e2fa.webp
08 协作圆桌 third-batch/media-generation-08-collaboration-roundtable-0-61c6a3c8-804f-4f4e-ab10-1e33283b9680.webp
09 视觉设计室 first-batch/media-generation-09-visual-design-studio-0-8d47c76c-bf2e-4b57-b2c5-eabb89f90aa8.webp
10 开发者工具台 third-batch/media-generation-10-developer-workbench-0-51d6de50-ff9f-410e-b2a9-af9a43769f93.webp
11 交互展示舞台 third-batch/media-generation-11-interactive-exhibition-stag-0-f58e370c-7818-4ccd-8c69-f2853d1a5c0e.webp
12 团队工作流 final-batch/media-generation-12-team-workflow-0-e3ee0e9e-7bd9-42a5-9e53-63156482891c.webp
13 数据观测站 final-batch/media-generation-13-data-observatory-0-161f27c7-8ca6-4c8b-a817-edb37af54085.webp
14 机器人协作组 final-batch/media-generation-14-robot-collaboration-team-0-85d31ae2-bf5e-4b70-8cb5-1941abc0efd7.webp
15 积木水岸社区 first-batch/media-generation-15-modular-waterfront-communit-0-41a56684-5bd2-4a69-be48-922850afadda.webp
16 全球代码网络 final-batch/media-generation-16-global-code-network-0-25b042a4-535f-410e-afcc-5155dc1e3669.webp
全览图 yoyo-16-scenes-contact-sheet.jpg

### 前景与模块

- 透明前景（真 alpha PNG）：assets/yoyo-transparent-foreground.png
- 16 格模块资产表：assets/media-generation-module-asset-sheet-0-f329893e-3ac7-46a9-a758-7b69818f1171.png
- 16 个透明模块单体：assets/modules/01-base-plate.png 至 16-globe.png（基座、立方建筑、拱门、节点塔、阶梯平台、起重机、屏幕、管道、紫树、柠檬绿方树、水岸码头、协作圆桌、书架、机器人充电座、桥、地球仪）

### 6 段核心视频（10 秒、24fps、无音轨）

- V-01 首屏卡片墙循环 videos/final/v01-hero-card-wall-loop.mp4
- V-02 图层组装 videos/final/v02-scene-builder-layers.mp4
- V-03 模块世界搭建 videos/final/v03-modular-world-building.mp4
- V-04 Workflow 节点点亮 videos/final/v04-workflow-node-lighting-loop.mp4（用循环版，不要用未修复的 v04-workflow-node-lighting.mp4）
- V-05 Motion Poster 呼吸 videos/final/v05-motion-poster-breathing.mp4
- V-06 16 场景组装成世界 videos/final/v06-16-scenes-world-assembly.mp4
- 抽帧总览 yoyo-core-videos-contact-sheet.jpg
- Prompt 文档 yoyo-art-image-video-prompts.md（可节选 Style Lock 展示，不要整篇贴入）

## 页面结构（建议）

1. 顶部导航：YOYO 标志、视觉基因 / 空间构图 / 十六场景 / 动态实验 / 模块游乐场锚点。
2. Hero：眉题 + 两行大标题（第二行紫色）+ 说明 + 双按钮；下半部用 V-01 视频作卡片墙动态背景，透明前景叠在下缘并随滚动/鼠标轻微视差；可暂停视频。
3. 视觉基因：5 项原则（色彩、模块几何、等距透视、描边阴影、空间构图）可点击切换，右侧显示对应场景图；4 个颜色令牌可点击复制色值并显示已复制反馈。
4. 空间构图 Scene Builder：可选 01/06/09/15 场景，开关背景/主体/前景/构图标记图层，前景用透明前景 PNG 缩小叠加，标记为编号标注线。
5. 十六场景画廊：分类筛选（全部/空间/协作/系统/实验，自行合理归类并标注数量），卡片点击打开详情弹窗（大图、编号、名称、说明、尺寸 1920×1280）。
6. 动态实验：6 段视频卡片，悬停或点击播放、离开暂停，标注编号与名称；V-04 用循环版。
7. 模块游乐场：12 个等距感网格位，点击放置/移除透明模块单体，可切换模块种类与紫/柠檬绿/纸白主题色（滤镜或底色），显示计数，重置按钮。
8. 资产浏览器：16 场景 + 16 模块 + 前景 + 6 视频的目录，可搜索与按类型筛选，显示类型与状态。
9. 结尾 CTA + 页脚。

## 质量要求

- 响应式：桌面多列、移动端单列，导航可折叠，标题不溢出，卡片墙在移动端仍可读。
- 无障碍：按钮有 aria-label，弹窗可 Esc 关闭并有焦点管理，颜色对比足够，键盘可操作筛选与游乐场。
- 性能：图片懒加载、视频 preload=none 或 metadata 并用海报帧；不要同时自动播放 6 段视频。
- 文案用简体中文原创表达，借鉴原站结构但不要大段复制原站文案。
- 完成后自检：所有图片/视频路径有效、无占位图、交互可用、移动端无横向溢出。
