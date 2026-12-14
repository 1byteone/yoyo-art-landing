# YOYO 模块化视觉素材库 · 完整清单与使用指南

> 生成日期：2026-12-13。素材根目录：`~/workspace/yoyo-art-landing/`。落地页空间 `yoyo-mo-kuai-hua-shi-jue-luo-di-ye` 已收录 133 项资产，可搜索、筛选、下载；本指南清单共 137 项（含总览图等辅助文件）。

## 视觉系统速记

- 色彩：主紫 `#7139E8`、柠檬绿 `#B8F32F`（只作小面积行动焦点）、纸白 `#FFFFFF`、墨色 `#171717`，背景暖灰白；深色模式底 `#17122B` + 暖黄窗光。
- 语法：2.5D 等距、平行投影、方形凸点基座、哑光纸模、细紫灰描边、柔和接触阴影；小人 2–3 头身；吉祥物为圆润白胶囊机器人（紫面罩、柠檬绿胸灯、天线、紫脚）。
- 铁律：所有生成素材无可读文字，标题/Logo/文案一律后期排版；透明资产为真透明 PNG，可直接叠加。

## 按用途选素材

| 用途       | 首选                                                         | 说明                               |
| ---------- | ------------------------------------------------------------ | ---------------------------------- |
| 网站 Hero  | V-01 卡片墙循环 + 透明前景                                   | 已在落地页实现视差与暂停           |
| 静态主视觉 | I-09a 桌面 / I-09b 移动 / I-09c 分享图                       | 左侧/上方留白排标题                |
| 品牌片头   | V-07                                                         | 结尾静止帧叠 Logo                  |
| 社交竖屏   | V-08a/b/c                                                    | 上方留标题区；V-08b 注意标签问题   |
| 产品演示   | V-09                                                         | 提示条为抽象占位，后期可叠真实文案 |
| IP 运营    | I-10a 角色表（冻结参考）、12 枚贴纸、I-17 空状态、GIF 序列帧 | 新生成机器人一律以角色表为参考     |
| 界面图标   | icons/01–24                                                  | 透明 PNG，节点图标另有 SVG         |
| 提案/展会  | I-11a–d Mockup、I-13 城市全景、I-18 海报                     | 海报偏冬季限定                     |
| 深色模式   | I-14 四张 + V-11 昼夜转换                                    | 与白天版同构图，可做切换动画       |
| 季节运营   | I-15 四季 + V-12 四季流转                                    | 同岛同构图，适合轮播               |
| 包装/周边  | I-16 纹样、贴纸、图标                                        | 纹样已验证可平铺                   |
| 加载状态   | V-14 加载循环、I-17 空状态                                   | V-14 接缝有呼吸感                  |
| 展厅氛围   | V-10 视差长卷、I-19 全景拖动                                 | V-10 文件 20MB，注意加载           |

## 已知局限（使用前必读）

- **14 机器人协作组**机器人明显大于其他场景，作角色特写可用；严格统一资产库建议重做小比例版（待决定）。
- **V-04** 必须用 `v04-workflow-node-lighting-fixed.mp4` 或 `-loop` 版，原版结尾变暗勿用。
- **V-08a** 结尾大机器人、循环接缝不完美；**V-08b** 含 "Platform 1–4" 标签且结尾转淡，投放前裁切或重做；**V-10** 无上方负空间。
- **V-13b** 机器人故事中集为 3D 玩具房质感、基座变绿，与上下集不完全统一；30 秒版已拼接，段间为硬切。
- **I-11a** 海报墙单图为裁切版（850×550），正式投放建议高清重生成。
- **I-18** 海报带雪花纹样，偏冬季版。
- **B 级实验**：I-19 非真 360 等距柱状、边缘不无缝；V-15 环绕有形变；V-16 动态贴纸机器人有靴子腿；I-20 序列帧质量最好，可进 AR/贴纸管线。
- I-09b/I-09c/I-11b 中机器人造型漂移（宇航员/方头），作氛围图可用，不作 IP 资产。

