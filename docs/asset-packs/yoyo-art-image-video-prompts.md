# YOYO Art Landing 网站剖析与图片 / 视频生成 Prompt

> 对象：https://yoyo-art-landing.vercel.app/
> 阶段：只剖析与撰写 Prompt，不生成图片或视频。
> 观察范围：桌面宽屏完整滚动，并实际操作首屏、Scene Builder、应用方向、16 场景筛选、资产浏览器、Motion Poster、Workflow 与 Modular Playground。未验证移动端断点。

## 1. 核心结论

这不是普通品牌落地页，而是一个“模块化视觉系统实验场”：它同时展示一套 2.5D 等距插画语言、16 个场景资产、图层合成方法、应用方向和 6 个交互实验。

最值得生成的不是单张“好看的等距插画”，而是一套可复用资产系统：

1. 16 个同语法场景主图；
2. 可叠加的透明前景簇；
3. 模块 / 人物 / 机器人资产表；
4. 首屏卡片墙与动态海报；
5. 图层组装、模块搭建、工作流点亮等短循环视频。

页面资产状态也暴露了明确机会：16 张主图、49 项辅助条目，其中 22 项辅助资产缺失、27 项已接入；部分主图仅 384×256，适合卡片与详情，不适合大面积首屏放大。因此生成时应直接按高分辨率、干净边缘、可分层复用的标准制作。

## 2. 网站结构剖析

| 章节                                   | 内容                                                       | 对生成的启示                                         |
| -------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------- |
| 01 Enter the YOYO World                | 居中标题 + 16 场景倾斜卡片墙 + 放大透明前景                | 首屏图应分“卡片墙”和“前景层”生成，便于视差与循环滑动 |
| 02 The Language of YOYO                | 5 项视觉原则与颜色令牌                                     | 先建立 Style Lock，再批量生成场景                    |
| 03 Spatial Composition / Scene Builder | 背景、主体、前景、构图标记可开关                           | 每个场景最好拆成背景 / 主体 / 前景三层               |
| 04 One System, Many Expressions        | 品牌官网、创意工作流、资产图书馆、软件架构、协作空间       | 同一语法可换行业主体，不换透视与色彩                 |
| 05 Creative Experiments                | 画廊、空间合成、资产浏览器、动态海报、流程场景、模块游乐场 | 视频应围绕“组装、切换、点亮、呼吸”，而非大幅旋转     |
| 16 Scenes                              | 全部 16；插画 1、空间 4、识别 5、实验 6                    | 可做 16 张系列图，靠标志物区分、靠语法统一           |
| Asset Explorer                         | 主图与辅助资产目录、状态与尺寸                             | 资产表和透明单体比整图更适合长期复用                 |
| Motion Poster                          | 轻微缩放与位移的呼吸式海报                                 | 视频动作幅度小、固定机位、可循环                     |
| Workflow Scene                         | Collect → Compose → Connect → Publish                      | 适合节点逐个点亮、路径流动的流程视频                 |
| Modular Playground                     | 12 个模块位、紫 / 柠檬绿 / 纸白三色                        | 适合模块落位与换色的搭建视频                         |

## 3. 视觉系统

### 3.1 页面明确标注的令牌

- Primary Purple：`#7139E8`，建立品牌识别；
- Accent Lime：`#B8F32F`，只负责行动焦点、生长与小面积高亮；
- Paper White：`#FFFFFF`；
- Ink Black：`#171717`。

页面背景肉眼为暖灰白 / 米白，约 `#F3F3EE–#F6F6F0`，但页面未把它标为官方令牌，Prompt 中只作为背景氛围描述。

### 3.2 版式

- 中文粗黑大标题、两行断句；英文全大写小标签、宽字距、编号索引；
- 超大留白、细分隔线、左右不对称分栏、目录式列表；
- 卡片以 1px 浅灰边框、小圆角或直角为主，UI 阴影极轻；
- 局部用倾斜卡片墙、错位网格和放大前景打破严格网格。

生成整页海报时，文字应后期排版，不应让图片模型直接生成中文标题；模型只生成无字插画与留白。

### 3.3 插画语法

