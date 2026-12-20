# Changelog

## 1.4.0 — 2026-12-20
- **两个项目合并为一个**：旧版纯静态「我的组件库」的 23 个 transitions.dev 免费配方全部迁入 Motive，组件数 14 → **37**（9 个重叠组件保留 Motive 版，不重复收录）；迁移校验通过（32/32 组件的 CSS 变量、`.t-*` 选择器与五件套文件全部覆盖）后旧项目已删除，4322 静态服务下线；上游参考页存档于 `docs/upstream-reference/transitions-dev-archive.html`。
- 新增 8 个分类：反馈 / 布局 / 浮层 / 材质 / 文本 / 输入 / 加载 / 悬停；首页分类 chips、统计数字（组件数 / 分类数 / 依赖 0）全部改为读 manifest。
- **UI v2**：去掉满屏渐变与多层毛玻璃，改克制中性底 + 紫色强调（实色面 + 细边框、hover 抬升 1px）；详情页改为左「预览 + 源码」右「常驻 Prompt」两栏，Prompt 面板 sticky；预览画布加细点阵并随左栏撑满；工具栏收成一行。
- 新增 23 个自包含 demo（`pcl:ready` / `pcl:theme` 契约 + 独立触发按钮）、`meta.json`、`prompt.md`（frontmatter 带 a11y / 可调参数）、`code/styles.css`、`code/markup.html` 与真实截图缩略图。
- 验收脚本随组件数扩展：`npm run verify` 90 → **205 项**，全通过，CLS 0。

## 1.3.0 — 2026-12-10
- 新增 4 个液态玻璃组件：`liquid-glass-panel`、`liquid-glass-capsule`（Canvas 边缘折射）、`liquid-glass-frost`（Frost Veil）、`liquid-glass-crystal`（Clear Crystal）。
- 新增自动化验收脚本 `npm run verify`（Playwright 78 项：路由/标题/变量/iframe/画布非空/移动端无溢出/页面报错 + LCP/CLS）。
- 新增 Lighthouse 报告（`docs/lighthouse-*.json`）：首页 Performance 93 / A11y 95 / BP 100 / SEO 100；组件页 97 / 100 / 96 / 100。
- Prompt schema 增加 `a11y` 字段（覆盖全部组件）；Prompt 中的 `{{变量}}` 高亮显示。

## 1.2.0 — 2026-12-10
- 上线 GitHub Pages：https://plainworkshop.github.io/motive/
- 组件独立路径 `/library/<slug>/`（旧 `?c=` 兼容并改写）。
- 预览宽度切换：自适应 / 768 / 390。
- Prompt 正文搜索接通（首页 + 侧栏）。
- 站点外壳改为 Liquid Glass（玻璃胶囊顶栏、毛玻璃卡片/侧栏/详情、环境光晕；含 reduced-transparency / contrast / 无 backdrop-filter 降级）。

## 1.1.0 — 2026-12-09
- Prompt 变量 + 实时预览联动；「复制给 AI」。
- 真实截图缩略图（`npm run shots`，playwright-core + 本机 Chrome）。
- 新增 `download-card` 深色下载卡片组件。

## 1.0.0 — 2026-12-09
- Astro 5 静态重构：组件目录即真源（`components/<slug>/{meta.json,prompt.md,demo,code}`），构建校验 + manifest。
- 迁移 9 个组件；首页精选 + 组件库左右两栏、浅/深主题、Prompt 优先、源码折叠、移动端主从布局。
