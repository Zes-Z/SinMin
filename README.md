# Coppo 官网原型

这是位于仓库根目录的 Astro 静态站。当前“木漏日”是概念品牌，课程、咨询、案例和商品信息在正式上线前需要替换为真实内容。

## 本地运行

```bash
npm ci
npm run dev
```

构建与预览：

```bash
npm run build
npm run preview
```

## 结构

- `src/pages/`：首页、联系页、五个服务详情页，以及服务总览、教学名师、先辈有话说、清晰日本、喜物的 Astro 路由。
- `src/components/`：全站六栏目导航与页脚。
- `src/lib/home-v2.js`：首页栏目预览与对应的独立页面入口。
- `src/layouts/BaseLayout.astro`：公共页面框架、移动菜单和滚动设置。
- `src/lib/site.js`：原型文案与页面区块模板。
- `src/styles/global.css`：视觉样式与响应式布局。
- `public/assets/`：网站图片。
- `dist/`：构建产物，不纳入 Git。

滚轮使用 Lenis 提供轻微惯性（`lerp: 0.16`）。触屏保持原生滚动；系统选择“减少动态效果”时停用平滑效果。要调整力度，可修改 `BaseLayout.astro` 中的 `lerp`，数值越小惯性越明显。
