# 扩展素材接入清单

> 范围：`public/assets/expanded/` 中 139 项源素材（23 MP4、42 WebP、63 PNG、9 JPG、1 GIF、1 SVG）。生成的 23 张视频首帧海报单独计数。
> 需求依据见 [landing-update-brief.md](asset-packs/landing-update-brief.md)，素材限制见 [yoyo-asset-guide.md](asset-packs/yoyo-asset-guide.md)。

## 通用约束（所有阶段共用）

- [x] 新板块只使用 `src/styles/design-tokens.css`、`tokens.css` 中的既有令牌；组件内不出现裸色值/像素字面量。
- [x] 视频统一：`preload="none"` + 海报帧、静音循环 `playsInline`、悬停或点击播放、离开暂停；全页同时自动播放的只有 Hero。
- [x] 大文件（v10 ≈ 20MB、v13-30s ≈ 9.2MB）必须懒加载且不进入首屏。
- [x] 键盘可达、焦点可见、弹窗 Esc 可关；中文 alt 文本；尊重 `prefers-reduced-motion`。
- [x] 移动端单列、无横向溢出（380/768/1280/1440/1920 五档与现有测试保持一致）。
- [x] 已知素材缺陷按 guide 标注在对应板块（见各条目括号内提示），不做静默修补。

## Phase 0 · 数据与基建

- [x] **0.1 回填真实尺寸**：manifest 中 `dimensions` 目前是占位文本“原始尺寸”。用 Python（Pillow，工作区已内置）批量读取 WebP/PNG/JPG 实际宽高写回 `src/data/expanded-assets.json`；SVG/GIF/MP4 标注“自适应”或分辨率字符串。
- [x] **0.2 生成视频海报帧**：为 23 段 MP4 抽首帧（或使用现有 contact sheet 裁块）存入 `public/assets/expanded/posters/`，文件名与视频同名 `.webp`；manifest 增加 `poster` 字段。
- [x] **0.3 manifest 生成脚本化**：把 PowerShell 生成逻辑固化为 `scripts/generate-expanded-manifest.mjs`（或保留 Python 版），保证重跑可幂等重建、不覆盖手工补充的 poster 字段。
- [x] **0.4 分类筛选扩展**：`AssetExplorer` 的 group 下拉增加brief要求的类别：主视觉 / 吉祥物 / Mockup / 图标 / 深色 / 四季 / 纹样 / 实验（当前分组是“S 级视觉”等 9 个粗粒度组，需细化映射）。

## Phase 1 · 静态视觉板块（纯展示，低风险）

- [x] **1.1 主视觉板块**：i09a（2352×1008 桌面）/ i09b（1152×2048 移动）/ i09c（2048×1072 分享图）三卡并排，标注尺寸与用途；桌面横图、移动竖图用 `aspect-ratio` 区分。
- [x] **1.2 吉祥物 IP 板块**：i10a 角色表大图 + 12 枚贴纸网格（透明底垫棋盘格或浅卡）；点击贴纸复用 `ArtworkPreview` 弹窗放大。
- [x] **1.3 应用载体四卡**：i11a 海报墙 / i11b App 引导 / i11c 演示封面 / i11d 展位；卡片标题 + 一句用途说明。
- [x] **1.4 图标系统网格**：24 枚透明图标 + i12 图标表总览；悬停/聚焦显示名称（用 title 或可见 caption），点击打开下载链接（复用预览弹窗的下载能力）。
- [x] **1.5 空状态与印刷海报**：i17、i18 两卡并入现有作品/应用区或独立小节；i18 标注“冬季限定”。

## Phase 2 · 交互对比板块（核心新体验）

