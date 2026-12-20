// 注意：源目录 legacy/ 已在合并完成后删除；本脚本仅作历史留存，现在运行会因找不到源文件而失败。
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const LEGACY_DATA = path.join(ROOT, 'legacy', 'components', 'data.js');
const COMP_DIR = path.join(ROOT, 'components');
const THUMB_DIR = path.join(ROOT, 'public', 'thumbnails');

const CATEGORIES = {
  feedback: { label: '反馈', order: 1 },
  layout: { label: '布局', order: 2 },
  overlay: { label: '浮层', order: 3 },
};

const BASE_CSS = `*{box-sizing:border-box}
html,body{margin:0;height:100%}
:root{--pg-bg:#f4f5f7;--pg-ink:#191b21;--pg-sub:#6b7280;--pg-line:rgba(16,24,40,.1);--pg-btn:#ffffff}
html[data-theme="dark"]{--pg-bg:#0e1014;--pg-ink:#e7e9ef;--pg-sub:#98a1b0;--pg-line:rgba(255,255,255,.12);--pg-btn:#1a1e26}
body{font-family:-apple-system,system-ui,"PingFang SC","Microsoft YaHei",sans-serif;background:var(--pg-bg);color:var(--pg-ink);display:flex;flex-direction:column;transition:background .22s,color .22s}
.stage{flex:1;display:flex;align-items:center;justify-content:center;padding:26px;min-height:0;overflow:hidden;background-image:radial-gradient(circle,color-mix(in srgb,var(--pg-ink) 8%,transparent) 1px,transparent 1px);background-size:18px 18px}
.bar{display:flex;gap:10px;align-items:center;justify-content:center;padding:10px 14px;border-top:1px solid var(--pg-line)}
.bar button{cursor:pointer;font:500 13px inherit;padding:7px 14px;border-radius:9px;border:1px solid var(--pg-line);background:var(--pg-btn);color:var(--pg-ink)}
.bar button:hover{filter:brightness(.97)}
.bar .hint{font-size:12px;color:var(--pg-sub)}`;

const DEMO_CSS = `.demo-icon-btn{position:relative;display:inline-grid;place-items:center;width:56px;height:56px;border-radius:16px;border:1px solid var(--pg-line);background:var(--pg-btn);color:var(--pg-ink);cursor:pointer}
.t-badge-dot{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#ef4444;color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;line-height:1}
.demo-card{display:flex;align-items:center;justify-content:center;border-radius:16px;background:linear-gradient(135deg,#eef2ff,#f8fafc);border:1px solid rgba(16,24,40,.08);color:#475569;font-size:13px;box-shadow:0 12px 30px -14px rgba(15,23,42,.3)}
html[data-theme="dark"] .demo-card{background:linear-gradient(135deg,#171c27,#10131a);border-color:rgba(255,255,255,.1);color:#9aa3b2}
.demo-modal{width:280px;padding:22px;border-radius:16px;background:var(--pg-btn);box-shadow:0 24px 60px -18px rgba(0,0,0,.45);text-align:center}
.demo-modal h4{margin:0 0 6px;font-size:15px;color:var(--pg-ink)}
.demo-modal p{margin:0;font-size:13px;color:var(--pg-sub);line-height:1.6}
.demo-anchor{position:relative;display:inline-block}
.t-dropdown{position:absolute;top:calc(100% + 8px);left:0}
.demo-menu{width:200px;padding:6px;border-radius:12px;background:var(--pg-btn);border:1px solid var(--pg-line);box-shadow:0 18px 44px -18px rgba(0,0,0,.35)}
.demo-menu a{display:block;padding:9px 12px;border-radius:8px;font-size:13px;color:var(--pg-ink);text-decoration:none}
.demo-menu a:hover{background:rgba(127,127,127,.12)}
.demo-trigger{padding:9px 14px;border-radius:9px;border:1px solid var(--pg-line);background:var(--pg-btn);color:var(--pg-ink);font-size:13px;cursor:pointer}
.t-modal-overlay[data-state="closed"]{pointer-events:none}
.demo-input{width:250px;padding:11px 14px;border-radius:10px;border:1px solid var(--pg-line);background:var(--pg-btn);color:var(--pg-ink);font-size:14px;outline:none}
.demo-input:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.18)}
.demo-panel-wrap{width:300px;border-radius:16px;overflow:hidden;border:1px solid var(--pg-line);background:var(--pg-btn)}
.demo-panel{padding:20px;font-size:13px;line-height:1.7;color:var(--pg-sub)}
.t-icon-swap .t-icon{display:grid;place-items:center;width:46px;height:46px;color:var(--pg-ink)}
.demo-text{font-size:15px;color:var(--pg-ink);font-weight:500}`;