## 生产文档

- `yoyo-art-image-video-prompts.md` 网站剖析 + 全局 Style Lock + 核心方向 Prompt
- `yoyo-expansion-directions.md` S/A/B 三级扩展方向
- `yoyo-s-tier-prompts.md` S 级 16 条可复制 Prompt
- `landing-brief.md` / `landing-update-brief.md` 落地页构建与更新简报

## 完整清单

### 核心 16 场景（16 项）

| 文件                                                                                                      | 规格      | 大小  |
| --------------------------------------------------------------------------------------------------------- | --------- | ----- |
| `first-batch/media-generation-01-modular-build-workshop-0-39a45435-8c48-40c4-971d-ec63ec28b50e.webp`      | 1920×1280 | 0.3MB |
| `first-batch/media-generation-06-knowledge-library-0-392e5134-f33f-445f-89fb-9fd16511a52c.webp`           | 1920×1280 | 0.3MB |
| `first-batch/media-generation-09-visual-design-studio-0-8d47c76c-bf2e-4b57-b2c5-eabb89f90aa8.webp`        | 1920×1280 | 0.3MB |
| `first-batch/media-generation-15-modular-waterfront-communit-0-41a56684-5bd2-4a69-be48-922850afadda.webp` | 1920×1280 | 0.3MB |
| `second-batch/media-generation-02-ai-creative-workstation-0-a1ba1dce-78bc-478a-aa9c-5aa0172a5dcc.webp`    | 1920×1280 | 0.2MB |
| `second-batch/media-generation-03-robot-laboratory-0-ce1ed24b-1c60-46ac-a097-fa6fbcfce401.webp`           | 1920×1280 | 0.3MB |
| `second-batch/media-generation-04-modular-digital-campus-0-b73311ae-bb36-45a6-a69f-41cd7eed6b97.webp`     | 1920×1280 | 0.3MB |
| `second-batch/media-generation-05-co-creation-community-0-2e5dc049-4b79-462d-a030-a14a4ee9183b.webp`      | 1920×1280 | 0.3MB |
| `third-batch/media-generation-07-software-connection-network-0-81aee4ed-0455-4670-88b2-eea79617e2fa.webp` | 1920×1280 | 0.3MB |
| `third-batch/media-generation-08-collaboration-roundtable-0-61c6a3c8-804f-4f4e-ab10-1e33283b9680.webp`    | 1920×1280 | 0.3MB |
| `third-batch/media-generation-10-developer-workbench-0-51d6de50-ff9f-410e-b2a9-af9a43769f93.webp`         | 1920×1280 | 0.4MB |
| `third-batch/media-generation-11-interactive-exhibition-stag-0-f58e370c-7818-4ccd-8c69-f2853d1a5c0e.webp` | 1920×1280 | 0.2MB |
| `final-batch/media-generation-12-team-workflow-0-e3ee0e9e-7bd9-42a5-9e53-63156482891c.webp`               | 1920×1280 | 0.2MB |
| `final-batch/media-generation-13-data-observatory-0-161f27c7-8ca6-4c8b-a817-edb37af54085.webp`            | 1920×1280 | 0.3MB |
| `final-batch/media-generation-14-robot-collaboration-team-0-85d31ae2-bf5e-4b70-8cb5-1941abc0efd7.webp`    | 1920×1280 | 0.3MB |
| `final-batch/media-generation-16-global-code-network-0-25b042a4-535f-410e-afcc-5155dc1e3669.webp`         | 1920×1280 | 0.3MB |

### 透明前景与模块（22 项）

