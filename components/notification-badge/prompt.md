---
name: 通知徽章
slug: notification-badge
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 通知徽章]
version: 1.0.0
---

## 目标

一个「通知徽章」组件的可交互动效：对角线滑入 + 弹性弹出效果。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个通知徽章组件，具体要求：

功能需求：
- 徽章显示未读数量
- 出现时从右上角对角线滑入
- 带弹性弹出动画（bounce 效果）
- 消失时缩小 + 模糊

技术要求：
- 使用 CSS 动画
- 支持 prefers-reduced-motion
- 徽章绝对定位在父元素右上角
- 使用 data-open 属性控制状态

动画参数：
- 滑入时长：260ms
- 弹出时长：500ms，使用 cubic-bezier(0.34, 1.36, 0.64, 1)
- 缩小时长：180ms
- 模糊量：2px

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
