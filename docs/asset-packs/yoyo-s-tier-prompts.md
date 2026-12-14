# YOYO S 级扩展方向完整 Prompt

> 范围：I-09 Hero 主视觉三件套、I-10 吉祥物角色表与贴纸、I-11 应用 Mockup 四件套、I-12 图标系统、V-07 品牌片头、V-08 竖屏社交循环三件套、V-09 产品演示、V-10 三层视差长卷。
> 本文档只撰写 Prompt，不生成素材。每条 Prompt 均可直接复制使用，生成时按「参考图 + 主体 Prompt + Style Lock + Negative」拼接。

## 0. 共用规则

### Style Lock（每条末尾拼接）

```text
STYLE LOCK — YOYO modular isometric visual system: clean 2.5D isometric illustration viewed from the upper front-left, strict parallel projection with no vanishing point, one consistent camera angle across the whole series. A compact modular island built on a square base plate with visible toy-block studs, cubes, cylinders, arches, steps, pipes, screens and small connected nodes. Primary purple #7139E8 as the dominant brand color, accent lime #B8F32F used sparingly for action highlights, plants, clothing and active nodes, supported by paper white #FFFFFF, ink black #171717, pale lavender and blue-grey. Matte plastic and paper-model materials, flat faceted shading, thin dark-grey or purple-grey outlines, soft contact shadows, no photorealistic texture, no glossy reflections. Tiny stylized people with round heads, simplified limbs and minimal faces, about 2–3 heads tall; rounded white robots with purple face visors. Generous negative space, orderly editorial composition, calm premium design-system aesthetic. Abstract UI blocks and geometric symbols only, no readable text, no letters, no numbers, no logo, no watermark.
```

### 共用 Negative（每条末尾拼接）

```text
NEGATIVE: photorealism, realistic 3D render, one-point perspective, vanishing point, fisheye, top-down flat map, front elevation, dramatic camera angle, cyberpunk, neon glow, dark background, metallic chrome, glass reflection, clay noise, gritty texture, oversaturated colors, blue replacing purple, lime green dominating the scene, cluttered props, giant realistic people, detailed faces, extra limbs, distorted hands, readable text, fake typography, letters, numbers, logo, watermark, cropped subject, tilted horizon, messy composition.
```

### 参考图映射（生成时作为 reference 输入）

| 用途             | 参考文件                                                         |
| ---------------- | ---------------------------------------------------------------- |
| 风格母版         | first-batch 01 模块化建造工坊                                    |
| 卡片墙与 16 场景 | yoyo-16-scenes-contact-sheet.jpg                                 |
| 透明前景         | assets/yoyo-transparent-foreground.png                           |
| 机器人造型       | second-batch 03 机器人实验室（比例以此为准，不用 14 的大机器人） |
| 设计室 / 工作流  | first-batch 09、final-batch 12                                   |
| 模块单体         | assets/modules/01–16                                             |

### 生产约束

- 图片单轮最多 4 张，视频单轮最多 6 段、每段约 10 秒；视频为重新生成而非逐帧动画，固定机位与小位移优先。
- 透明资产：模型不能直出 alpha，统一在纯青色 #00D5E8 背景生成后抠图去色边（前景已验证此流程）。
- 所有文字、Logo、标题一律后期排版，Prompt 中只留安全区。

---

## I-09 Hero 主视觉三件套

### I-09a 桌面 KV（2560×1080，21:9）

- 参考：16 场景全览图 + 透明前景。
- 构图：上 45% 纯净留白（标题安全区），下 55% 倾斜卡片墙，前景簇压下缘右侧三分之一处。

```text
Static hero key visual for a modular design-system brand, ultra-wide 21:9 composition. The upper 45 percent is clean warm off-white negative space reserved for typography, completely empty. The lower half holds a gently tilted wall of white cards in two staggered rows, each card showing a different tiny purple-and-lime isometric modular scene, cards receding calmly toward both edges. An enlarged foreground cluster of purple trees, lime shrubs, a white stepped platform and modular blocks overlaps the bottom edge in the right third, creating clear depth against the card wall. One small lime cube sits alone in the negative space as the single accent. Editorial, calm, premium, generous breathing room, no text anywhere.
```

- QA：留白区无任何元素侵入；卡片墙不遮挡下缘前景；柠檬绿面积 <5%。

### I-09b 移动 KV（1080×1920，9:16）

- 参考：同 I-09a。
- 构图：上 40% 留白，中部三列卡片墙微倾，底部前景簇满宽压边。