| 文件                                                                                               | 规格      | 大小  |
| -------------------------------------------------------------------------------------------------- | --------- | ----- |
| `assets/media-generation-module-asset-sheet-0-f329893e-3ac7-46a9-a758-7b69818f1171.png`            | 1600×1600 | 1.2MB |
| `assets/media-generation-transparent-foreground-source-0-50dafefa-9ee8-45f1-bd99-958cba1e83e2.png` | 1920×1280 | 0.8MB |
| `assets/yoyo-transparent-foreground.png`                                                           | 1826×865  | 0.8MB |
| `assets/foreground-composite-preview.jpg`                                                          | 1920×1280 | 0.4MB |
| `assets/foreground-on-dark-preview.jpg`                                                            | 1826×865  | 0.2MB |
| `assets/modules-on-dark-preview.jpg`                                                               | 800×800   | 0.1MB |
| `assets/modules/01-base-plate.png`                                                                 | 356×251   | 0.1MB |
| `assets/modules/02-cube-building.png`                                                              | 298×353   | 0.1MB |
| `assets/modules/03-arch-gateway.png`                                                               | 326×351   | 0.1MB |
| `assets/modules/04-node-tower.png`                                                                 | 162×385   | 0.1MB |
| `assets/modules/05-stepped-platform.png`                                                           | 357×279   | 0.1MB |
| `assets/modules/06-crane.png`                                                                      | 242×271   | 0.1MB |
| `assets/modules/07-screen-module.png`                                                              | 354×278   | 0.1MB |
| `assets/modules/08-pipe-connector.png`                                                             | 316×290   | 0.1MB |
| `assets/modules/09-purple-tree.png`                                                                | 222×351   | 0.1MB |
| `assets/modules/10-lime-tree.png`                                                                  | 255×361   | 0.1MB |
| `assets/modules/11-waterfront-dock.png`                                                            | 357×286   | 0.1MB |
| `assets/modules/12-collaboration-table.png`                                                        | 323×296   | 0.1MB |
| `assets/modules/13-bookshelf.png`                                                                  | 273×395   | 0.1MB |
| `assets/modules/14-robot-dock.png`                                                                 | 286×363   | 0.1MB |
| `assets/modules/15-bridge.png`                                                                     | 356×311   | 0.1MB |
| `assets/modules/16-globe.png`                                                                      | 243×353   | 0.1MB |

### 核心视频 V-01–V-06（8 项）

| 文件                                                | 规格           | 大小  |
| --------------------------------------------------- | -------------- | ----- |
| `videos/final/v01-hero-card-wall-loop.mp4`          | 1344×640 · 10s | 8.9MB |
| `videos/final/v02-scene-builder-layers.mp4`         | 1280×720 · 10s | 2.6MB |
| `videos/final/v03-modular-world-building.mp4`       | 1152×768 · 10s | 2.2MB |
| `videos/final/v04-workflow-node-lighting-fixed.mp4` | 1152×768 · 10s | 3.6MB |
| `videos/final/v04-workflow-node-lighting-loop.mp4`  | 1152×768 · 10s | 3.7MB |
| `videos/final/v04-workflow-node-lighting.mp4`       | 1152×768 · 10s | 3.3MB |
| `videos/final/v05-motion-poster-breathing.mp4`      | 1152×768 · 10s | 3.1MB |
| `videos/final/v06-16-scenes-world-assembly.mp4`     | 1280×720 · 10s | 7.7MB |

### S 级图片（14 项）