- 2.5D 等距视角，从左前上方俯视，平行投影、无消失点；
- 方形基座 / 平台、积木凸点、立方体、圆柱节点、拱门、阶梯、管道、屏幕、节点连线反复出现；
- 人物约 2–3 头身，圆头、简化四肢、极简面部，常穿柠檬绿、白、紫；
- 机器人圆润，白色外壳配紫色面罩；
- 哑光塑料 / 纸模 / 软陶感，平面分面明暗，细深灰或紫灰描边；
- 柔和接触阴影，无写实纹理、无强镜面反射；
- 中心主体 + 环绕节点 / 人物 + 四角小道具，主体不贴边，留白充足；
- 前景树木、平台、屏幕和积木被放大并遮挡下缘，形成景深。

### 3.4 动效语法

- 首屏卡片墙缓慢横向循环滑动，前景可切换，未观察到明显鼠标视差；
- Scene Builder 是图层开关与前景替换；
- Motion Poster 是轻微尺度 / 位移呼吸，不是旋转；
- Workflow 是四步状态切换，节点与路径承担叙事；
- Playground 是模块即时落位与整体换色，无复杂物理；
- 整体节奏舒缓、克制、无弹跳。

## 4. 我能生成的图片与视频方向

### 4.1 图片方向（按优先级）

| 编号 | 方向                    | 用途                         | 建议规格                       |
| ---- | ----------------------- | ---------------------------- | ------------------------------ |
| I-01 | 16 场景等距主插画系列   | 画廊、卡片、详情、应用配图   | 3:2 或 16:10，高分辨率，无字   |
| I-02 | 首屏卡片墙概念图        | Hero 背景 / 视觉提案         | 16:9，上半留白，下半卡片墙     |
| I-03 | 透明前景簇              | 叠加首屏与 Scene Builder     | 横向宽幅，透明背景，完整不裁切 |
| I-04 | 模块资产表              | 补齐辅助资产、长期复用       | 网格单体，统一角度与光源       |
| I-05 | 人物与机器人角色表      | 统一人物比例与姿势           | 多姿势、同一角色、无字         |
| I-06 | Motion Poster 静态海报  | 动态海报首帧 / 封面          | 4:5 或 3:2，主体居中偏下       |
| I-07 | 应用方向场景图          | 品牌、流程、资产、架构、协作 | 与 I-01 同语法换主体           |
| I-08 | 模块游乐场底图 / 状态图 | 交互原型、搭建视频首尾帧     | 12 个等距模块位，状态可对照    |

一次图片请求最多生成 4 张独立图片；16 场景应分批，并用第一批确认的图作风格参考。

### 4.2 视频方向（按优先级）

| 编号 | 方向                   | 核心动作                                       | 建议规格                 |
| ---- | ---------------------- | ---------------------------------------------- | ------------------------ |
| V-01 | 首屏卡片墙循环         | 卡片缓慢横移 + 前景轻微反向视差                | 16:9，约 10 秒，无缝循环 |
| V-02 | Scene Builder 图层组装 | 背景 → 主体 → 前景 → 标记逐层落位              | 16:9，固定机位           |
| V-03 | 模块世界搭建           | 基座、建筑、人物、节点依次组装                 | 16:9 或 1:1，首尾可循环  |
| V-04 | Workflow 节点点亮      | Collect → Compose → Connect → Publish 路径流动 | 16:9，四步节奏均匀       |
| V-05 | Motion Poster 呼吸     | 主体轻微缩放、漂移、节点脉冲                   | 4:5 或 16:9，极小幅度    |
| V-06 | 16 场景世界巡游 / 组装 | 场景卡依次落位，最终形成完整世界               | 多段生成后拼接           |

一次最多生成 6 段视频；更长成片可分段生成再拼接。视频模型是重新生成而非逐帧精确动画，因此固定机位、小位移、首尾帧一致比复杂运镜更可靠。

## 5. 全局 Style Lock（所有 Prompt 共用）

