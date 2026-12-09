// 组件数据
const components = [
  {
    id: 'notification-badge',
    name: '通知徽章',
    description: '对角线滑入 + 弹性弹出效果',
    category: 'feedback',
    css: `/* Transitions.dev — Notification badge */

:root {
  --badge-slide-dur: 260ms;
  --badge-pop-dur: 500ms;
  --badge-pop-close-dur: 180ms;
  --badge-fade-dur: 400ms;
  --badge-fade-close-dur: 180ms;
  --badge-blur: 2px;
  --badge-offset-x: -8.2px;
  --badge-offset-y: 12.4px;
  --badge-slide-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --badge-pop-ease: cubic-bezier(0.34, 1.36, 0.64, 1);
  --badge-close-ease: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes t-badge-slide-in {
  from { transform: translate(var(--badge-offset-x), var(--badge-offset-y)); }
  to   { transform: translate(0, 0); }
}

.t-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  pointer-events: none;
  will-change: transform;
}
.t-badge[data-open="true"] {
  animation: t-badge-slide-in var(--badge-slide-dur) var(--badge-slide-ease);
}

.t-badge-dot {
  display: block;
  transform-origin: center;
  transform: scale(1);
  opacity: 1;
  filter: blur(0);
  transition:
    transform var(--badge-pop-dur)  var(--badge-pop-ease),
    opacity   var(--badge-fade-dur) var(--badge-pop-ease),
    filter    var(--badge-pop-dur)  var(--badge-pop-ease);
  will-change: transform, opacity, filter;
}
.t-badge[data-open="false"] .t-badge-dot {
  transform: scale(0);
  opacity: 0;
  filter: blur(var(--badge-blur));
  transition:
    transform var(--badge-pop-close-dur)  var(--badge-close-ease),
    opacity   var(--badge-fade-close-dur) var(--badge-close-ease),
    filter    var(--badge-pop-close-dur)  var(--badge-close-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-badge, .t-badge-dot { animation: none !important; transition: none !important; }
}`,
    html: `<button style="position: relative">
  <!-- 你的图标 -->
  <span class="t-badge" data-open="false">
    <span class="t-badge-dot">1</span>
  </span>
</button>`,
    prompt: `请帮我实现一个通知徽章组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'success-check',
    name: '成功勾选',
    description: '淡入 + 旋转 + 模糊 + Y轴弹跳 + SVG路径绘制',
    category: 'feedback',
    css: `/* Transitions.dev — Success check */

:root {
  --check-opacity-dur: 500ms;
  --check-rotate-dur: 500ms;
  --check-rotate-from: 80deg;
  --check-bob-dur: 500ms;
  --check-y-amount: 40px;
  --check-blur-dur: 500ms;
  --check-blur-from: 10px;
  --check-path-dur: 500ms;
  --check-path-delay: 80ms;
  --check-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-opacity: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-rotate: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-bob: cubic-bezier(0.34, 1.35, 0.64, 1);
  --check-ease-path: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-success-check {
  display: inline-block;
  transform-origin: center;
  opacity: 0;
  will-change: transform, opacity, filter;
}
.t-success-check svg { display: block; overflow: visible; }
.t-success-check svg path {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
}

.t-success-check[data-state="in"] {
  animation:
    t-check-fade   var(--check-opacity-dur) var(--check-ease-opacity) forwards,
    t-check-rotate var(--check-rotate-dur)  var(--check-ease-rotate)  forwards,
    t-check-blur   var(--check-blur-dur)    var(--check-ease-out)     forwards,
    t-check-bob    var(--check-bob-dur)     var(--check-ease-bob)     forwards;
}
.t-success-check[data-state="in"] svg path {
  animation: t-check-draw var(--check-path-dur) var(--check-ease-path) var(--check-path-delay, 0ms) forwards;
}

@keyframes t-check-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes t-check-rotate {
  from { transform: rotate(var(--check-rotate-from)); }
  to   { transform: rotate(0deg); }
}
@keyframes t-check-blur {
  from { filter: blur(var(--check-blur-from)); }
  to   { filter: blur(0); }
}
@keyframes t-check-bob {
  from { translate: 0 var(--check-y-amount); }
  to   { translate: 0 0; }
}
@keyframes t-check-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .t-success-check { animation: none !important; opacity: 1; }
  .t-success-check svg path { animation: none !important; stroke-dashoffset: 0 !important; }
}`,
    html: `<span class="t-success-check" data-state="out" aria-hidden="true">
  <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
    <path d="M10 24l8 8 20-20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  </svg>
</span>`,
    prompt: `请帮我实现一个成功勾选动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'card-resize',
    name: '卡片尺寸调整',
    description: '平滑的宽高过渡动画',
    category: 'layout',
    css: `/* Transitions.dev — Card resize */

:root {
  --resize-dur: 300ms;
  --resize-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-resize {
  transition:
    width  var(--resize-dur) var(--resize-ease),
    height var(--resize-dur) var(--resize-ease);
  will-change: width, height;
}

@media (prefers-reduced-motion: reduce) {
  .t-resize { transition: none !important; }
}`,
    html: `<div class="t-resize" style="width: 260px; height: 180px;">
  <!-- 卡片内容 -->
</div>`,
    prompt: `请帮我实现一个卡片尺寸平滑调整组件，具体要求：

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

请提供完整的 CSS。`
  },
  {
    id: 'modal-open-close',
    name: '模态框开关',
    description: '缩放 + 淡入淡出',
    category: 'overlay',
    css: `/* Transitions.dev — Modal open/close */

:root {
  --modal-open-dur: 250ms;
  --modal-close-dur: 150ms;
  --modal-scale: 0.96;
  --modal-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--modal-close-dur) var(--modal-ease);
}

.t-modal-overlay[data-state="open"] {
  opacity: 1;
  transition-duration: var(--modal-open-dur);
}

.t-modal {
  transform: scale(var(--modal-scale));
  opacity: 0;
  transition:
    transform var(--modal-close-dur) var(--modal-ease),
    opacity   var(--modal-close-dur) var(--modal-ease);
}

.t-modal-overlay[data-state="open"] .t-modal {
  transform: scale(1);
  opacity: 1;
  transition-duration: var(--modal-open-dur);
}

@media (prefers-reduced-motion: reduce) {
  .t-modal-overlay, .t-modal { transition: none !important; }
  .t-modal { transform: none !important; }
}`,
    html: `<div class="t-modal-overlay" data-state="closed">
  <div class="t-modal">
    <!-- 模态框内容 -->
  </div>
</div>`,
    prompt: `请帮我实现一个模态框开关动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'menu-dropdown',
    name: '下拉菜单',
    description: '原点感知的缩放动画',
    category: 'overlay',
    css: `/* Transitions.dev — Menu dropdown */

:root {
  --dropdown-open-dur: 250ms;
  --dropdown-close-dur: 150ms;
  --dropdown-open-scale: 0.97;
  --dropdown-close-scale: 0.99;
  --dropdown-origin: top center;
  --dropdown-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-dropdown {
  transform-origin: var(--dropdown-origin);
  transform: scale(var(--dropdown-close-scale));
  opacity: 0;
  transition:
    transform var(--dropdown-close-dur) var(--dropdown-ease),
    opacity   var(--dropdown-close-dur) var(--dropdown-ease);
  pointer-events: none;
}

.t-dropdown[data-state="open"] {
  transform: scale(1);
  opacity: 1;
  pointer-events: auto;
  transition-duration: var(--dropdown-open-dur);
}

@media (prefers-reduced-motion: reduce) {
  .t-dropdown { transition: none !important; transform: none !important; }
}`,
    html: `<div class="t-dropdown" data-state="closed" style="--dropdown-origin: top center">
  <!-- 菜单内容 -->
</div>`,
    prompt: `请帮我实现一个下拉菜单动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'error-shake',
    name: '错误抖动',
    description: '输入验证失败的抖动反馈',
    category: 'feedback',
    css: `/* Transitions.dev — Error shake */

:root {
  --shake-dur: 400ms;
  --shake-distance-small: 6px;
  --shake-distance-large: 8px;
  --shake-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes t-error-shake {
  0%, 100% { transform: translateX(0); }
  10%      { transform: translateX(calc(-1 * var(--shake-distance-large))); }
  20%      { transform: translateX(var(--shake-distance-large)); }
  30%      { transform: translateX(calc(-1 * var(--shake-distance-large))); }
  40%      { transform: translateX(var(--shake-distance-small)); }
  50%      { transform: translateX(calc(-1 * var(--shake-distance-small))); }
  60%      { transform: translateX(var(--shake-distance-small)); }
  70%      { transform: translateX(calc(-1 * var(--shake-distance-small))); }
  80%      { transform: translateX(var(--shake-distance-small)); }
  90%      { transform: translateX(0); }
}

.t-error-shake[data-error="true"] {
  animation: t-error-shake var(--shake-dur) var(--shake-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-error-shake { animation: none !important; }
}`,
    html: `<input class="t-error-shake" data-error="false" />`,
    prompt: `请帮我实现一个输入框错误抖动动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'panel-reveal',
    name: '面板展开',
    description: 'Y轴滑动 + 淡入淡出 + 模糊',
    category: 'layout',
    css: `/* Transitions.dev — Panel reveal */

:root {
  --panel-open-dur: 400ms;
  --panel-close-dur: 350ms;
  --panel-translate-y: calc(187px * 0.5);
  --panel-blur: 2px;
  --panel-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-panel-slide {
  transform: translateY(var(--panel-translate-y));
  opacity: 0;
  filter: blur(var(--panel-blur));
  pointer-events: none;
  transition:
    transform var(--panel-close-dur) var(--panel-ease),
    opacity   var(--panel-close-dur) var(--panel-ease),
    filter    var(--panel-close-dur) var(--panel-ease);
  will-change: transform, opacity, filter;
}
.t-panel-slide[data-open="true"] {
  transform: translateY(0);
  opacity: 1;
  filter: blur(0);
  pointer-events: auto;
  transition:
    transform var(--panel-open-dur) var(--panel-ease),
    opacity   var(--panel-open-dur) var(--panel-ease),
    filter    var(--panel-open-dur) var(--panel-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-panel-slide { transition: none !important; }
}`,
    html: `<div style="overflow: hidden">
  <div class="t-panel-slide" data-open="false">
    <!-- 面板内容 -->
  </div>
</div>`,
    prompt: `请帮我实现一个面板展开动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'icon-swap',
    name: '图标切换',
    description: '缩放 + 模糊 + 淡入淡出',
    category: 'feedback',
    css: `/* Transitions.dev — Icon swap */

:root {
  --icon-swap-dur: 250ms;
  --icon-swap-blur: 2px;
  --icon-swap-start-scale: 0.25;
  --icon-swap-ease: ease-in-out;
}

.t-icon-swap {
  position: relative;
  display: inline-grid;
}
.t-icon-swap .t-icon {
  grid-area: 1 / 1;
  transition:
    opacity   var(--icon-swap-dur) var(--icon-swap-ease),
    filter    var(--icon-swap-dur) var(--icon-swap-ease),
    transform var(--icon-swap-dur) var(--icon-swap-ease);
  will-change: opacity, filter, transform;
}
.t-icon-swap[data-state="a"] .t-icon[data-icon="a"],
.t-icon-swap[data-state="b"] .t-icon[data-icon="b"] {
  opacity: 1;
  filter: blur(0);
  transform: scale(1);
}
.t-icon-swap[data-state="a"] .t-icon[data-icon="b"],
.t-icon-swap[data-state="b"] .t-icon[data-icon="a"] {
  opacity: 0;
  filter: blur(var(--icon-swap-blur));
  transform: scale(var(--icon-swap-start-scale));
}

@media (prefers-reduced-motion: reduce) {
  .t-icon-swap .t-icon { transition: none !important; }
}`,
    html: `<div class="t-icon-swap" data-state="a">
  <span class="t-icon" data-icon="a">图标A</span>
  <span class="t-icon" data-icon="b">图标B</span>
</div>`,
    prompt: `请帮我实现一个图标切换动画组件，具体要求：

功能需求：
- 两个图标在同一位置切换
- 显示的图标淡入 + 清晰 + 放大到正常
- 隐藏的图标淡出 + 模糊 + 缩小

技术要求：
- 使用 CSS Grid 叠加两个图标
- 使用 CSS transition
- 支持 prefers-reduced-motion
- 使用 data-state 控制（a/b）

动画参数：
- 过渡时长：250ms
- 模糊量：2px
- 缩小比例：0.25
- 缓动函数：ease-in-out

结构：
- 外层容器：.t-icon-swap，设置 data-state="a" 或 "b"
- 两个图标：.t-icon，分别设置 data-icon="a" 和 "b"
- 使用 grid-area: 1/1 让两个图标重叠

请提供完整的 CSS 和 HTML 结构。`
  },
  {
    id: 'text-swap',
    name: '文本状态切换',
    description: 'Y轴滑动 + 模糊 + 淡入淡出',
    category: 'feedback',
    css: `/* Transitions.dev — Text states swap */

:root {
  --text-swap-dur: 150ms;
  --text-swap-translate-y: 4px;
  --text-swap-blur: 2px;
  --text-swap-ease: ease-in-out;
}

.t-text-swap {
  display: inline-block;
  transform: translateY(0);
  filter: blur(0);
  opacity: 1;
  transition:
    transform var(--text-swap-dur) var(--text-swap-ease),
    filter    var(--text-swap-dur) var(--text-swap-ease),
    opacity   var(--text-swap-dur) var(--text-swap-ease);
  will-change: transform, filter, opacity;
}
.t-text-swap.is-exit {
  transform: translateY(calc(var(--text-swap-translate-y) * -1));
  filter: blur(var(--text-swap-blur));
  opacity: 0;
}
.t-text-swap.is-enter-start {
  transform: translateY(var(--text-swap-translate-y));
  filter: blur(var(--text-swap-blur));
  opacity: 0;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .t-text-swap { transition: none !important; }
}`,
    html: `<span class="t-text-swap">Processing...</span>`,
    prompt: `请帮我实现一个文本状态切换动画组件，具体要求：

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

请提供完整的 CSS 和 HTML 结构，并说明 JavaScript 实现逻辑。`
  }
];