| 文件                                                                                                 | 规格      | 大小  |
| ---------------------------------------------------------------------------------------------------- | --------- | ----- |
| `s-tier/media-generation-i09a-desktop-hero-kv-0-823f8603-e1ab-4d80-9f8d-7a374cb9bf55.webp`           | 2352×1008 | 0.4MB |
| `s-tier/media-generation-i09b-mobile-hero-kv-0-36feae03-6a59-4891-b6b0-9176c515c96b.webp`            | 1152×2048 | 0.4MB |
| `s-tier/media-generation-i09c-og-share-kv-0-d70c6a96-da72-4d30-adcb-192bf78be4ce.webp`               | 2048×1072 | 0.2MB |
| `s-tier/media-generation-i10a-mascot-character-sheet-0-ca5e2ffb-ce6e-480d-a34a-2f315d576b4b.webp`    | 1600×1600 | 0.2MB |
| `s-tier/media-generation-i10b-mascot-sticker-sheet-0-4258722d-0c09-4890-b651-3f3835dec67e.webp`      | 1600×1600 | 0.2MB |
| `s-tier/media-generation-i10b-sticker-sheet-2-0-573df448-ef82-4972-adc6-7c300d34169b.webp`           | 1600×1600 | 0.2MB |
| `s-tier/media-generation-i10b-sticker-sheet-3-0-906a7780-3c77-436c-aa0f-0eb371c81435.webp`           | 1600×1600 | 0.2MB |
| `s-tier/media-generation-i11a-poster-wall-mockup-0-98d5bc86-a0b7-4716-b87d-a90b0bd48b32.webp`        | 1920×1280 | 0.3MB |
| `s-tier/media-generation-i11b-app-onboarding-mockup-0-1c75968c-1032-4912-be17-9d166be714d8.webp`     | 1920×1280 | 0.2MB |
| `s-tier/media-generation-i11c-presentation-cover-mockup-0-29b4335c-8556-492e-9727-4d0e446e6bd6.webp` | 1920×1280 | 0.2MB |
| `s-tier/media-generation-i11d-exhibition-booth-mockup-0-7575db88-7ffd-49b9-a9d7-21e2aa4f9246.webp`   | 1920×1280 | 0.3MB |
| `s-tier/media-generation-i12-icon-system-24-0-03f0e6ef-49db-401f-b096-44e09bf1bd2d.webp`             | 1920×1280 | 0.2MB |
| `s-tier/i11a-poster-wall-single.jpg`                                                                 | 850×550   | 0.1MB |
| `s-tier/s-tier-videos-contact-sheet.jpg`                                                             | 1080×2160 | 0.3MB |

### S 级贴纸与图标（37 项）

| 文件                                     | 规格    | 大小  |
| ---------------------------------------- | ------- | ----- |
| `s-tier/stickers/01-celebrating.png`     | 540×623 | 0.2MB |
| `s-tier/stickers/02-carrying-cube.png`   | 403×632 | 0.1MB |
| `s-tier/stickers/03-pointing.png`        | 600×635 | 0.2MB |
| `s-tier/stickers/04-sleeping.png`        | 455×636 | 0.1MB |
| `s-tier/stickers/05-waving.png`          | 464×593 | 0.2MB |
| `s-tier/stickers/06-thumbs-up.png`       | 549×613 | 0.2MB |
| `s-tier/stickers/07-thinking.png`        | 442×613 | 0.2MB |
| `s-tier/stickers/08-surprised.png`       | 375×622 | 0.1MB |
| `s-tier/stickers/09-holding-heart.png`   | 370×629 | 0.2MB |
| `s-tier/stickers/10-shrugging.png`       | 583×600 | 0.1MB |
| `s-tier/stickers/11-running.png`         | 565×617 | 0.2MB |
| `s-tier/stickers/12-sitting.png`         | 474×615 | 0.2MB |
| `s-tier/icons/01-build.png`              | 272×277 | 0.0MB |
| `s-tier/icons/02-module-cube.png`        | 262×276 | 0.0MB |
| `s-tier/icons/03-layers.png`             | 306×276 | 0.1MB |
| `s-tier/icons/04-scene-frame.png`        | 278×276 | 0.0MB |
| `s-tier/icons/05-connection-network.png` | 398×276 | 0.1MB |
| `s-tier/icons/06-robot.png`              | 297×228 | 0.0MB |
| `s-tier/icons/07-collaboration.png`      | 335×271 | 0.1MB |
| `s-tier/icons/08-data.png`               | 255×272 | 0.0MB |
| `s-tier/icons/09-publish.png`            | 204×262 | 0.0MB |
| `s-tier/icons/10-canvas.png`             | 318×108 | 0.0MB |
| `s-tier/icons/11-workflow.png`           | 232×227 | 0.0MB |
| `s-tier/icons/12-foreground-trees.png`   | 298×276 | 0.1MB |
| `s-tier/icons/13-asset-library.png`      | 269×276 | 0.0MB |
| `s-tier/icons/14-search.png`             | 275×275 | 0.0MB |
| `s-tier/icons/15-filter.png`             | 268×274 | 0.0MB |
| `s-tier/icons/16-download.png`           | 267×274 | 0.0MB |
| `s-tier/icons/17-play.png`               | 258×257 | 0.0MB |
| `s-tier/icons/18-pause.png`              | 257×256 | 0.0MB |
| `s-tier/icons/19-reset.png`              | 289×238 | 0.0MB |
| `s-tier/icons/20-expand.png`             | 231×231 | 0.0MB |
| `s-tier/icons/21-palette.png`            | 272×256 | 0.1MB |
| `s-tier/icons/22-day-night.png`          | 295×237 | 0.0MB |
| `s-tier/icons/23-complete.png`           | 256×256 | 0.0MB |
| `s-tier/icons/24-node.png`               | 512×512 | 0.0MB |
| `s-tier/icons/24-node.svg`               | -       | 0.0MB |