```text
STYLE LOCK — YOYO modular isometric visual system: clean 2.5D isometric illustration viewed from the upper front-left, strict parallel projection with no vanishing point, one consistent camera angle across the whole series. A compact modular island built on a square base plate with visible toy-block studs, cubes, cylinders, arches, steps, pipes, screens and small connected nodes. Primary purple #7139E8 as the dominant brand color, accent lime #B8F32F used sparingly for action highlights, plants, clothing and active nodes, supported by paper white #FFFFFF, ink black #171717, pale lavender and blue-grey. Matte plastic and paper-model materials, flat faceted shading, thin dark-grey or purple-grey outlines, soft contact shadows, no photorealistic texture, no glossy reflections. Tiny stylized people with round heads, simplified limbs and minimal faces, about 2–3 heads tall; rounded white robots with purple face visors. Generous negative space, orderly editorial composition, calm premium design-system aesthetic. Abstract UI blocks and geometric symbols only, no readable text, no letters, no numbers, no logo, no watermark.
```

### 共用负面 Prompt

```text
NEGATIVE: photorealism, realistic 3D render, one-point perspective, vanishing point, fisheye, top-down flat map, front elevation, dramatic camera angle, cyberpunk, neon glow, dark background, metallic chrome, glass reflection, clay noise, gritty texture, oversaturated colors, blue replacing purple, lime green dominating the scene, cluttered props, giant realistic people, detailed faces, extra limbs, distorted hands, readable text, fake typography, letters, numbers, logo, watermark, cropped subject, tilted horizon, messy composition.
```

使用方法：每条图片 / 视频 Prompt 后都拼接 Style Lock 与 Negative；若工具不支持负面词，把 Negative 改写为 “Avoid ...” 放在同一段末尾。

## 6. 图片 Prompt

### I-01 场景主插画母版（16 场景通用）

```text
Create one hero illustration for a modular visual-design system. Subject: [INSERT SCENE SUBJECT]. The scene sits as one complete isometric island in the center of a warm off-white background, occupying about 68% of the frame width, with clear breathing room on all sides. Build the subject from square platforms, toy-block studs, cubes, cylindrical nodes, arches, steps and a few connected screens. Place 3–5 tiny stylized people around the subject to show scale and collaboration. Use purple for the main architecture, white and pale lavender for secondary modules, and lime only for plants, clothing, active nodes and one focal detail. Three-layer depth: a few very small distant modules in the background, the complete island in the middle ground, and two slightly larger but still restrained foreground blocks near the lower corners without covering the subject. Clean editorial composition, matte paper-model finish, thin outlines, soft contact shadows, abstract UI shapes only, no readable text. Aspect ratio 3:2, high resolution, crisp vector-like edges.
[STYLE LOCK] [NEGATIVE]
```

#### 16 场景 Subject 替换表

| 编号 | 场景           | `[INSERT SCENE SUBJECT]`                                                                                                                                              |
| ---- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01   | 模块化建造工坊 | a modular construction workshop with a small purple crane lifting one cube, a stepped building platform, stacked blocks, tool modules and collaborating tiny builders |
| 02   | AI 创作工作台  | an AI creative workstation with a large abstract canvas screen, floating geometric image tiles, prompt-like blank panels, node connectors and tiny creators           |
| 03   | 机器人实验室   | a robot laboratory with a rounded white robot on a circular test platform, a purple robotic arm, conveyor modules, cylindrical tanks and tiny engineers               |
| 04   | 模块化数字校园 | a modular digital campus with blocky classroom buildings, arched gateways, paths, square trees, a small waterfront edge and tiny students                             |
| 05   | 共创社区       | a co-creation community plaza with shared tables, modular pavilions, connected people, speech-bubble-like blank shapes and glowing-free lime nodes                    |
| 06   | 知识图书馆     | a knowledge library with tall modular bookshelves, one giant open blank book as the central platform, search nodes, ladders, reading tables and tiny readers          |
| 07   | 软件连接网络   | a software connection network with one central purple service module, eight surrounding white service cubes, cylindrical nodes and clean connecting paths             |
| 08   | 协作圆桌       | a collaboration roundtable scene with a large circular table, tiny people seated around it, floating blank screens, node connectors and modular side platforms        |
| 09   | 视觉设计室     | a visual design studio with a huge abstract design canvas, color-block panels, geometric shape tools, a modular desk, plants and tiny designers                       |
| 10   | 开发者工具台   | a developer workbench with abstract code-window blocks without readable code, stacked device modules, keyboard-like grids, server cubes and tiny developers           |
| 11   | 交互展示舞台   | an interactive exhibition stage with a purple arch, large blank presentation screen, stepped audience platforms, spot-light cones as flat shapes and tiny presenters  |
| 12   | 团队工作流     | a team workflow island with four connected task platforms, blank task cards, progress paths, checkmark-like abstract symbols and tiny teammates moving between steps  |
| 13   | 数据观测站     | a data observatory with a stepped observation tower, abstract chart screens, orbiting node rings, telescope-like module and tiny analysts                             |
| 14   | 机器人协作组   | a group of rounded white robots with purple visors standing on a circular modular base, each holding a simple geometric tool, with lime chest lights                  |
| 15   | 积木水岸社区   | a block-built waterfront community with small purple and white houses, square lime trees, stepped docks, calm flat water shapes and tiny residents                    |
| 16   | 全球代码网络   | a stylized modular globe made of purple and white blocks, orbiting code-window tiles without readable code, connection arcs, cylindrical nodes and tiny operators     |

