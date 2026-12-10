---
name: 图标切换
slug: icon-swap
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 图标切换]
version: 1.0.0
---

## 目标

一个「图标切换」组件的可交互动效：缩放 + 模糊 + 淡入淡出。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个图标切换动画组件，具体要求：

功能需求：
- 两个图标在同一位置切换
- 显示的图标淡入 + 清晰 + 放大到正常
- 隐藏的图标淡出 + 模糊 + 缩小

技术要求：
- 使用 CSS Grid 叠加两个图标
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 使用 data-state 控制（a/b）

动画参数：
- 过渡时长：250ms
- 模糊量：2px
- 缩小比例：0.25
- 缓动函数：ease-in-out

结构：
- 外层容器：.t-icon-swap，设置 data-state="a" 或 "b"
- 两个图标：.t-icon，分别设置 data-icon="a" 和 "b"
- 使用 grid-area: 1/1 让两个图标重叠

请提供完整的 CSS 和 HTML 结构。

## 技术约束

- 纯 CSS 动效 + 最少原生 JS，零第三方依赖
- 时长 / 缓动 / 颜色走 CSS 变量，便于主题化
- 支持 `prefers-reduced-motion`

## 验收

- 复制 CSS + HTML 到空白页即可运行
- 动效时长与缓动符合上方参数
- 浅色 / 深色下文字与背景可读
- 系统「减少动态效果」开启时不播放动画
