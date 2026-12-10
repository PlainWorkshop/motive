---
name: 深色下载卡片
slug: download-card
category: feedback
category_label: 反馈
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables: []
tags: [反馈, 下载, 光效]
version: 1.0.0
---

## 目标

一个深色主题的「下载卡片」组件：顶部文件信息 + 一根 3px 极细进度条，进度前端是蓝色发光圆点；光点非匀速前进（中段轻微停顿再加速），并带柔和 glow；卡片底部有一条跟随光点位置的微光反射；完成后光点炸开，显示文件图标 + 打勾描边动画，百分比数字原地变为「打开」按钮淡入。总时长约 4–5 秒，ease-out 为主。

## 完整提示词

做一个深色主题的下载卡片组件，要求如下：

1. 整体容器：深灰色圆角卡片（border-radius: 16px），带极细的 0.5px 边框
2. 文件信息：顶部显示文件名、文件大小、剩余时间，用浅灰小字
3. 进度条形式：一根极细的线性进度条（高度约 3px），底色为暗灰
4. 关键动效——光点粒子：
   - 在进度条前端有一个蓝色发光圆点（glowing blue dot）
   - 光点沿进度条从左向右移动，带有柔和的 glow shadow（box-shadow: 0 0 8px rgba(59,130,246,0.6)）
   - 卡片底部有一条跟随光点位置的微光反射（subtle light reflection tracking the dot position）
   - 进度非匀速：中间段有轻微停顿再加速的节奏感（用 cubic-bezier 缓动模拟）
5. 完成状态动效：
   - 光点到达终点后"炸开"（explode/burst animation）——用 scale + opacity 快速扩散消失
   - 炸开后显示文件图标 + 打勾动画（checkmark SVG path drawing）
   - 百分比数字位置原地变为「打开」按钮，带淡入效果

技术栈：HTML + Tailwind CSS + CSS keyframes animation（不需要 JS 框架）
动画时长总约 4-6 秒，ease-out 为主
深色背景 #0f0f0f，主色调 #3b82f6（蓝色系）

## 技术约束

- 纯 CSS keyframes 驱动全部动效，唯一 JS 仅用于「重新播放」重启动画
- 蓝光点用 radial-gradient + box-shadow（0 0 8px rgba(59,130,246,.6)）实现柔和 glow
- 进度非匀速：`@keyframes` 内分段设置 `animation-timing-function`（先 ease-out、中段线性停顿、末段加速）
- 支持 `prefers-reduced-motion`

## 实现说明（本库预览）

组件库强约束「零第三方依赖、离线可跑」，所以预览版用**等价的原生 CSS** 实现（Tailwind 工具类的效果一一对应），视觉与行为一致；若目标项目用 Tailwind，可按上面的完整提示词生成 Tailwind 版本。

## 验收

- 卡片圆角 16px、0.5px 细边框、背景 #0f0f0f 系
- 进度条 3px，暗灰底 + 蓝色渐变填充，光点带柔和 glow 并跟随前端
- 中段有轻微停顿再加速的节奏；总时长约 4–5 秒
- 完成后：光点 scale+opacity 炸开 → 文件图标 + 打勾描边 → 「打开」按钮淡入
- 系统「减少动态效果」开启时呈现完成态静态