```text
Vertical mobile hero key visual, 9:16 composition. The upper 40 percent is clean warm off-white negative space reserved for a headline, completely empty. The middle band shows a gently tilted wall of white cards in three columns, each card containing a tiny purple-and-lime isometric modular scene. Along the bottom edge, an enlarged foreground cluster of purple trees, lime shrubs, white stepped platforms and blocks spans the full width and overlaps the lowest cards. One tiny white robot with a purple visor stands on the foreground platform waving. Editorial, calm, premium, no text anywhere.
```

- QA：机器人为小比例（与卡片内人物同量级放大版），不出现巨型角色。

### I-09c 分享图 OG（1200×630）

- 参考：01 建造工坊 + 透明前景。
- 构图：左 55% 留白（标题区），右 45% 单岛 + 前景，紫色块面作视觉锚。

```text
Social sharing key visual, 1200x630 landscape composition. The left 55 percent is clean warm off-white negative space reserved for typography, with one small lime square accent near the upper left. The right side holds one compact modular workshop island on a square studded base plate, purple cubes, a small crane, tiny people and a white robot, with a foreground cluster of purple trees and lime shrubs overlapping the bottom right corner. Strong single focal point, editorial balance, no text anywhere.
```

---

## I-10 吉祥物角色表与贴纸组

### 角色锁（I-10 与后续机器人资产共用）

```text
CHARACTER LOCK — one mascot robot: rounded white capsule body, smooth purple #7139E8 face visor with two simple white dot eyes, small lime #B8F32F circular chest light, short rounded arms with three-finger mitten hands, stubby legs with purple feet, one tiny antenna with a lime sphere tip. Proportions about 2.5 heads tall, matching the tiny people in the scene series. Matte finish, thin purple-grey outline, soft contact shadow. The same robot in every pose: identical head shape, visor, chest light and proportions, never taller, never realistic, no extra limbs, no fingers beyond three per hand.
```

### I-10a 角色表（2048×2048）

- 参考：03 机器人实验室。

```text
Character sheet of the mascot robot on a plain warm off-white background, clean 4x2 grid with generous spacing and no grid lines. Top row, four turnaround views at identical scale: front view, three-quarter view, side view, back view showing a small purple backpack panel. Bottom row, four action poses: waving hello, carrying a lime cube overhead, thinking with one hand on chin and a small empty speech bubble, celebrating with both arms raised. Beside the front view stands one tiny human companion in a lime top for scale reference. Flat matte shading, thin outlines, soft contact shadows under each figure, no text, no labels, no numbers.
```

- QA：八格同一角色（面罩、胸灯、天线一致）；比例与小人协调；无多余手指。

### I-10b 表情贴纸组（12 枚，透明底）

- 参考：I-10a 冻结后以其为唯一角色参考。
- 流程：纯青色背景生成资产表 → 抠图 → 拆 12 枚透明 PNG。

```text
Sticker sheet of the same mascot robot in twelve expressive poses arranged in a strict 4x3 grid on a flat solid cyan #00D5E8 background, each pose isolated with clear empty space around it for cutting. Poses: waving, thumbs up, thinking, surprised with hands on cheeks, celebrating, carrying a purple cube, pointing right, sleeping with closed visor eyes, holding a lime heart, shrugging, running, sitting on a small base plate. Bold thin outline, flat matte colors, identical character design and proportions in every cell, no text, no speech words, no grid lines.
```

- QA：青色背景纯净无渐变；每格角色不触边；拆分后边缘无青边。

---

## I-11 应用 Mockup 四件套（各 1920×1280）

### I-11a 海报墙

- 参考：09 视觉设计室、06 知识图书馆、15 水岸社区。

```text
Isometric gallery poster wall mockup: a calm warm off-white exhibition wall viewed at a gentle isometric angle, three large framed posters hanging in a row with thin white frames and soft shadows. Each poster shows a purple-and-lime modular isometric scene with generous white margins and a blank caption area at the bottom. Below, a low white bench, one small potted purple tree and two tiny visitors looking up at the posters. A blank white wall label panel beside the first poster, reserved for typography. Editorial museum atmosphere, no readable text anywhere.
```

### I-11b App 引导页

- 参考：02 AI 创作工作台。

```text
Isometric mobile app onboarding mockup: one large smartphone with a clean white rounded frame floating at a gentle isometric angle on a warm off-white background. The phone screen shows a purple-and-lime modular isometric scene in its upper half and a blank white lower half with one empty rounded purple button shape and three small page dots, all reserved for typography. Around the phone, small modular blocks, a tiny white robot and lime shrubs sit on a square studded base plate like a miniature stage. Soft contact shadows, premium product presentation, no readable text, no app icons, no status bar details.
```

