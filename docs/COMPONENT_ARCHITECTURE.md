# 组件架构

## 页面树

    App
    ├── SiteNavigation
    ├── main / ViewContent
    │   ├── 首页 → HeroGallery
    │   ├── 作品 → ExpandedVisuals / GalleryArchive / HeroImageWall / ExpandedMotion
    │   ├── 实验 → ExperimentsIndex 或单个实验
    │   ├── 资产库 → AssetExplorer
    │   ├── ScrollReveal
    │   └── ArtworkPreview
    └── SiteFooter

`App` 根据 URL 片段挂载当前视图。实验和作品的原有链接仍能直达相应内容。预览、筛选和编辑状态保存在当前视图中。

## 组件职责

| 模块                  | 职责                                                                      |
| --------------------- | ------------------------------------------------------------------------- |
| HeroGallery           | 首页主图与作品、实验、资产库入口                                          |
| HeroImageWall         | 场景墙的三条滚动轨道、前景切换和原图预览                                  |
| VisualStory           | 五个视觉原则与颜色令牌演示                                                |
| CompositionPlayground | 可切换场景、背景/主体/前景/注释图层与前景素材                             |
| ApplicationsShowcase  | 五个应用方向、统一与失配布局状态                                          |
| ExperimentsIndex      | 七项交互实验的入口                                                        |
| GalleryArchive        | 主图分类、跨栏作品布局和详情请求                                          |
| ExpandedVisuals       | 三端主视觉、角色表、贴纸预览、应用载体与图标下载                          |
| ExpandedExperiments   | 昼夜对比、四季交叉淡化、纹样平铺、两种全景和 AR 序列帧                    |
| Panorama              | 鼠标拖动、触屏横滑、滚轮和方向键平移，以及位置反馈                        |
| AssetExplorer         | 主图、辅助条目及扩展素材的搜索、分类、分页和预览请求                      |
| MotionPoster          | 四段动态海报的切换与显式播放控制                                          |
| ExpandedMotion        | 核心、S、A、B 动态分组与机器人故事分集                                    |
| VideoCard             | 首帧、播放状态、键盘按钮与按交互加载                                      |
| WorkflowScene         | 四步工作流和关联场景资产                                                  |
| ModularPlayground     | 模块网格的放置、移除、换色与重置                                          |
| ArtworkPreview        | 原生 dialog 承载图片、视频与元数据，支持 Escape、焦点归还和原件下载       |
| ScrollReveal          | IntersectionObserver 揭示和 requestAnimationFrame 视差，不持有 React 状态 |

## 内容模型

| 文件                          | 模型                                                |
| ----------------------------- | --------------------------------------------------- |
| src/data/yoyo-assets.ts       | 16 个主视觉的路径、尺寸、来源、用途、类别与图像约束 |
| src/data/assets.ts            | 49 项辅助记录、状态、文件路径和 intended layer      |
| src/data/gallery.ts           | 画廊卡片、类别、描述与编号                          |
| src/data/applications.ts      | 五类应用演示内容与图像对应关系                      |
| src/data/landing-content.ts   | 视觉原则、实验目录和工作流步骤                      |
| src/data/site-navigation.ts   | 一级导航、作品分类与旧片段映射                      |
| src/data/expanded-assets.json | 扩展源文件索引，含尺寸、透明、字节数和视频海报      |
| src/data/expansion-content.ts | 扩展展项、昼夜配对、视频分组与素材说明              |

UI 的计数和过滤从这些模型推导，不重复在 JSX 中维护展示数字。资产清单由 scripts/generate-asset-inventory.mjs 读取模型后生成。

## 状态边界

- 路由：URL 片段控制视图，支持直接访问、刷新及浏览器前进后退。
- 局部：各组件使用 useState；筛选/搜索变化会重置对应分页或类别状态。
- 系统状态：`useReducedMotion` 为视频卡片、动态海报和 GIF 预览提供减少动态偏好。`useVideoPlayback` 在交互时附加视频源，离开视口时暂停。
- 预览和筛选属于当前视图。刷新或退出视图会恢复默认状态。

## 样式入口

`src/main.tsx` 依次载入设计令牌、全局样式与各区样式。`expansion.css` 复用既有间距、字号和颜色令牌，并定义图片比例、平铺与淡入淡出的布局规则。
