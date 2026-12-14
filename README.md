# YOYO Art Landing

YOYO 是一个展示模块化等距插画、动态作品和交互实验的响应式站点。新版使用 React、TypeScript 和 Vite，覆盖首页、作品、实验和资产库四个入口。

## 在线体验

- [新版首页](https://yoyo-art-landing.vercel.app/)
- [经典版](https://yoyo-art-landing.vercel.app/versions/classic/index.html)
- [作品展台](https://yoyo-art-landing.vercel.app/#expanded-visuals) · [实验目录](https://yoyo-art-landing.vercel.app/#experiments) · [资产库](https://yoyo-art-landing.vercel.app/#assets)

点击页头 YOYO 标志旁的「新版」或「经典版」切换站点版本。点击菜单外或按 Esc 可收起。经典版保留发布提交 `d1faba3` 的单页布局和交互。新版右上角提供独立的展示模式切换，首次打开默认使用管理简洁风，选择艺术创意风后会在当前浏览器记住偏好。

[![YOYO 空间构图工作台，支持图层调整与 PNG 导出](docs/media/scene-builder.png)](https://yoyo-art-landing.vercel.app/#composition)

## 新版功能

- **作品**提供主视觉、吉祥物、应用、图标、场景和动态六个分类，支持原图预览、键盘操作和原文件下载。动态卡片按交互加载视频。
- **实验**提供空间构图、场景实验、模块搭建、视觉基因、行业应用、动态海报和工作流场景。详情页使用统一的返回入口、控件选中样式和操作面板。
- **资产库**覆盖 204 条目录记录，提供范围、类别、状态和关键词筛选，以及素材规格、来源和下载。其中 193 项关联媒体文件，11 项为代码实现。搜索“新生成”可查看 [22 张新增辅助插画及生成说明](docs/asset-packs/auxiliary-prompts.md)，含 17 张透明图层。
- **[空间构图](https://yoyo-art-landing.vercel.app/#composition)**可从 16 张高清场景与 6 个前景中组合画面。创意模式支持拖动前景、方向键定位和导出 1920 × 1280 PNG。
- **[高清场景](https://yoyo-art-landing.vercel.app/#gallery)**使用扩展素材包中 16 张 1920 × 1280 的同主题作品。资产库保留原有的 384 × 256 裁片，可切换查看并下载不同构图的高清版。
- **界面系统**展示扩展素材的分类统计，支持筛选和导出 JSON。新版也支持 `Ctrl/Cmd + K` 搜索并跳转到页面或实验。
- **创意模式**支持按筛选结果连续预览图片、切换底色、缩放和平移。空间构图与模块搭建支持撤销、重做和重置。参见[创意四页说明与快捷键](docs/CREATIVE_PAGES.md)。
- **创意 UI 资产**包括 16 张基础装饰、12 张核心装饰和 5 张工作室图件。卡片、弹窗与控件按需复用内框、图标底座和按钮饰边。交互光效支持减少动态效果偏好。

[创意装饰预览与逐张下载](https://yoyo-art-landing.vercel.app/assets/creative-ui/index.html)

## 本地开发

需要 Node.js 22.12+ 和 npm。

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 4179
```

打开 [新版](http://127.0.0.1:4179/) 或 [经典版](http://127.0.0.1:4179/versions/classic/index.html)。

```bash
npx playwright install chromium
npm run verify
npm run build
```

`npm run verify` 检查类型、代码规范、格式和端到端交互。视觉检查覆盖 1920、1440、1280、768 和 380px 五种视口宽度。生产构建输出到 `dist/`。

新增或替换扩展素材后，使用 `npm run assets:expanded` 更新索引与视频海报，再运行 `npm run assets:inventory` 更新清单。索引生成依赖 Python 3.10+、Pillow、FFmpeg 和 FFprobe。

## 发布与文档

GitHub 的生产源码在 `main`，Vercel 项目名为 `yoyo-art-landing`。当前项目未开启 Git 自动部署，推送后需在已绑定项目的目录执行 `vercel deploy --prod` 并验证生产域名。经典版的入口和构建产物位于 `public/versions/classic/`，并复用 `public/assets/` 下的原版媒体。更新新版时应保留经典版引用的媒体路径。经典版可从 `d1faba3` 重新构建，使用 Vite 的 `--base /versions/classic/`，发布入口另加载共用的版本菜单样式。

- [YOYO 产品界面设计系统](docs/PRODUCT_UI_SYSTEM.md)
- [创意 UI 装饰资产与使用规则](docs/asset-packs/yoyo-creative-ui.md)
- [组件架构](docs/COMPONENT_ARCHITECTURE.md) · [交互规范](docs/INTERACTION_SPEC.md) · [响应式规范](docs/RESPONSIVE_SPEC.md)
- [素材清单](docs/ASSET_INVENTORY.md) · [扩展素材接入清单](docs/EXPANSION_INTEGRATION_PLAN.md)
- [参考站研究与实现沿革](docs/REFERENCE_ANALYSIS.md)

用户提供的素材保留原有权利归属，复用前请确认使用许可。
