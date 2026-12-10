---
name: 面板展开
slug: panel-reveal
category: layout
category_label: 布局
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [布局, 面板展开]
version: 1.0.0
---

## 目标

一个「面板展开」组件的可交互动效：Y轴滑动 + 淡入淡出 + 模糊。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个面板展开动画组件，具体要求：

功能需求：
- 面板从下方滑入视图
- 同时淡入和去模糊
- 打开和关闭使用不同时长

技术要求：
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 使用 data-open 属性控制（true/false）
- 关闭时禁用鼠标事件

动画参数：
- 打开时长：400ms
- 关闭时长：350ms
- Y轴位移：面板高度的 50%（可通过 CSS 变量自定义）
- 模糊量：2px
- 缓动函数：cubic-bezier(0.22, 1, 0.36, 1)

结构要求：
- 外层容器设置 overflow: hidden 以裁剪滑出部分
- 面板元素添加 .t-panel-slide 类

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