### I-02 首屏卡片墙概念图

```text
Create a wide website hero visual without any headline text. Upper half: clean warm off-white negative space reserved for typography. Lower half: a gently tilted wall of sixteen white scene cards in two to three staggered rows, each card showing a different tiny purple-and-lime isometric modular scene, thin light-grey card borders, very small corner radius, cards extending beyond the left and right edges. In front of the card wall, one enlarged transparent-style foreground cluster of purple round trees, lime shrubs, a white stepped platform, block studs and one abstract chart screen overlaps the bottom edge and creates depth, but does not cover the center. Calm editorial layout, lots of breathing room, no readable text on cards, no logo, no buttons, no browser frame. Aspect ratio 16:9, high resolution.
[STYLE LOCK] [NEGATIVE]
```

### I-03 透明前景簇

```text
Create one isolated foreground asset cluster for compositing over a website hero. A wide, low arrangement of enlarged modular elements: two purple round trees, lime shrubs, a white stepped platform with toy-block studs, one purple arch, one abstract chart screen, three cubes and two cylindrical nodes. Elements connect as one coherent foreground island, denser at the left and right ends and lower in the center so the main subject behind it remains visible. Fully isolated on a transparent background, complete silhouette, nothing cropped, clean alpha edges, no white fringe, no background plate, no cast shadow outside the cluster, generous transparent margin on all sides. Same upper front-left isometric angle, matte paper-model materials, thin outlines, purple dominant and lime used sparingly. Wide panoramic composition, high resolution PNG-style asset.
[STYLE LOCK] [NEGATIVE]
```

说明：若生成结果不是真透明，应要求纯色背景版本，再在后期抠图并检查白边；不要把白底图直接当透明资产。

### I-04 模块资产表

```text
Create a clean modular asset sheet on a warm off-white background: a precise 4-by-4 grid with sixteen isolated isometric building modules, one object per cell, equal scale, aligned baselines, generous spacing. Objects: square base plate with studs, purple cube building, white arch gateway, cylindrical node tower, stepped platform, small crane, abstract screen module, pipe connector, round purple tree, square lime tree, waterfront dock, circular collaboration table, bookshelf module, robot charging dock, bridge module, globe segment. Every object uses the same upper front-left isometric angle, same light direction, matte paper-model material, thin outline and soft contact shadow. No labels, no text, no numbers, no overlapping objects, no perspective drift between cells. Square composition, high resolution, crisp edges suitable for later cropping.
[STYLE LOCK] [NEGATIVE]
```

### I-05 人物与机器人角色表

```text
Create a character sheet on a warm off-white background showing the same tiny stylized human character in eight simple poses: standing, walking, pointing at a screen, carrying a cube, sitting at a table, climbing steps, waving, and collaborating with another person; plus four rounded white robots with purple visors in standing, holding a cube, pointing, and celebrating poses. Humans are 2–3 heads tall with round heads, minimal dot-and-line faces, simplified limbs, and outfits limited to lime, white, purple and ink black. All figures share identical proportions, outline weight, matte flat shading and soft contact shadows. Arrange in a neat grid with generous spacing, full bodies visible, no labels, no text, no realistic anatomy, no extra limbs, no distorted hands. Square composition, high resolution.
[STYLE LOCK] [NEGATIVE]
```