### I-11c 演示文稿封面

- 参考：12 团队工作流。

```text
Isometric presentation cover mockup: an open laptop at a gentle isometric angle on a warm off-white desk surface, its screen showing a purple-and-lime modular workflow scene with a blank white title area on the left side of the screen. Beside the laptop, a neat stack of white cards printed with tiny modular scenes, a purple cube paperweight and a small lime plant. Two tiny people stand on the desk pointing at the screen. Calm editorial workspace, soft shadows, no readable text, no keyboard letters.
```

### I-11d 展位

- 参考：11 交互展示舞台。

```text
Isometric exhibition booth mockup: a compact modular trade-show booth built like a toy-block island on a square studded base plate, purple arch gateway, white stepped platform, two blank lightbox panels reserved for typography, a screen module showing an abstract purple-lime scene, cylindrical node towers connected by thin paths. Tiny visitors walk the platform, one white robot guides at the entrance, purple trees and lime shrubs soften the corners. Warm off-white surroundings, editorial clarity, no readable text, no logos.
```

- 四件套 QA：载体与插画同为等距视角；所有文字区纯净留白；无假字、无真实品牌标志。

---

## I-12 图标系统 24 枚（资产表 2048×2048，6×4）

- 图标清单：建造、模块、图层、场景、节点、连接、机器人、协作、数据、发布、工作流、画布、前景、资产库、搜索、筛选、下载、播放、暂停、重置、随机、主题色、昼夜、完成。

```text
Coherent icon set asset sheet: 24 minimal geometric icons in a strict 6x4 grid on a plain white background, generous equal spacing, no grid lines, no labels. Each icon is drawn with a consistent purple #7139E8 stroke of uniform weight, rounded corners and simple modular geometry echoing cubes, arches, nodes and base plates, with exactly one small lime #B8F32F accent element per icon. Flat vector style, optically balanced sizes, generous internal padding in every cell. Concepts in order: build, module cube, layers, scene frame, node, connection path, robot head, collaboration people, data bars, publish flag, workflow steps, canvas, foreground trees, asset library, search, filter, download, play, pause, reset, shuffle, color palette, day-night, checkmark complete. No text, no letters, no numbers, no gradients, no shadows.
```

- QA：描边粗细与圆角一致；每枚只有一个柠檬绿点缀；拆分后逐枚筛选，不合格单枚重绘或矢量重描。

---

## V-07 品牌片头 Logo Sting（10 秒，16:9）

- 参考：01 建造工坊 + 模块单体。
- 分镜：0–3s 模块滑入；3–6s 拼成立方体；6–8s 柠檬绿方块落下点亮；8–10s 静止留白。

```text
Brand logo sting animation, 16:9, about 10 seconds, locked isometric camera, warm off-white background. Timeline: 0-3s, scattered modular pieces, cubes, an arch, steps, a small tree and cylindrical nodes, slide in calmly from the edges toward the center along straight paths. 3-6s, the pieces assemble in orderly sequence into one large purple cube with visible toy-block studs on top, each piece landing with a tiny settle and soft contact shadow. 6-8s, a single lime cube drops from above and locks into the top corner, a soft lime light pulses once through thin connection lines on the cube faces. 8-10s, everything holds perfectly still, generous negative space below the cube reserved for a logo. No text, no letters, no rotation, no zoom, no morphing. Quiet premium motion. No audio.
```

- QA：立方体成型后不变形；结尾 2 秒完全静止供叠 Logo；无假字。

## V-08 竖屏社交循环三件套（9:16，各 10 秒）

### V-08a 竖版模块搭建

- 参考：01 建造工坊。

```text
Vertical social loop, 9:16, about 10 seconds, seamless loop, locked isometric camera. The upper 30 percent stays clean warm off-white negative space reserved for a headline. In the lower center, one empty square studded base plate receives cubes, an arch, steps, trees, screens and nodes that drop or slide into place group by group, forming a compact workshop island with tiny people and a white robot placing the final lime cube. Hold one second, then reverse the assembly back to the empty base plate for a seamless loop. No text, no rotation, no zoom, no morphing. No audio.
```

### V-08b 竖版 Workflow 点亮

- 参考：12 团队工作流；沿用 V-04 修复经验，写死背景恒定。

```text
Vertical social loop, 9:16, about 10 seconds, locked isometric camera, background stays constant warm off-white at identical brightness from first to last frame, never darkening. The upper 25 percent is clean negative space reserved for a headline. Below, four task platforms stack in a gentle S-curve from top to bottom; a clean path draws downward step by step, each platform node turning from pale lavender to purple with one lime active dot and a checkmark appearing, tiny teammates moving a few steps at each stage. The final platform raises a glowing lime cube while a person celebrates, then only the node lights fade back to the starting state while the scene and background remain fully bright. No text, no numbers, no rotation, no morphing. No audio.
```