### S 级视频 V-07–V-10（6 项）

| 文件                                                  | 规格           | 大小   |
| ----------------------------------------------------- | -------------- | ------ |
| `s-tier/videos/final/v07-brand-logo-sting.mp4`        | 1152×768 · 10s | 2.2MB  |
| `s-tier/videos/final/v08a-vertical-building-loop.mp4` | 720×1280 · 10s | 3.7MB  |
| `s-tier/videos/final/v08b-vertical-workflow-loop.mp4` | 720×1280 · 10s | 2.6MB  |
| `s-tier/videos/final/v08c-vertical-motion-poster.mp4` | 720×1280 · 10s | 2.2MB  |
| `s-tier/videos/final/v09-prompt-to-scene-demo.mp4`    | 1152×768 · 10s | 2.1MB  |
| `s-tier/videos/final/v10-parallax-panorama.mp4`       | 1280×720 · 10s | 19.7MB |

### A 级图片（14 项）

| 文件                                                                                              | 规格      | 大小  |
| ------------------------------------------------------------------------------------------------- | --------- | ----- |
| `a-tier/media-generation-i13-isometric-city-panorama-0-469762f1-8285-4201-af70-50fb5d29cfbf.webp` | 2048×1152 | 0.6MB |
| `a-tier/media-generation-i14-dark-01-workshop-0-9b599c0e-f6d5-4e7b-97f8-34a6c302c76e.webp`        | 1920×1280 | 0.2MB |
| `a-tier/media-generation-i14-dark-06-library-0-cdc0acfe-da17-405b-92c8-b60fd30c96bd.webp`         | 1920×1280 | 0.2MB |
| `a-tier/media-generation-i14-dark-09-design-studio-0-2a261168-d123-4754-a351-ff666efec6aa.webp`   | 1920×1280 | 0.2MB |
| `a-tier/media-generation-i14-dark-12-workflow-0-eb2c29a2-e3be-4c1a-a5ed-7213060b10ad.webp`        | 1920×1280 | 0.2MB |
| `a-tier/media-generation-i15-autumn-workshop-0-65f278ba-4c10-40bc-a329-5e2aa9a9198d.webp`         | 1920×1280 | 0.4MB |
| `a-tier/media-generation-i15-spring-workshop-0-8505655a-436e-41cd-9b07-070c781ebfd8.webp`         | 1920×1280 | 0.3MB |
| `a-tier/media-generation-i15-summer-workshop-0-e1125a1a-53cf-434c-940b-3e49a5b7c2e2.webp`         | 1920×1280 | 0.3MB |
| `a-tier/media-generation-i15-winter-workshop-0-16a4d446-7eb2-44da-b273-efb4dd3392ba.webp`         | 1920×1280 | 0.3MB |
| `a-tier/media-generation-i16-seamless-pattern-0-5aff2a44-3b46-4b6b-a804-c6eafe4e6d3c.webp`        | 1600×1600 | 0.5MB |
| `a-tier/media-generation-i17-empty-state-0-b35ecec7-e4d8-4658-9c37-57fc19a7c3e4.webp`             | 1920×1280 | 0.2MB |
| `a-tier/media-generation-i18-print-poster-0-e3ac7c9f-5d34-4b4a-9ac8-f67f9e003983.webp`            | 1344×1792 | 0.9MB |
| `a-tier/a-tier-videos-contact-sheet.jpg`                                                          | 1080×2160 | 0.4MB |
| `a-tier/i16-pattern-tiling-test.jpg`                                                              | 960×960   | 0.4MB |

