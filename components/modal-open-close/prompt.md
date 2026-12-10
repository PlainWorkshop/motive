---
name: 模态框开关
slug: modal-open-close
category: overlay
category_label: 浮层
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [浮层, 模态框开关]
version: 1.0.0
---

## 目标

一个「模态框开关」组件的可交互动效：缩放 + 淡入淡出。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个模态框开关动画组件，具体要求：

功能需求：
- 遮罩层淡入淡出
- 模态框缩放 + 淡入淡出
- 打开和关闭使用不同时长

技术要求：
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 遮罩层固定定位，占满视口
- 使用 data-state 控制（open/closed）

动画参数：
- 打开时长：250ms
- 关闭时长：150ms
- 缩放比例：0.96
- 缓动函数：cubic-bezier(0.22, 1, 0.36, 1)

结构：
- 外层：遮罩层（.t-modal-overlay）
- 内层：模态框内容（.t-modal）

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
