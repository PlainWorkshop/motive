---
name: 液态玻璃面板
slug: liquid-glass-panel
category: material
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables:
  - { key: title, label: 标题 }
  - { key: subtitle, label: 副标题 }
  - { key: --lg-blur, label: 模糊半径 }
  - { key: --lg-radius, label: 圆角 }
tags: [材质, 玻璃, liquid glass, 面板]
version: 1.0.0
---

## 目标

做一个放在彩色背景上的「液态玻璃」盒子（面板）：半透明、背景模糊提亮、镜面边缘光、分层阴影，里面能放标题/说明/按钮且文字清晰。用于展示或承载内容，风格接近 iOS 27 Liquid Glass（不是普通磨砂卡片）。

## 完整提示词

请用原生 HTML + CSS（不用任何框架、不引外部资源）实现一个液态玻璃面板：

1. **场景背景**：容器 `.glass-scene` 必须自带彩色背景（紫/蓝/粉/青的径向渐层 + 底色），因为玻璃要有东西可“透”；再放 1–2 个模糊光斑和一层超大低透明度文字（如「GLASS」）在玻璃后方，用来体现背景模糊。
2. **玻璃主体** `.glass-panel`：
   - 圆角 28px（可用 `--lg-radius` 覆盖），内边距 28–30px，白字。
   - 填充：`linear-gradient(180deg, rgba(255,255,255,.30), rgba(255,255,255,.10))`。
   - 模糊：`backdrop-filter: blur(18px) saturate(180%) brightness(1.06)`（同时写 `-webkit-backdrop-filter`；模糊半径用 `--lg-blur` 覆盖）。
   - 边框：1px `rgba(255,255,255,.55)`。
   - 阴影必须**多层**：近贴 `0 2px 6px rgba(0,0,0,.18)` + 中距 `0 18px 40px -18px rgba(0,0,0,.5)` + 远距 `0 44px 90px -34px rgba(0,0,0,.6)`，再加 `inset 0 1px 0 rgba(255,255,255,.7)` 和 `inset 0 0 0 .5px rgba(255,255,255,.35)` 做内高光与厚度。
3. **镜面边缘光**：`::before` 用两个径向渐变（左上强、右下弱）+ `mix-blend-mode:screen`；`::after` 内缩 1.5px 再加一道 0.5px 的亮边。
4. **内容**：小标签、标题（30px/800，带 `text-shadow 0 1px 3px rgba(0,0,0,.28)`）、副标题、以及一主一次两个玻璃按钮（主按钮白色实底、深色字；次按钮半透明白）。
5. **交互**：hover 上浮 4px 并加深阴影；按钮 hover 提亮、按下 `scale(.98)`；全部用 `transform`/`box-shadow` 过渡。
6. **主题**：支持 `html[data-theme="dark"]` 下有另一套更深、更饱和的背景；文字始终保持清晰。

## 技术约束

- 零依赖、单文件可跑；CSS 变量：`--lg-radius`、`--lg-blur`。
- **不要把裸长度直接塞进 `backdrop-filter`**：写成 `blur(var(--lg-blur,18px))`，变量里存 `18px`；若变量直接展开成 `18px saturate(...)` 会非法、整条声明失效。
- **不要用 `backdrop-filter: url(#filter)` + `feDisplacementMap` 做折射**：Chromium/WebKit 渲染不稳定，会不显示或整块变黑。
- 保留降级：`@supports not (backdrop-filter)` 时用不透明底色；`prefers-reduced-transparency` 去模糊；`prefers-reduced-motion` 去掉位移/过渡。
- 白色文字要有 `text-shadow`，保证在浅色光斑上也可读。

## 验收

1. 玻璃后方能看到被模糊的彩色背景与光斑/文字，且中间区域平整（不是整体水波）。
2. 顶边有可见的镜面高光，边缘有 1px 亮边与厚度感。
3. 桌面与手机宽度上面板不溢出，按钮不换行错乱。
4. 深色背景下文字清晰；关闭透明/降级模式时内容仍可读。
5. `getComputedStyle(panel).backdropFilter` 含 `blur(...)`，说明模糊真的生效。