### I-06 Motion Poster 静态海报

```text
Create a vertical motion-poster key visual with no text. One complete isometric design-studio island floats in the center-lower area of a warm off-white background: a huge abstract canvas screen, purple modular architecture, lime plants, geometric shape tools, connected nodes and three tiny designers. Keep the upper 30% as calm negative space for later typography. Add three depth layers: tiny distant cubes, the main island, and two restrained foreground blocks near the bottom corners. The composition must remain readable as a still poster and work as the first and last frame of a subtle breathing animation. Matte paper-model finish, thin outlines, soft shadows, abstract UI only, no readable text. Aspect ratio 4:5, high resolution.
[STYLE LOCK] [NEGATIVE]
```

### I-07 应用方向场景图

```text
Create an application-scene illustration for [brand website / creative workflow / asset library / software architecture / collaboration space]. Translate the concept into one physical modular isometric island rather than a literal software screenshot: [INSERT 3–5 PHYSICAL METAPHORS]. Keep one dominant purple structure, white secondary modules, lime only on active nodes and small highlights, 3–5 tiny people, connected paths and abstract blank screens. Center composition with generous negative space, no readable text, no logo, no device mockup, no browser window. Aspect ratio 16:10, high resolution.
[STYLE LOCK] [NEGATIVE]
```

### I-08 模块游乐场状态图

```text
Create a modular playground board viewed in strict 2.5D isometric projection: a square base divided into twelve equal module positions in a 3-by-4 grid, five positions occupied by simple purple, lime and paper-white blocks with visible studs, seven positions shown as empty recessed slots. One tiny stylized person stands beside the board holding a lime cube. Clean warm off-white background, orderly spacing, every slot geometrically consistent, no warped grid, no labels, no numbers, no text. The image should work as both the starting frame and ending frame of a module-placement animation. Aspect ratio 4:3, high resolution.
[STYLE LOCK] [NEGATIVE]
```

## 7. 视频 Prompt

### V-01 首屏卡片墙无缝循环

```text
Animate a calm website hero visual, 16:9, about 10 seconds, seamless loop. The upper half remains clean warm off-white negative space with no text. In the lower half, a gently tilted wall of white cards showing tiny purple-and-lime isometric modular scenes slides slowly and continuously from right to left at a constant speed; cards repeat seamlessly with no jump at the loop point. A larger foreground cluster of purple trees, lime shrubs, a white stepped platform and block modules stays near the bottom edge and moves only a few pixels in the opposite direction for subtle parallax. Locked camera, no zoom, no rotation, no bounce, no card flipping, no morphing illustrations, no readable text appearing. Smooth, premium, quiet motion. No audio.
[STYLE LOCK] [NEGATIVE]
```

### V-02 Scene Builder 图层组装

```text
Create a fixed-camera layer-assembly animation, 16:9, about 10 seconds. Start with a warm off-white background and a faint square isometric base grid. Timeline: 0–2s the square base plate and distant background modules fade and settle into place; 2–5s the main purple modular workshop island builds upward block by block in an orderly sequence; 5–7s tiny people, trees, screens and cylindrical nodes appear in their final positions with tiny downward settling motion; 7–9s a restrained foreground cluster rises from the bottom edge and overlaps only the lower corners; 9–10s hold the complete composition perfectly still. Strict isometric angle never changes, no camera movement, no rotation, no melting geometry, no extra objects, no readable text. The final frame must match a clean hero illustration. No audio.
[STYLE LOCK] [NEGATIVE]
```

### V-03 模块世界搭建

