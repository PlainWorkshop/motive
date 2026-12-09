// 主 JavaScript 逻辑

let currentComponentId = null;

// 主题切换
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  updateThemeIcon(newTheme);
}

// 更新主题图标
function updateThemeIcon(theme) {
  const icon = document.getElementById('theme-icon');
  icon.textContent = theme === 'dark' ? '☀' : '☾';
}

// 初始化主题
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
}

// 渲染侧边栏列表
function renderSidebar() {
  const sidebar = document.getElementById('sidebarList');

  components.forEach((component, index) => {
    const li = document.createElement('li');
    li.className = 'sidebar-item';

    const link = document.createElement('a');
    link.className = 'sidebar-link';
    link.textContent = component.name;
    link.onclick = () => showComponent(component.id);

    if (index === 0) {
      link.classList.add('active');
    }

    li.appendChild(link);
    sidebar.appendChild(li);
  });
}

// 获取组件预览 HTML
function getComponentPreview(componentId) {
  const previews = {
    'notification-badge': `
      <button style="position: relative; padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px;" onclick="toggleBadge(this)">
        点击切换
        <span class="t-badge" data-open="false">
          <span class="t-badge-dot" style="background: #ef4444; color: white; border-radius: 10px; padding: 2px 6px; font-size: 11px; font-weight: 600;">3</span>
        </span>
      </button>
    `,
    'success-check': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px;" onclick="toggleCheck(this)">
        点击触发
      </button>
      <span class="t-success-check" data-state="out" aria-hidden="true" style="margin-left: 20px; color: #10b981;">
        <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
          <path d="M10 24l8 8 20-20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </span>
    `,
    'card-resize': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px; margin-bottom: 20px;" onclick="toggleResize(this)">
        点击切换大小
      </button>
      <div class="t-resize" style="width: 260px; height: 180px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-muted);">
        卡片内容
      </div>
    `,
    'modal-open-close': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px;" onclick="toggleModal()">
        打开模态框
      </button>
      <div class="t-modal-overlay" data-state="closed" style="position: fixed; inset: 0; z-index: 9999;" onclick="if(event.target === this) toggleModal()">
        <div class="t-modal" style="background: var(--card-bg); padding: 40px; border-radius: 16px; max-width: 400px; box-shadow: var(--card-shadow); border: 1px solid var(--card-border);">
          <h3 style="margin-bottom: 12px;">模态框标题</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">这是一个模态框示例</p>
          <button style="padding: 8px 16px; border: 1px solid var(--card-border); border-radius: 6px; background: var(--card-bg); cursor: pointer;" onclick="toggleModal()">关闭</button>
        </div>
      </div>
    `,
    'menu-dropdown': `
      <div style="position: relative;">
        <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px;" onclick="toggleDropdown()">
          下拉菜单 ▾
        </button>
        <div class="t-dropdown" data-state="closed" style="position: absolute; top: 100%; margin-top: 8px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 8px; min-width: 200px; box-shadow: var(--card-shadow); --dropdown-origin: top center;">
          <div style="padding: 8px 0;">
            <a href="#" style="display: block; padding: 10px 16px; color: var(--text); text-decoration: none; font-size: 14px;" onclick="event.preventDefault()">选项 1</a>
            <a href="#" style="display: block; padding: 10px 16px; color: var(--text); text-decoration: none; font-size: 14px;" onclick="event.preventDefault()">选项 2</a>
            <a href="#" style="display: block; padding: 10px 16px; color: var(--text); text-decoration: none; font-size: 14px;" onclick="event.preventDefault()">选项 3</a>
          </div>
        </div>
      </div>
    `,
    'error-shake': `
      <input class="t-error-shake" data-error="false" type="text" placeholder="输入文本后点击按钮" style="padding: 10px 14px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); color: var(--text); font-size: 14px; width: 250px; margin-right: 12px;">
      <button style="padding: 10px 20px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px;" onclick="triggerShake()">
        触发抖动
      </button>
    `,
    'panel-reveal': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px; margin-bottom: 20px;" onclick="togglePanel()">
        点击切换面板
      </button>
      <div style="overflow: hidden; height: 200px; border: 1px solid var(--card-border); border-radius: 12px;">
        <div class="t-panel-slide" data-open="false" style="background: var(--card-bg); padding: 24px; height: 100%; --panel-translate-y: 100px;">
          <h4 style="margin-bottom: 8px;">面板内容</h4>
          <p style="color: var(--text-muted);">这是一个从下方滑入的面板</p>
        </div>
      </div>
    `,
    'icon-swap': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px; display: inline-flex; align-items: center; gap: 8px;" onclick="toggleIcon(this)">
        <div class="t-icon-swap" data-state="a" style="width: 24px; height: 24px;">
          <span class="t-icon" data-icon="a" style="font-size: 20px;">☀</span>
          <span class="t-icon" data-icon="b" style="font-size: 20px;">☾</span>
        </div>
        点击切换图标
      </button>
    `,
    'text-swap': `
      <button style="padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); cursor: pointer; font-size: 14px; display: inline-flex; align-items: center; gap: 12px;" onclick="toggleText()">
        <span class="t-text-swap" id="text-swap-demo">等待中...</span>
      </button>
    `
  };

  return previews[componentId] || '<div style="color: var(--text-muted); font-size: 14px;">暂无预览</div>';
}

// 渲染组件详情页面
function renderComponentDetails() {
  const contentArea = document.getElementById('contentArea');

  components.forEach(component => {
    const detail = document.createElement('div');
    detail.className = 'component-detail';
    detail.id = `detail-${component.id}`;

    detail.innerHTML = `
      <div class="detail-header">
        <h1 class="detail-title">${component.name}</h1>
        <p class="detail-description">${component.description}</p>
      </div>

      <div class="detail-actions">
        <button class="btn btn-primary" onclick="copyCode('css-${component.id}', this)">
          复制 CSS
        </button>
        <button class="btn btn-secondary" onclick="copyCode('html-${component.id}', this)">
          复制 HTML
        </button>
        <button class="btn btn-secondary" onclick="copyCode('prompt-${component.id}', this)">
          复制 AI Prompt
        </button>
      </div>

      <div class="detail-preview" id="preview-${component.id}">
        ${getComponentPreview(component.id)}
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">CSS 代码</h2>
        <div class="code-block">
          <code id="css-${component.id}">${escapeHtml(component.css)}</code>
        </div>
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">HTML 结构</h2>
        <div class="code-block">
          <code id="html-${component.id}">${escapeHtml(component.html)}</code>
        </div>
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">AI Agent Prompt</h2>
        <p style="margin-bottom: 16px; color: var(--text-muted); font-size: 14px;">
          将此 prompt 复制给你的 AI Agent（Claude、Cursor 等），即可生成此组件。
        </p>
        <div class="code-block">
          <code id="prompt-${component.id}">${escapeHtml(component.prompt)}</code>
        </div>
      </div>
    `;

    contentArea.appendChild(detail);
  });

  // 注入所有组件的 CSS
  injectComponentStyles();
}

// 注入组件样式
function injectComponentStyles() {
  const style = document.createElement('style');
  style.textContent = components.map(c => c.css).join('\n\n');
  document.head.appendChild(style);
}

// 显示指定组件
function showComponent(componentId) {
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.remove('active');
  });

  event.target.classList.add('active');

  document.querySelectorAll('.component-detail').forEach(detail => {
    detail.classList.remove('active');
  });

  const targetDetail = document.getElementById(`detail-${componentId}`);
  if (targetDetail) {
    targetDetail.classList.add('active');
    currentComponentId = componentId;
    document.querySelector('.content-area').scrollTop = 0;
  }
}

// 复制代码
function copyCode(elementId, button) {
  const element = document.getElementById(elementId);
  const text = element.textContent;

  navigator.clipboard.writeText(text).then(() => {
    const originalText = button.textContent;
    button.textContent = '已复制';
    button.classList.add('copied');

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    console.error('复制失败:', err);
    alert('复制失败，请手动复制');
  });
}

// HTML 转义
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================================
// 组件交互函数
// ============================================================

function toggleBadge(btn) {
  const badge = btn.querySelector('.t-badge');
  const isOpen = badge.getAttribute('data-open') === 'true';
  badge.setAttribute('data-open', !isOpen);
}

function toggleCheck(btn) {
  const check = btn.nextElementSibling;
  const state = check.getAttribute('data-state');
  check.setAttribute('data-state', state === 'in' ? 'out' : 'in');
}

function toggleResize(btn) {
  const card = btn.nextElementSibling;
  const isSmall = card.style.width === '160px';
  card.style.width = isSmall ? '260px' : '160px';
  card.style.height = isSmall ? '180px' : '100px';
}

function toggleModal() {
  const modal = document.querySelector('.t-modal-overlay');
  const state = modal.getAttribute('data-state');
  modal.setAttribute('data-state', state === 'open' ? 'closed' : 'open');
}

function toggleDropdown() {
  const dropdown = document.querySelector('.t-dropdown');
  const state = dropdown.getAttribute('data-state');
  dropdown.setAttribute('data-state', state === 'open' ? 'closed' : 'open');
}

function triggerShake() {
  const input = document.querySelector('.t-error-shake');
  input.setAttribute('data-error', 'true');
  setTimeout(() => input.setAttribute('data-error', 'false'), 400);
}

function togglePanel() {
  const panel = document.querySelector('.t-panel-slide');
  const isOpen = panel.getAttribute('data-open') === 'true';
  panel.setAttribute('data-open', !isOpen);
}

function toggleIcon(btn) {
  const iconSwap = btn.querySelector('.t-icon-swap');
  const state = iconSwap.getAttribute('data-state');
  iconSwap.setAttribute('data-state', state === 'a' ? 'b' : 'a');
}

const textStates = ['等待中...', '处理中...', '完成！', '准备就绪'];
let textIndex = 0;
function toggleText() {
  const el = document.getElementById('text-swap-demo');
  if (!el) return;

  el.classList.add('is-exit');

  setTimeout(() => {
    textIndex = (textIndex + 1) % textStates.length;
    el.textContent = textStates[textIndex];

    el.classList.remove('is-exit');
    el.classList.add('is-enter-start');
    void el.offsetWidth;
    el.classList.remove('is-enter-start');
  }, 150);
}

// ============================================================
// 初始化
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderSidebar();
  renderComponentDetails();

  // 默认显示第一个组件
  if (components.length > 0) {
    const firstDetail = document.getElementById(`detail-${components[0].id}`);
    if (firstDetail) {
      firstDetail.classList.add('active');
      currentComponentId = components[0].id;
    }
  }
});