- [x] **2.1 昼夜滑杆对比**：i14-dark-01/06/09/12 分别与白天版 01/06/09/12 配对；至少“工坊”一组做可拖动滑杆（input[type=range] 控制上层 clip-path 或 opacity），其余三组并排切换。夜间素材底色 `#17122B`，注意板块自身深色适配。
- [x] **2.2 四季切换器**：i15 春/夏/秋/冬同岛四图，tab 或分段控件切换，交叉淡入淡出（CSS transition，不用 JS 动画库）。
- [x] **2.3 纹样平铺预览**：i16 单块展示 + 以 `background-repeat` 实现 1×/2×/3× 平铺密度切换（纯 CSS background-size 切换）。
- [x] **2.4 城市全景拖动**：i13（2048×1152）放入固定高度容器，横向 overflow 拖动/滚轮平移；支持键盘左右键移动并标注位置。
- [x] **2.5 360 全景实验**：i19 同 2.4 交互，但板块标注“实验：边缘非无缝、非真等距柱状投影”。

## Phase 3 · 视频接入

- [x] **3.1 动态实验区分组**：在 ExperimentsIndex 或新增“动态素材”小节，按组列出：核心 v01–v06（V-04 用 `-loop` 版，禁用原始 `v04-workflow-node-lighting.mp4`）、S 级 v07–v10、A 级 v11–v14、B 级 v15/v16（标注“实验”）。
- [x] **3.2 视频卡片组件**：统一 `VideoCard`（懒加载、poster、hover 播放/离开暂停、播放状态 aria）；竖版 v08a/b/c 用竖卡（9:16）。
- [x] **3.3 特例处理**：v10 只在用户点击时加载；v13 主卡用 30 秒拼接版，v13a/b/c 作为分集缩略卡；v08b 标注含 Platform 标签、结尾转淡；v15/v16 标注形变局限。
- [x] **3.4 MotionPoster 收尾**：现有 4 段海报视频已接；确认 v05 使用 `core-videos` 路径后，把 V-04 循环版补进 WorkflowScene 或动态区（当前 WorkflowScene 仍是静态图）。

## Phase 4 · 序列帧与动效

- [x] **4.1 AR 序列帧板块**：i20 说明图 + sprites/frame-01–08 八帧条（水平滚动）+ jump-wave-preview.gif 自动循环；标注“实验：I-20 是质量最好的序列帧，可进 AR 管线”。

## Phase 5 · 清单与文档收尾

- [x] **5.1** 重跑 `npm run assets:inventory`，确认 139 项路径/大小校验通过、summary 计数正确。
- [x] **5.2** README 功能列表补充新增板块一句话；docs/ASSET_INVENTORY.md 重新生成。
- [x] **5.3** 若新增组件，更新 docs/COMPONENT_ARCHITECTURE.md 相应条目。

## Phase 6 · 验收

- [x] **6.1** `npm run verify`（typecheck + lint + format:check + Playwright）全绿。
- [x] **6.2** 五档视口截图存 `artifacts/after/`，无横向溢出断言通过。
- [x] **6.3** 逐项核对 brief 要求：主视觉展示、贴纸放大、图标下载、昼夜滑杆、四季切换、纹样平铺、城市/360 拖动、GIF 播放、资产搜索筛选。
- [x] **6.4** 无破图、无控制台错误；所有视频首屏不自动播放（Hero V-01 除外，若按 brief 补 Hero 视频背景则保留其可暂停控件）。

## 实现与验收记录

- 首页保留三轨卡片墙及暂停控件，V-01 放在动态素材区点播。
- V-04 使用循环版。资产浏览器可查看原版首帧和下载原文件，并标出原版结尾变暗的局限。
- `npm run assets:expanded` 可重复生成 139 项索引，保留已有 ID 与海报路径。连续生成后的 manifest SHA-256 一致。
- `npm run assets:inventory` 校验源文件路径、大小和海报文件。资产浏览器显示 204 条目录记录，视频海报另计。
- `npm run verify` 和 `npm run build` 已通过。Playwright 15 项测试逐项验证静态板块、交互和视频请求。响应式截图位于 `artifacts/after/expanded-integration/`，包含 380、768、1280、1440、1920 五档首屏和扩展区截图，以及 380 和 1440 的全页截图。
