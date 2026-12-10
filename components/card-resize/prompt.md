---
name: 卡片尺寸调整
slug: card-resize
category: layout
category_label: 布局
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [布局, 卡片尺寸调整]
version: 1.0.0
---

## 目标

一个「卡片尺寸调整」组件的可交互动效：平滑的宽高过渡动画。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个卡片尺寸平滑调整组件，具体要求：

功能需求：
- 支持卡片宽高动态变化
- 过渡动画流畅自然

技术要求：
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 动画属性：width 和 height
- 使用 will-change 优化性能

动画参数：
- 过渡时长：300ms
- 缓动函数：cubic-bezier(0.22, 1, 0.36, 1)

使用方式：
- 给元素添加 .t-resize 类
- 通过 JavaScript 或状态类改变 width/height

请提供完整的 CSS。

## 技术约束

- 纯 CSS 动效 + 最少原生 JS，零第三方依赖
- 时长 / 缓动 / 颜色走 CSS 变量，便于主题化
- 支持 `prefers-reduced-motion`

## 验收

- 复制 CSS + HTML 到空白页即可运行
- 动效时长与缓动符合上方参数
- 浅色 / 深色下文字与背景可读
- 系统「减少动态效果」开启时不播放动画
