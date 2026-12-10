# Changelog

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
