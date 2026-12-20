# Motive · 提示词驱动的组件库

一个 **Prompt 优先**的个人动效组件库：每个组件都附带一段可直接复用的 Prompt，详情页的主信息是 Prompt，源码降为折叠的次要信息。纯前端、零第三方依赖，深色 / 浅色双主题。

> 在旧版（Transitions.dev 改的纯静态页）基础上重构：Astro 静态壳 + 原生 HTML/CSS/JS 组件 + 自建设计系统，第三方 logo / 封面全部自制。

## 技术栈

- **Astro 5**（静态输出，几乎不发客户端 JS）
- 组件：**原生 HTML + CSS + 最少 JS**，跑在 `sandbox="allow-scripts"` 的 iframe 里（与主站完全隔离）
- 设计系统：自建 CSS 变量（颜色 / 间距 / 圆角 / 阴影 / 字号 / 缓动），无外部字体、无第三方图标
- **视觉（UI v2）**：克制中性底 + 单一紫色强调——实色面 + 细边框，不用毛玻璃与重阴影，让组件预览成为页面上唯一亮点；详情页左「预览 + 源码」、右「常驻 Prompt」两栏（Prompt 随滚动固定）；`prefers-reduced-transparency` / `prefers-contrast` 下自动降级

## 页面

- `/` 首页：Hero + 搜索 + 分类筛选 + 精选组件网格（静态缩略图，无 live iframe）
- `/library/` 组件库：左侧分类侧栏（可搜索名称/描述/**Prompt 正文**）+ 右侧详情
  - `/library/<slug>/` 每个组件的独立可分享 URL（构建时静态生成，SEO 友好；旧 `?c=<slug>` 仍兼容并自动改写为干净路径）
  - 实时预览（1 个 iframe，可切浅色 / 深色、**自适应 / 768 / 390 宽度**，跟随站点主题）
  - **Prompt**（主）：完整规范，一键复制
  - 源码（次）：CSS / HTML，默认折叠

## 目录结构

```
components/<slug>/          # 每个组件一个文件夹（唯一真源）
  meta.json                 # slug/name/description/category/tags/version/target/deps/order
  prompt.md                 # 主 Prompt（frontmatter: target/deps/variables/tags/version + 目标/完整提示词/技术约束/验收）
  demo/index.html           # 可运行预览（自包含，跑在 sandbox iframe）
  code/styles.css           # 展示/复制用的 CSS
  code/markup.html          # 展示/复制用的 HTML
scripts/
  seed-components.mjs       # 从旧 data.js 生成 9 个组件目录 + 缩略图（一次性迁移用）
  build-manifest.mjs        # 校验组件目录 → 生成 src/data/manifest.json + 搜索索引 + 拷贝 demo 到 public/
src/
  pages/index.astro
  pages/library.astro
  layouts/Base.astro
  styles/global.css
  data/manifest.json        # 构建产物（git 忽略）
public/
  thumbnails/<slug>.svg      # 自绘缩略图
  components/<slug>/         # 构建时从 demo/ 拷贝（git 忽略）
```

## 开发

```bash
npm install
npm run dev      # 先跑 manifest，再起 Astro 开发服务器
npm run build    # manifest + 静态构建到 dist/
npm run preview  # 预览 dist/
npm run shots    # 用本机 Chrome 截真实缩略图到 public/thumbnails/*.png
npm run verify   # Playwright 自动验收（路由/变量/iframe/画布/移动端/CWV）
```

## 部署（GitHub Pages）

线上：**https://plainworkshop.github.io/motive/**

- Astro `base: '/motive'`（见 `site.config.mjs`），所有内部链接与资源都带该前缀。
- `.github/workflows/deploy.yml`：推送到 `main` 自动 `npm ci → npm run build → deploy-pages`。
- 仓库 Settings → Pages 的 Source 须为 **GitHub Actions**。
- 修改站点路径只改 `site.config.mjs` 里的 `BASE` / `SITE`。

## 框架变体（React / Vue）

`components/<slug>/code/react.jsx` 与 `code/vue.vue` 存在时，详情页源码区会多出「React / Vue」两个可复制块（现有 6 个：4 个液态玻璃 + 模态框 + 下拉菜单）。液态玻璃变体通过 `window.initCapsule` / `window.initGlassTile` 挂载对应 `demo/*.js` 引擎；把引擎与 `styles.css` 一起复制即可。

## Prompt A/B

见 `docs/ab/README.md`：同一个 Prompt 跑 Codex 与 Claude 的产出与评分（当前样本：liquid-glass-panel）。

## 变量（可选，Prompt 联动）

在 `meta.json` 里声明 `variables`，详情页会出现变量输入区，改值**实时同步到 iframe 预览**，并在复制时替换 Prompt 中的 `{{key}}` 占位符：

```json
"variables": [
  { "key": "fileName", "label": "文件名", "default": "design-system-v2.zip" },
  { "key": "--dc-accent", "label": "强调色", "default": "#3b82f6" }
]
```

预览页（`demo/index.html`）需支持该约定：
- 根节点加 `data-vars-root`；以 `--` 开头的 key 会作为 CSS 变量写到它上面
- 需要改文字的节点加 `data-bind="key"`
- 监听 `postMessage` 的 `{ type: 'pcl:vars', values: {...} }`（download-card 的 demo 可作范本）

> `复制 Prompt` 复制填好变量的提示词；`复制给 AI` 额外拼上技术栈、依赖、可调参数，并注明「只输出完整可运行代码」。

## 新增一个组件（生成闭环）

收到一个「灵感 / 提示词」后，新增 `components/<slug>/`：

1. `meta.json`：填 `slug/name/description/category/tags/version/target/deps/order`
2. `prompt.md`：frontmatter + `## 目标 / ## 完整提示词 / ## 技术约束 / ## 验收`
3. `demo/index.html`：自包含预览页（内联 CSS + 组件 HTML + 一个状态切换按钮，监听 `pcl:theme` 消息切主题）
4. `code/styles.css` + `code/markup.html`：可复制源码
5. `public/thumbnails/<slug>.svg`：自绘封面
6. `npm run build` —— 构建会自动校验（slug 重复、缺文件、路径非法直接失败），页面与搜索自动收录。

> 也可以直接把提示词发给 AI，让它按上面规范落目录；`build` 通过即自动上线。

## Prompt 规范

- `target`：目标框架（当前统一 `vanilla-html`）
- `deps`：依赖（统一 `[]`，强制零依赖）
- `variables`：运行时可调变量
- `a11y`：动效遵循 prefers-reduced-motion、可键盘聚焦、正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
- 正文含「完整提示词 + 技术约束 + 验收」——复制出去能稳定复现同款效果

## 许可 / 素材

站点 logo、缩略图、设计系统均为自建；组件源码为自写实现（旧库仅作动效思路参考，不复用其 CSS / 图形资产）。