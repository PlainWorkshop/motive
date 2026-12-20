---
name: 加号菜单变形
slug: plus-menu-morph
category: overlay
category_label: 浮层
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘操作（Enter/Space 触发）；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [浮层, 加号菜单变形]
version: 1.0.0
---

## 目标

一个「加号菜单变形」组件的可交互动效：圆角方块展开为菜单。纯前端、零依赖，复制 CSS + HTML 即可用。

## 完整提示词

请帮我实现一个「加号菜单变形」组件，要求：

功能需求：
- 效果：圆角方块展开为菜单
- 触发方式：用户交互触发一次，可反复重放，结束后回到可再次触发的静止态
- 状态由 `data-*` 属性或 class 驱动，CSS 负责全部过渡，JS 只改状态

技术约束：
- 纯 HTML + CSS + 原生 JS，零第三方依赖，不使用动画库
- 只对 `opacity` / `transform` / `filter` 做动效，避免触发布局重排
- 所有时长、缓动、位移距离以 CSS 变量暴露（见下方可调参数）
- 提供 `@media (prefers-reduced-motion: reduce)` 分支，关闭位移动效但保留最终状态
- 组件自包含，不依赖父页面的全局样式

可调参数（默认值）：
- `--morph-open-dur` = `350ms`
- `--morph-close-dur` = `250ms`
- `--morph-ease` = `cubic-bezier(0.34, 1.25, 0.64, 1)`
- `--morph-close-ease` = `cubic-bezier(0.22, 1, 0.36, 1)`
- `--morph-r-closed` = `40px`
- `--morph-r-open` = `20px`
- `--morph-fade-dur` = `200ms`
- `--morph-slide` = `40px`
- `--morph-rotate` = `45deg`
- `--morph-scale` = `0.97`
- `--morph-blur` = `2px`

## 技术约束

- 目标环境：`vanilla-html`，无构建步骤
- 动效只走合成层属性；不使用 `left/top/width/height` 做过渡（需要尺寸过渡时用 transform 或 grid 技巧）
- 状态机保持单向：JS 只负责 `data-*` / class 的切换，不写 `requestAnimationFrame` 补间

## 验收

- [ ] 触发一次能看到完整动效，再次触发能重放
- [ ] 动效结束元素停在最终状态，不会因为动画结束而消失
- [ ] 深色与浅色背景下都清晰可辨
- [ ] `prefers-reduced-motion: reduce` 下无位移，内容依然可见
- [ ] 键盘可达：触发控件可 Tab 聚焦并用 Enter/Space 激活
- [ ] 不引入任何第三方依赖