### V-08c 竖版 Motion Poster 呼吸

- 参考：09 视觉设计室。

```text
Vertical motion poster, 9:16, about 10 seconds, seamless loop. A visual design studio island sits centered in the lower two thirds on a warm off-white background, upper third clean negative space reserved for a headline. The whole island breathes with a slow scale from 100 to 101.5 percent and back, foreground blocks drift up a few pixels, background cubes drift less, lime nodes pulse softly, plants sway almost imperceptibly, tiny people idle without walking. First and last frames identical. No text, no camera zoom, no rotation, no morphing. No audio.
```

- 三件套 QA：标题安全区全程无元素侵入；V-08b 背景亮度恒定（抽帧校验）；循环接缝无跳动。

## V-09 Prompt-to-Scene 产品演示（10 秒，16:9）

- 参考：02 AI 创作工作台（大面积空白画布）。
- 分镜：0–2s 空画布与抽象提示条；2–7s 逐块生成；7–9s 前景点亮；9–10s 完成定格。

```text
Product demo animation, 16:9, about 10 seconds, locked camera. A clean white canvas interface fills the frame on a warm off-white background, with one abstract rounded prompt bar at the bottom containing only soft grey placeholder bars, absolutely no readable text or letters. Timeline: 0-2s, a small purple cursor dot pulses in the prompt bar and a lime generate button shape lights up. 2-7s, a modular isometric island generates block by block inside the canvas, base plate first, then cubes, arch, screens, trees and nodes, each part appearing with a brief lime outline flash as it completes, tiny people and a white robot fading in last. 7-9s, foreground trees and shrubs rise along the bottom edge of the canvas and connection lines draw themselves between nodes. 9-10s, hold the completed scene perfectly still. No readable text, no fake typography, no logos, no morphing. No audio.
```

- QA：界面内零可读字符；生成顺序由基座向外；结尾定格供叠文案。

## V-10 三层视差长卷（10 秒，16:9，可循环）

- 参考：16 场景全览图 + 透明前景。
- 分镜：三层差速横移，首尾可接。

```text
Three-layer parallax panorama, 16:9, about 10 seconds, seamless loop, locked camera height with no zoom or rotation. Background layer: a gently tilted wall of white cards with tiny purple-and-lime isometric scenes slides slowly right to left. Middle layer: a row of small modular islands on square studded base plates, connected by thin paths and cylindrical nodes, glides leftward at medium speed, each island distinct, workshop, library, robot lab, waterfront, observatory. Foreground layer: enlarged purple trees, lime shrubs, white stepped platforms and blocks drift in the opposite direction along the bottom edge, fastest of the three layers, creating clear depth. Upper area stays clean warm off-white negative space. Motion is constant-speed and calm, pattern repeats seamlessly, no text, no morphing, no bouncing. No audio.
```

- QA：三层速度差可辨；前景不遮挡中景主体；循环点图案可接。

---

## 推荐批次（遵守单轮上限）

| 批次             | 内容                                                   | 说明                                |
| ---------------- | ------------------------------------------------------ | ----------------------------------- |
| 图片批 1（4 张） | I-09a 桌面 KV、I-10a 角色表、I-11a 海报墙、I-12 图标表 | 先补门面与 IP，验证角色与图标一致性 |
| 图片批 2（4 张） | I-09b 移动 KV、I-09c 分享图、I-10b 贴纸组、I-11b App   | 贴纸依赖 I-10a 冻结                 |
| 图片批 3（2 张） | I-11c 文稿封面、I-11d 展位                             | 补齐 Mockup 四件套                  |
| 视频批 1（6 段） | V-07、V-08a、V-08b、V-08c、V-09、V-10                  | 一轮打满，逐段抽帧 QA               |

## 通用质检清单

1. 风格：紫绿比例、等距角度、描边与阴影与 16 场景一致；柠檬绿只作焦点。
2. 文字：画面零可读字符、零假字、零 Logo，安全区纯净。
3. 角色：机器人与小人比例统一，无多余肢体，面罩与胸灯一致。
4. 构图：主体不裁切，留白比例符合规格，移动端安全区成立。
5. 视频：固定机位、背景亮度恒定、首尾帧可循环、结尾定格时长达标。
6. 透明资产：青底纯净，抠图后无色边，拆分单体不触边。