const demos = {
  'notification-badge': {
    action: '切换徽章', hint: '点击显示 / 隐藏未读徽章',
    markup: `<button class="demo-icon-btn" aria-label="通知">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
      <span class="t-badge" data-open="true"><span class="t-badge-dot">3</span></span>
    </button>`,
    js: `var b=document.querySelector('.t-badge'),op=true;act.onclick=function(){op=!op;b.dataset.open=op;};`,
  },
  'success-check': {
    action: '重新播放', hint: '淡入 + 旋转 + 模糊 + 弹跳 + 描边',
    markup: `<span class="t-success-check" data-state="out" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" width="80" height="80"><path d="M10 24l8 8 20-20" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/></svg>
    </span>`,
    js: `var el=document.querySelector('.t-success-check');function play(){el.dataset.state='out';void el.offsetWidth;el.dataset.state='in';}act.onclick=play;setTimeout(play,350);`,
  },
  'card-resize': {
    action: '调整尺寸', hint: '平滑的宽高过渡',
    markup: `<div class="t-resize demo-card" style="width:220px;height:140px">可伸缩卡片</div>`,
    js: `var el=document.querySelector('.t-resize'),big=false;act.onclick=function(){big=!big;el.style.width=big?'320px':'220px';el.style.height=big?'210px':'140px';};`,
  },
  'modal-open-close': {
    action: '打开 / 关闭', hint: '缩放 + 淡入淡出',
    markup: `<div class="t-modal-overlay" data-state="closed">
      <div class="t-modal demo-modal"><h4>确认操作</h4><p>这是缩放 + 淡入淡出的模态框。<br>点击下方按钮切换状态。</p></div>
    </div>`,
    js: `var o=document.querySelector('.t-modal-overlay');act.onclick=function(){o.dataset.state=o.dataset.state==='open'?'closed':'open';};`,
  },
  'menu-dropdown': {
    action: '切换菜单', hint: '原点感知的缩放展开',
    markup: `<div class="demo-anchor">
      <button class="demo-trigger" type="button">打开菜单</button>
      <div class="t-dropdown" data-state="closed" style="--dropdown-origin: top center">
        <div class="demo-menu"><a href="#" onclick="return false">新建文件</a><a href="#" onclick="return false">导入…</a><a href="#" onclick="return false">设置</a></div>
      </div>
    </div>`,
    js: `var dd=document.querySelector('.t-dropdown');function tg(){dd.dataset.state=dd.dataset.state==='open'?'closed':'open';}act.onclick=tg;document.querySelector('.demo-trigger').addEventListener('click',tg);`,
  },
  'error-shake': {
    action: '触发抖动', hint: '输入验证失败的抖动反馈',
    markup: `<input class="t-error-shake demo-input" data-error="false" placeholder="请输入验证码" value="错误示例" />`,
    js: `var el=document.querySelector('.t-error-shake');act.onclick=function(){el.dataset.error='false';void el.offsetWidth;el.dataset.error='true';setTimeout(function(){el.dataset.error='false';},460);};`,
  },
  'panel-reveal': {
    action: '展开 / 收起', hint: 'Y 轴滑动 + 淡入淡出 + 模糊',
    markup: `<div class="demo-panel-wrap"><div class="t-panel-slide" data-open="true"><div class="demo-panel">这里是可展开 / 收起的面板内容。<br>点击下方按钮查看滑出效果。</div></div></div>`,
    js: `var el=document.querySelector('.t-panel-slide');act.onclick=function(){el.dataset.open=el.dataset.open==='true'?'false':'true';};`,
  },
  'icon-swap': {
    action: '切换图标', hint: '缩放 + 模糊 + 淡入淡出',
    markup: `<div class="t-icon-swap" data-state="a">
      <span class="t-icon" data-icon="a"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg></span>
      <span class="t-icon" data-icon="b"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span>
    </div>`,
    js: `var el=document.querySelector('.t-icon-swap');act.onclick=function(){el.dataset.state=el.dataset.state==='a'?'b':'a';};`,
  },
  'text-swap': {
    action: '切换文本', hint: 'Y 轴滑动 + 模糊 + 淡入淡出',
    markup: `<span class="t-text-swap demo-text">处理中…</span>`,
    js: `var el=document.querySelector('.t-text-swap'),i=0,texts=['处理中…','已完成','已保存'];act.onclick=function(){el.classList.add('is-exit');setTimeout(function(){i=(i+1)%texts.length;el.textContent=texts[i];el.classList.add('is-enter-start');void el.offsetWidth;el.classList.remove('is-exit');el.classList.remove('is-enter-start');},150);};`,
  },
};