```text
Create a satisfying modular world-building animation, 16:9, about 10 seconds, seamless loop. Begin with one empty square base plate with toy-block studs on a warm off-white background. Cubes, arches, steps, a small crane, trees, screens and cylindrical nodes drop or slide into place one group at a time, each landing with a very small settle and soft contact shadow. Tiny stylized people walk short straight paths and place the final lime cube; connection lines then draw themselves between nodes. Hold the completed purple-and-lime isometric island for one second, then reverse the assembly in the same orderly way back to the empty base for a seamless loop. Locked isometric camera, parallel projection, no zoom, no spin, no physics chaos, no morphing, no readable text. Quiet, precise, design-system motion. No audio.
[STYLE LOCK] [NEGATIVE]
```

### V-04 Workflow 节点点亮

```text
Create a four-step workflow animation as one physical isometric island, 16:9, about 10 seconds. Four connected platforms form a gentle S-shaped path: collect, compose, connect, publish, represented only by abstract icons and blank cards, with no readable words. Timeline: 0–2s the first platform and its node turn from pale lavender to purple with one lime active dot; 2–4s a clean path draws to the second platform and geometric tiles assemble; 4–7s the path continues to a central connection hub and surrounding nodes light up in sequence; 7–9s the final platform opens like a stage and a small lime cube rises as the completed output; 9–10s hold all four steps active, then gently dim back to the starting state for looping. Tiny people point and move only a few steps. Locked camera, no rotation, no broken lines, no fake text, no numbers. No audio.
[STYLE LOCK] [NEGATIVE]
```

### V-05 Motion Poster 呼吸

```text
Animate this isometric poster as a subtle breathing motion graphic, 4:5, about 10 seconds, seamless loop. Keep the exact same composition, characters, architecture, colors and isometric angle. The whole island scales from 100% to 101.5% and back with slow ease-in-out; foreground blocks drift upward by only a few pixels, background cubes drift slightly less, creating gentle depth. Lime nodes pulse softly in brightness, tree canopies sway almost imperceptibly, and tiny people make minimal idle movements without walking. No camera zoom, no rotation, no object morphing, no new props, no text appearing, first and last frames identical. Calm premium motion-poster feeling. No audio.
[STYLE LOCK] [NEGATIVE]
```

### V-06 16 场景组装成世界

```text
Create a brand-world assembly animation, 16:9, about 10 seconds. Sixteen small white cards, each containing a different tiny purple-and-lime isometric modular scene, begin scattered in an orderly staggered grid on a warm off-white background. The cards glide into a gently tilted two-row wall, then the scene islands lift slightly out of their cards as simplified modular blocks and connect through thin paths and cylindrical nodes, forming one larger visual world across the lower half of the frame. A restrained foreground cluster of purple trees, lime shrubs and a white platform settles along the bottom edge. End with a calm, complete hero composition and generous negative space above for later typography. Locked camera, no readable text, no logo, no card flipping, no morphing faces, no chaotic motion. No audio.
[STYLE LOCK] [NEGATIVE]
```

## 8. 推荐生产顺序

1. 先生成 I-01 的 01 建造工坊、06 知识图书馆、09 视觉设计室、15 水岸社区四张，验证透视、紫绿比例、人物比例和材质；
2. 选定一张作为风格参考，再分批补齐其余 12 个场景；
3. 生成 I-03 透明前景与 I-04 模块资产表，补齐辅助资产；
4. 用确认后的静态图做 V-02 / V-05 首帧，再生成视频；
5. 最后做 V-01 首屏循环与 V-06 世界组装；
6. 所有标题、编号、按钮和说明文字后期排版，不交给生成模型。

## 9. 质检清单

- 透视：是否始终平行等距、无消失点、无镜头旋转；
- 色彩：紫色是否为主、柠檬绿是否只作小面积焦点；
- 几何：方形基座、积木凸点、圆柱节点是否保留；
- 人物：是否 2–3 头身、面部极简、无多肢和手部畸变；
- 材质：是否哑光纸模 / 塑料感，而非写实 3D、金属或霓虹；
- 文字：屏幕、书页、代码窗是否只有抽象块、无伪文字；
- 构图：主体是否完整、不贴边、前景是否遮挡过重；
- 透明资产：边缘是否干净、无白边、无半透明脏边；
- 视频：建筑是否融化、人物是否滑步、连线是否断裂、循环接缝是否跳变；
- 分辨率：是否直接按高分辨率生成，避免把 384×256 级别素材放大到首屏。
