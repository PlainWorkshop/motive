---
name: 下拉菜单
slug: menu-dropdown
category: overlay
category_label: 浮层
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [浮层, 下拉菜单]
version: 1.0.0
---

## 目标

一个「下拉菜单」组件的可交互动效：原点感知的缩放动画。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个下拉菜单动画组件，具体要求：

功能需求：
- 菜单从触发器位置缩放展开
- 支持自定义 transform-origin（原点感知）
- 打开和关闭使用不同缩放比例

技术要求：
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 使用 data-state 控制（open/closed）
- 关闭时禁用鼠标事件（pointer-events: none）

动画参数：
- 打开时长：250ms，缩放起始 0.97
- 关闭时长：150ms，缩放起始 0.99
- 缓动函数：cubic-bezier(0.22, 1, 0.36, 1)
- transform-origin 可通过 CSS 变量自定义

使用方式：
- 根据触发器位置设置 --dropdown-origin
- 例如：top center（按钮在菜单上方）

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
