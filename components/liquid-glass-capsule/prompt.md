---
name: 液态玻璃折射胶囊
slug: liquid-glass-capsule
category: material
target: vanilla-html
deps: []
a11y: 动效遵循 prefers-reduced-motion；可键盘聚焦；正文对比度 ≥ 4.5:1（大字 ≥ 3:1）
variables:
  - { key: text, label: 主文字 }
  - { key: caption, label: 小字 }
  - { key: refraction, label: 折射强度 }
  - { key: depth, label: 厚度 }
  - { key: light, label: 光强 }
  - { key: frost, label: 磨砂 }
tags: [材质, 玻璃, liquid glass, 折射, canvas]
version: 1.0.0
---

## 目标

一个苹果风的「液态玻璃」胶囊：大圆角胶囊形，白色 20% 透明填充，**核心是边缘折射**——背景文字/图形顺着胶囊弧线被“吃”进玻璃里并发生透镜扭曲；只有左上迎光侧有高光，背光侧自然暗沉；极低磨砂让文字可读；无彩虹色散。深色背景 #0a0a0a 上用一行大字/彩色图形作为折射素材。

## 参数（对应需求）

| 参数 | 值 | 在实现里映射为 |
|---|---|---|
| Refraction | 70 | 边缘位移强度 = 带宽 × 0.70 × 0.95 |
| Depth | 80 | 折射带宽 = 高 × (0.10 + 0.80×0.10) |
| Light intensity | 45 | 迎光侧高光透明度 = 0.45×0.9 |
| Frost | 6 | 采样前 `blur(≈0.6px) saturate(1.06)` |
| Dispersion | 0 | R/G/B 不做通道位移（无色散） |
| Splay | 0 | 无额外扩散 |

## 完整提示词

用原生 HTML/CSS + Canvas 实现（不要用框架、不引外部资源）：

1. **形状**：胶囊（stadium），`border-radius = 高度/2`，高度 220px、宽度 `min(760px,90%)`，圆角 110px（>100），弧线连续、看不到折点。
2. **场景**：整块 `#0a0a0a` 背景；用 Canvas 画一行巨大渐变字 `AQUA` + 四个彩色光斑 + 一排彩色竖条，作为折射素材。
3. **折射（关键）**：把胶囊背后区域的背景画进离屏 canvas（只用 `ctx.filter` 做极低磨砂），然后**逐像素**计算到胶囊边缘的距离 `de`：
   - `de >= band` → 原样拷贝（中间必须平整，避免“果冻”感）。
   - `de < band` → 权重 `w = t³`（t=1−de/band），采样点沿“指向胶囊中轴/中心”的方向内移 `w × band × 0.7 × 0.95`。
   - 只做位置位移，**不做 R/B 通道偏移**（Dispersion=0）。
   - 把结果 `putImageData` 回胶囊 canvas，靠父级 `border-radius:999px + overflow:hidden` 裁形。
4. **填充**：整个胶囊叠 20% 白：`out = src*0.8 + 255*0.2`（等价 `rgba(255,255,255,.2)`，不叠灰底）。
5. **受光**：只画**方向性**高光，光源左上：
   - 沿胶囊边缘描一道 `linear-gradient`（左上白 α≈0.4，到 0.55 处衰减到 0，右下完全透明），`globalCompositeOperation:'screen'`；
   - 左上再加一层径向柔光；右下用 `source-atop` 叠一层淡黑，让背光侧自然暗沉。
   - **不要画均匀白色描边**。
6. **文字**：胶囊中央放一行白字（`text-shadow` 保证可读），说明磨砂就是为它服务的。
7. **性能**：只在进入视口时渲染一次，`resize` 时重绘；参数变化防抖 120ms 重绘。

技术栈原要求为 HTML + Tailwind + SVG filter 或 Canvas；本库零依赖，故用原生 CSS + **Canvas** 实现（Tailwind 版提示词见上，落地为原生）。

## 技术约束

- **不要用 `backdrop-filter` 做主要模糊**：液态玻璃核心是折射。Canvas 采样里只允许极低 `ctx.filter` 磨砂（Frost≈6）。
- **不要用 `backdrop-filter:url(#f)+feDisplacementMap` 做折射**：实测 Chromium 常不渲染或整块变黑，跨浏览器不可靠；按像素位移最稳。
- 中间区域必须平整，只有边缘 band 内位移，否则像水波不是玻璃。
- 无色散、无光散；不要彩虹边。
- 降级：无 Canvas 2D 时退回 `background:rgba(255,255,255,.2)` 的半透明胶囊。
- 尊重 `prefers-reduced-motion`（本组件默认静态，无动画）。

## 验收

1. 胶囊边缘能明显看到背景字/竖条被弯折、向玻璃内挤压；中间平整。
2. 只有左上迎光侧亮，右下背光侧暗；没有一圈均匀白边。
3. 填充是纯白 20%，不发灰。
4. 把 `Refraction` 调 0 与 70 时，边缘像素明显不同（证明折射真的在画）。
5. 深色底上胶囊文字清晰；手机宽度不溢出。