function loadComponents() {
  const src = fs.readFileSync(LEGACY_DATA, 'utf8');
  return new Function(src + '\nreturn components;')();
}

function frontmatter(c) {
  const cat = CATEGORIES[c.category] || { label: c.category };
  return `---
name: ${c.name}
slug: ${c.id}
category: ${c.category}
category_label: ${cat.label}
target: vanilla-html
deps: []
variables: []
tags: [${cat.label}, ${c.name}]
version: 1.0.0
---`;
}

function promptMd(c) {
  return `${frontmatter(c)}

## 目标

一个「${c.name}」组件的可交互动效：${c.description}。纯前端、零依赖，复制即可用。

## 完整提示词

${c.prompt}

## 技术约束

- 纯 CSS 动效 + 最少原生 JS，零第三方依赖
- 时长 / 缓动 / 颜色走 CSS 变量，便于主题化
- 支持 \`prefers-reduced-motion\`

## 验收

- 复制 CSS + HTML 到空白页即可运行
- 动效时长与缓动符合上方参数
- 浅色 / 深色下文字与背景可读
- 系统「减少动态效果」开启时不播放动画
`;
}

function demoHtml(c) {
  const d = demos[c.id] || { markup: c.html, js: '' };
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.name} · 预览</title>
<style>
${BASE_CSS}
${c.css}
${DEMO_CSS}
${d.extraCss || ''}
</style>
</head>
<body>
<main class="stage">${d.markup}</main>
<footer class="bar"><button id="act" type="button">${d.action || '切换状态'}</button><span class="hint">${d.hint || ''}</span></footer>
<script>
(function(){
  function applyTheme(t){ if(t==='light'||t==='dark') document.documentElement.setAttribute('data-theme',t); }
  addEventListener('message', function(e){ var d=e.data||{}; if(d && d.type==='pcl:theme'){ applyTheme(d.value); } });
  try { parent.postMessage({type:'pcl:ready'}, '*'); } catch(err){}
  var act = document.getElementById('act');
  ${d.js || ''}
})();
</script>
</body>
</html>`;
}

function thumbnail(c) {
  const A = '#6d6af8', A2 = '#a5b4fc', D = '#ef4444', G = '#16a34a';
  let m = '';
  switch (c.id) {
    case 'notification-badge':
      m = `<rect x="230" y="150" width="180" height="120" rx="26" fill="none" stroke="${A}" stroke-width="3"/>
        <circle cx="410" cy="152" r="27" fill="${D}"/><text x="410" y="161" font-size="20" fill="#fff" text-anchor="middle" font-family="system-ui" font-weight="600">3</text>
        <circle cx="410" cy="152" r="38" fill="none" stroke="${D}" stroke-opacity=".22" stroke-width="4"/>`;
      break;
    case 'success-check':
      m = `<circle cx="320" cy="196" r="78" fill="rgba(22,163,74,.12)"/>
        <path d="M282 198l27 27 50-62" stroke="${G}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      break;
    case 'card-resize':
      m = `<rect x="180" y="160" width="150" height="96" rx="14" fill="rgba(109,106,248,.14)" stroke="${A}" stroke-width="2.5"/>
        <rect x="300" y="140" width="170" height="116" rx="16" fill="rgba(109,106,248,.08)" stroke="${A2}" stroke-width="2.5" stroke-dasharray="7 6"/>
        <path d="M250 128h140M390 128l-10-10M390 128l-10 10M390 128l-10-10M390 128l-10 10" stroke="${A}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      break;
    case 'modal-open-close':
      m = `<rect x="90" y="70" width="460" height="260" rx="18" fill="rgba(15,23,42,.14)"/>
        <rect x="225" y="140" width="190" height="120" rx="16" fill="#fff" stroke="${A}" stroke-width="2.5"/>
        <rect x="250" y="168" width="140" height="10" rx="5" fill="#c7cbe8"/><rect x="250" y="190" width="100" height="10" rx="5" fill="#d9dcf2"/>`;
      break;
    case 'menu-dropdown':
      m = `<rect x="240" y="110" width="160" height="52" rx="12" fill="rgba(109,106,248,.14)" stroke="${A}" stroke-width="2.5"/>
        <rect x="240" y="178" width="160" height="140" rx="14" fill="#fff" stroke="${A2}" stroke-width="2.5"/>
        <rect x="258" y="196" width="124" height="12" rx="6" fill="#dbe0f5"/><rect x="258" y="222" width="124" height="12" rx="6" fill="#e6e9f8"/><rect x="258" y="248" width="90" height="12" rx="6" fill="#e6e9f8"/>`;
      break;
    case 'error-shake':
      m = `<rect x="180" y="176" width="280" height="60" rx="12" fill="#fff" stroke="${D}" stroke-width="3"/>
        <rect x="200" y="196" width="120" height="15" rx="7" fill="#f0d3d3"/>
        <path d="M150 206h-34M140 176h-24M150 236h-30M470 206h34M480 176h24M470 236h30" stroke="${D}" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>`;
      break;
    case 'panel-reveal':
      m = `<rect x="180" y="120" width="300" height="170" rx="16" fill="#fff" stroke="${A2}" stroke-width="2.5"/>
        <rect x="205" y="150" width="180" height="12" rx="6" fill="#dfe3f6"/><rect x="205" y="174" width="240" height="12" rx="6" fill="#e9ecfa"/><rect x="205" y="198" width="150" height="12" rx="6" fill="#e9ecfa"/>
        <path d="M120 205h-40M112 178h-30M112 232h-30" stroke="${A}" stroke-width="3" stroke-linecap="round" opacity=".65"/>`;
      break;
    case 'icon-swap':
      m = `<circle cx="268" cy="196" r="66" fill="rgba(109,106,248,.14)" stroke="${A}" stroke-width="2.5"/>
        <circle cx="372" cy="196" r="66" fill="rgba(109,106,248,.06)" stroke="${A2}" stroke-width="2.5" stroke-dasharray="7 6"/>
        <path d="M300 168h72M372 168l-10-10M372 168l-10 10M372 224h-72M300 224l10-10M300 224l10 10" stroke="${A}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      break;
    case 'text-swap':
      m = `<rect x="250" y="150" width="140" height="18" rx="9" fill="#dbe0f5"/>
        <rect x="250" y="196" width="150" height="18" rx="9" fill="rgba(109,106,248,.35)" stroke="${A}" stroke-width="2"/>
        <path d="M430 159v-30M430 129l-9 9M430 129l9 9M430 205v30M430 235l-9-9M430 235l9-9" stroke="${A}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      break;
    default:
      m = `<rect x="240" y="150" width="160" height="100" rx="18" fill="rgba(109,106,248,.14)" stroke="${A}" stroke-width="2.5"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="${c.name}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f2f4fb"/><stop offset="1" stop-color="#eaf0fb"/>
    </linearGradient>
    <pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="rgba(99,102,241,.08)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="640" height="400" fill="url(#bg)"/>
  <rect width="640" height="400" fill="url(#g)"/>
  ${m}
</svg>`;
}

const comps = loadComponents();
fs.mkdirSync(THUMB_DIR, { recursive: true });

for (const c of comps) {
  const dir = path.join(COMP_DIR, c.id);
  fs.mkdirSync(path.join(dir, 'demo'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'code'), { recursive: true });
  const cat = CATEGORIES[c.category] || { label: c.category, order: 99 };
  const meta = {
    slug: c.id,
    name: c.name,
    description: c.description,
    category: c.category,
    categoryLabel: cat.label,
    categoryOrder: cat.order,
    order: comps.indexOf(c) + 1,
    tags: [cat.label, c.name],
    target: 'vanilla-html',
    deps: [],
    version: '1.0.0',
  };
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2));
  fs.writeFileSync(path.join(dir, 'prompt.md'), promptMd(c));
  fs.writeFileSync(path.join(dir, 'code', 'styles.css'), c.css);
  fs.writeFileSync(path.join(dir, 'code', 'markup.html'), c.html);
  fs.writeFileSync(path.join(dir, 'demo', 'index.html'), demoHtml(c));
  fs.writeFileSync(path.join(THUMB_DIR, c.id + '.svg'), thumbnail(c));
  console.log('seeded', c.id, '->', path.relative(ROOT, dir));
}
console.log(`done: ${comps.length} components`);