### A 级视频 V-11–V-14（7 项）

| 文件                                               | 规格           | 大小  |
| -------------------------------------------------- | -------------- | ----- |
| `a-tier/videos/final/v11-day-night-transition.mp4` | 1152×768 · 10s | 2.4MB |
| `a-tier/videos/final/v12-four-seasons.mp4`         | 1152×768 · 10s | 6.3MB |
| `a-tier/videos/final/v13-robot-story-30s.mp4`      | 1280×720 · 30s | 9.2MB |
| `a-tier/videos/final/v13a-robot-story-part1.mp4`   | 1152×768 · 10s | 1.6MB |
| `a-tier/videos/final/v13b-robot-story-part2.mp4`   | 1280×720 · 10s | 4.9MB |
| `a-tier/videos/final/v13c-robot-story-part3.mp4`   | 1280×720 · 10s | 5.7MB |
| `a-tier/videos/final/v14-loading-loop.mp4`         | 960×960 · 10s  | 1.1MB |

### B 级实验（13 项）

| 文件                                                                                         | 规格           | 大小  |
| -------------------------------------------------------------------------------------------- | -------------- | ----- |
| `b-tier/media-generation-i19-360-panorama-0-6edc7a0b-c200-4d9c-902f-2efb80ba24bf.webp`       | 2240×1120      | 0.7MB |
| `b-tier/media-generation-i20-ar-sprite-sequence-0-9e0568dc-aeb9-416e-bef2-21e0bbb23979.webp` | 2240×1120      | 0.2MB |
| `b-tier/final/v15-pseudo-3d-orbit.mp4`                                                       | 1152×768 · 10s | 4.7MB |
| `b-tier/final/v16-animated-sticker.mp4`                                                      | 832×960 · 10s  | 2.4MB |
| `b-tier/sprites/frame-01.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-02.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-03.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-04.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-05.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-06.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-07.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/frame-08.png`                                                                | 560×560        | 0.1MB |
| `b-tier/sprites/jump-wave-preview.gif`                                                       | 560×560        | 0.2MB |

### 打包文件（18 个）

| 文件                                 | 大小   |
| ------------------------------------ | ------ |
| `yoyo-a-tier-batch1.zip`             | 1.3MB  |
| `yoyo-a-tier-batch2.zip`             | 1.1MB  |
| `yoyo-a-tier-batch3.zip`             | 2.0MB  |
| `yoyo-a-tier-videos.zip`             | 31.5MB |
| `yoyo-art-12-scenes-so-far.zip`      | 3.2MB  |
| `yoyo-art-8-scenes-so-far.zip`       | 2.0MB  |
| `yoyo-art-all-16-scenes.zip`         | 4.2MB  |
| `yoyo-art-complete-asset-pack.zip`   | 7.9MB  |
| `yoyo-art-first-batch-4-scenes.zip`  | 1.0MB  |
| `yoyo-art-second-batch-4-scenes.zip` | 1.0MB  |
| `yoyo-art-third-batch-4-scenes.zip`  | 1.1MB  |
| `yoyo-b-tier-experiments.zip`        | 9.2MB  |
| `yoyo-core-videos.zip`               | 32.4MB |
| `yoyo-foreground-and-modules.zip`    | 3.1MB  |
| `yoyo-s-tier-batch1.zip`             | 2.2MB  |
| `yoyo-s-tier-batch2.zip`             | 1.5MB  |
| `yoyo-s-tier-batch3.zip`             | 3.6MB  |
| `yoyo-s-tier-videos.zip`             | 32.8MB |
