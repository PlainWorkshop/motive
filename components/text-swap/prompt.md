---
name: 文本状态切换
slug: text-swap
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 文本状态切换]
version: 1.0.0
---

## 目标

一个「文本状态切换」组件的可交互动效：Y轴滑动 + 模糊 + 淡入淡出。纯前端、零依赖，复制即可用。

## 完整提示词

请帮我实现一个文本状态切换动画组件，具体要求：

功能需求：
- 旧文本向上滑出 + 模糊 + 淡出
- 新文本从下方滑入 + 清晰 + 淡入
- 三阶段动画：退出 → 更换文本 → 进入

技术要求：
- 使用 CSS transition 和 class 控制
- 支持 prefers-reduced-motion
- JavaScript 控制三阶段时序

动画参数：
- 每阶段时长：150ms
- Y轴位移：4px
- 模糊量：2px
- 缓动函数：ease-in-out

实现步骤（JavaScript）：
1. 添加 .is-exit 类 → 旧文本滑出
2. 等待 150ms 后更换 textContent
3. 添加 .is-enter-start 类（无过渡，立即跳到下方）
4. 强制重排（reflow）
5. 移除 .is-enter-start → 新文本滑入

请提供完整的 CSS 和 HTML 结构，并说明 JavaScript 实现逻辑。

## 技术约束

- 纯 CSS 动效 + 最少原生 JS，零第三方依赖
- 时长 / 缓动 / 颜色走 CSS 变量，便于主题化
- 支持 `prefers-reduced-motion`

## 验收

- 复制 CSS + HTML 到空白页即可运行
- 动效时长与缓动符合上方参数
- 浅色 / 深色下文字与背景可读
- 系统「减少动态效果」开启时不播放动画
