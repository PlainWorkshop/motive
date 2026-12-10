---
name: 成功勾选
slug: success-check
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 成功勾选]
version: 1.0.0
---

## 目标

一个「成功勾选」组件的可交互动效：淡入 + 旋转 + 模糊 + Y轴弹跳 + SVG路径绘制。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个成功勾选动画组件，具体要求：

功能需求：
- 显示勾选图标（SVG）
- 出现时多重动画同时进行：淡入、旋转、模糊、Y轴弹跳
- SVG 路径描边动画（stroke-dasharray）

技术要求：
- 使用 CSS 动画
- 支持 prefers-reduced-motion
- 使用 data-state 控制（out/in）
- 所有动画并行执行

动画参数：
- 所有动画时长：500ms
- 旋转起始角度：80deg
- Y轴位移：40px
- 模糊起始：10px
- SVG 路径延迟：80ms
- 弹跳缓动：cubic-bezier(0.34, 1.35, 0.64, 1)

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
