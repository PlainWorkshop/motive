---
name: 错误抖动
slug: error-shake
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 错误抖动]
version: 1.0.0
---

## 目标

一个「错误抖动」组件的可交互动效：输入验证失败的抖动反馈。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个输入框错误抖动动画组件，具体要求：

功能需求：
- 输入验证失败时左右抖动
- 抖动幅度逐渐减小
- 动画结束后自动回到中心位置

技术要求：
- 使用 CSS 动画（@keyframes）
- 支持 prefers-reduced-motion
- 使用 data-error 属性触发
- 动画播放一次后自动停止

动画参数：
- 总时长：400ms
- 大幅度抖动：8px（前期）
- 小幅度抖动：6px（后期）
- 缓动函数：cubic-bezier(0.22, 1, 0.36, 1)

抖动序列：
- 左大 → 右大 → 左大 → 右小 → 左小 → 右小 → 左小 → 右小 → 中心

使用方式：
- 验证失败时设置 data-error="true"
- 动画结束后设回 data-error="false"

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
