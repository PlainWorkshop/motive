// 卡片网格 JavaScript

// 主题管理
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  const icon = document.getElementById('theme-icon');
  icon.textContent = newTheme === 'dark' ? '☀' : '☾';
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-icon');
  icon.textContent = theme === 'dark' ? '☀' : '☾';
}

// 组件预览内容
const componentPreviews = {
  'notification-badge': {
    html: `<button style="position: relative; padding: 12px 24px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); font-size: 14px;">
      通知
      <span class="t-badge" data-open="false">
        <span class="t-badge-dot" style="background: #ef4444; color: white; border-radius: 10px; padding: 2px 6px; font-size: 11px; font-weight: 600;">3</span>
      </span>
    </button>`,
    animate: (el) => {
      const badge = el.querySelector('.t-badge');
      const isOpen = badge.getAttribute('data-open') === 'true';
      badge.setAttribute('data-open', !isOpen);
    }
  },
  'success-check': {
    html: `<span class="t-success-check" data-state="out" style="color: #10b981;">
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
        <path d="M10 24l8 8 20-20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </span>`,
    animate: (el) => {
      const check = el.querySelector('.t-success-check');
      const state = check.getAttribute('data-state');
      check.setAttribute('data-state', state === 'in' ? 'out' : 'in');
    }
  },
  'card-resize': {
    html: `<div class="t-resize" style="width: 160px; height: 100px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 13px;">
      卡片内容
    </div>`,
    animate: (el) => {
      const card = el.querySelector('.t-resize');
      const isSmall = card.style.width === '160px';
      card.style.width = isSmall ? '220px' : '160px';
      card.style.height = isSmall ? '140px' : '100px';
    }
  },
  'modal-open-close': {
    html: `<div style="width: 200px; height: 120px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 13px;" class="t-modal-preview" data-state="closed">
      模态框预览
    </div>`,
    animate: (el) => {
      const modal = el.querySelector('.t-modal-preview');
      const state = modal.getAttribute('data-state');
      modal.setAttribute('data-state', state === 'open' ? 'closed' : 'open');
    }
  },
  'menu-dropdown': {
    html: `<div class="t-dropdown-preview" data-state="closed" style="width: 150px; padding: 12px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 8px; font-size: 13px; text-align: center;">
      下拉菜单
    </div>`,
    animate: (el) => {
      const dropdown = el.querySelector('.t-dropdown-preview');
      const state = dropdown.getAttribute('data-state');
      dropdown.setAttribute('data-state', state === 'open' ? 'closed' : 'open');
    }
  },
  'error-shake': {
    html: `<input class="t-error-shake" data-error="false" type="text" value="示例文本" style="padding: 10px 14px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-bg); color: var(--text); font-size: 14px; width: 180px; text-align: center;">`,
    animate: (el) => {
      const input = el.querySelector('.t-error-shake');
      input.setAttribute('data-error', 'true');
      setTimeout(() => input.setAttribute('data-error', 'false'), 400);
    }
  },
  'panel-reveal': {
    html: `<div style="overflow: hidden; height: 120px; border: 1px solid var(--card-border); border-radius: 12px; width: 180px;">
      <div class="t-panel-slide" data-open="false" style="background: var(--card-bg); padding: 16px; height: 100%; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 13px; --panel-translate-y: 60px;">
        面板内容
      </div>
    </div>`,
    animate: (el) => {
      const panel = el.querySelector('.t-panel-slide');
      const isOpen = panel.getAttribute('data-open') === 'true';
      panel.setAttribute('data-open', !isOpen);
    }
  },
  'icon-swap': {
    html: `<div class="t-icon-swap" data-state="a" style="width: 48px; height: 48px; display: flex; align-items: center; justify-content: center;">
      <span class="t-icon" data-icon="a" style="font-size: 32px;">☀</span>
      <span class="t-icon" data-icon="b" style="font-size: 32px;">☾</span>
    </div>`,
    animate: (el) => {
      const iconSwap = el.querySelector('.t-icon-swap');
      const state = iconSwap.getAttribute('data-state');
      iconSwap.setAttribute('data-state', state === 'a' ? 'b' : 'a');
    }
  },
  'text-swap': {
    html: `<span class="t-text-swap" style="font-size: 16px; font-weight: 500;">等待中...</span>`,
    animate: (el) => {
      const textEl = el.querySelector('.t-text-swap');
      const states = ['等待中...', '处理中...', '完成！', '准备就绪'];
      const currentIndex = states.indexOf(textEl.textContent);
      const nextIndex = (currentIndex + 1) % states.length;

      textEl.classList.add('is-exit');
      setTimeout(() => {
        textEl.textContent = states[nextIndex];
        textEl.classList.remove('is-exit');
        textEl.classList.add('is-enter-start');
        void textEl.offsetWidth;
        textEl.classList.remove('is-enter-start');
      }, 150);
    }
  }
};

// 渲染卡片网格
function renderCards() {
  const grid = document.getElementById('cardsGrid');

  components.forEach((component, index) => {
    const preview = componentPreviews[component.id] || { html: '<div style="color: var(--text-muted);">预览</div>', animate: () => {} };

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-stage">
        <div class="stage-inner" id="stage-${component.id}">
          ${preview.html}
        </div>
        <button type="button" class="btn-animate" onclick="animateComponent('${component.id}')">Animate</button>
      </div>
      <div class="card-meta">
        <div class="card-title">${component.name}</div>
        <div class="card-subtitle">${component.description}</div>
      </div>
      <button type="button" class="card-copy" onclick="copyComponentCSS('${component.id}', this)">
        <svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </button>
    `;

    grid.appendChild(card);
  });
}

// 动画触发
function animateComponent(componentId) {
  const stage = document.getElementById(`stage-${componentId}`);
  const preview = componentPreviews[componentId];
  if (preview && preview.animate) {
    preview.animate(stage);
  }
}

// 复制 CSS
function copyComponentCSS(componentId, button) {
  const component = components.find(c => c.id === componentId);
  if (!component) return;

  navigator.clipboard.writeText(component.css).then(() => {
    button.classList.add('copied');
    setTimeout(() => button.classList.remove('copied'), 2000);
  }).catch(err => {
    console.error('复制失败:', err);
    alert('复制失败');
  });
}

// 注入组件样式
function injectStyles() {
  const styleEl = document.getElementById('component-styles');
  const allCSS = components.map(c => c.css).join('\n\n');
  styleEl.textContent = allCSS;
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  injectStyles();
  renderCards();
});
