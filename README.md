# Sinmin 官网原型

这是以 Sinmin 仓库根目录为项目根目录的 Astro 静态站。当前“木漏日”是概念品牌；正式上线前须用真实的主体、师资、服务、案例和商品信息替换示例内容。

## 本地运行

```bash
pnpm install
pnpm dev
```

默认在 `http://localhost:4321/sinmin/` 查看。检查静态构建：

```bash
pnpm build
```

## 页面与内容双轨

**页面布局**在 `src/components/`、`src/pages/`、`src/layouts/` 和 `src/styles/global.css`。**经常更新的内容**在 `src/content/*.json`；改文案、服务说明或卡片顺序时，通常只需编辑对应 JSON 文件。全站设置（品牌、导航、微信头像入口）与首页单页内容集中在根目录的 `SiteConfig.ts`。

| 内容文件 | 更新范围 |
| --- | --- |
| `SiteConfig.ts` | 全站配置及首页各区块的标题、文案、卡片与链接文字 |
| `services.json` | 五个服务的名称、适用人群、说明与服务点 |
| `services-overview.json` | 服务总览页与详情页共用文案 |
| `teachers.json` | 教学名师页的介绍与师资卡片 |
| `stories.json` | 先辈故事与成果展示内容 |
| `resources.json` | 免费资源、区域介绍与可交互时间线 |
| `shop.json` | 喜物栏目与商品分类说明 |
| `contact.json` | 联系页与演示表单文字 |

新增服务时，在 `services.json` 的 `items` 中增加项目，并在 `services-overview.json` 的相应分组添加入口。Astro 会根据服务 `id` 自动生成 `/services/<id>/` 页面。首页的服务预览卡片另由 `SiteConfig.ts` 控制。

导航在首页使用锚点；从子页面点击会返回首页相应区块。首页区块中的内容链接才进入独立页面。

首页头像组的三个微信入口在根目录 `SiteConfig.ts` 的 `wechat.contacts` 中维护。第三个 `komorebi_demo` 是标注为示例的占位账号，正式使用前请替换。

## 滚动设置

Lenis 只为滚轮增加轻微惯性（`lerp: 0.16`），触屏保持原生滚动，并遵守系统的“减少动态效果”设置。锚点位置只由 `src/styles/global.css` 中的 `scroll-margin-top` 控制；不要再叠加 Lenis 的 `anchors.offset`，否则会把跳转位置推低。

GitHub Pages 项目站点使用 `/sinmin/` 作为基础路径；`astro.config.mjs` 中的 `base` 与 `src/lib/paths.ts` 会为生成资源和手写站内链接加上此前缀。
