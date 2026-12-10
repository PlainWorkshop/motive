import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const BASE = '/motive';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 4331;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp' };

const server = http.createServer((req, res) => {
  let u = decodeURIComponent((req.url || '').split('?')[0]);
  if (!u.startsWith(BASE)) { res.writeHead(404); return res.end('not found'); }
  let p = path.join(DIST, u.slice(BASE.length));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const base = `http://127.0.0.1:${PORT}${BASE}`;

const comps = fs.readdirSync(path.join(ROOT, 'components'))
  .filter((d) => fs.existsSync(path.join(ROOT, 'components', d, 'meta.json')))
  .map((d) => ({ slug: d, meta: JSON.parse(fs.readFileSync(path.join(ROOT, 'components', d, 'meta.json'), 'utf8')) }))
  .sort((a, b) => (a.meta.categoryOrder || 99) - (b.meta.categoryOrder || 99) || (a.meta.order || 999) - (b.meta.order || 999));

const results = [];
const fails = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  if (!ok) fails.push(`${name}: ${detail}`);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
}

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const page = await ctx.newPage();
const pageErrors = [];
page.on('pageerror', (e) => pageErrors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') pageErrors.push('console: ' + m.text()); });

async function goto(url) {
  const resp = await page.goto(url, { waitUntil: 'load', timeout: 20000 });
  await page.waitForTimeout(600);
  return resp;
}
async function overflow() {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

// home desktop + CWV
await page.setViewportSize({ width: 1440, height: 900 });
const home = await goto(base + '/');
record('home 200', home && home.status() === 200, home ? String(home.status()) : 'no response');
const cards = await page.evaluate(() => document.querySelectorAll('.card').length);
record('home card count', cards === comps.length, `${cards}/${comps.length}`);
const cwv = await page.evaluate(() => new Promise((resolve) => {
  let lcp = 0, cls = 0;
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  setTimeout(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    resolve({ lcp: Math.round(lcp), cls: Math.round(cls * 1000) / 1000, ttfb: Math.round(nav.responseStart || 0) });
  }, 2200);
}));
record('home LCP < 2500ms', cwv.lcp > 0 && cwv.lcp < 2500, JSON.stringify(cwv));
record('home CLS < 0.1', cwv.cls < 0.1, String(cwv.cls));

// home mobile
await page.setViewportSize({ width: 390, height: 844 });
await goto(base + '/');
const homeOverflow = await overflow();
record('home mobile no overflow', homeOverflow <= 0, `overflow=${homeOverflow}px`);

// each component page
for (const c of comps) {
  await page.setViewportSize({ width: 1440, height: 900 });
  pageErrors.length = 0;
  const resp = await goto(base + '/library/' + c.slug + '/');
  record(`page ${c.slug}`, resp && resp.status() === 200, resp ? String(resp.status()) : 'no response');
  const title = await page.title();
  record(`  title ${c.slug}`, title.includes(c.meta.name), title);
  const vars = await page.evaluate(() => document.querySelectorAll('#vars input').length);
  const expected = (c.meta.variables || []).length;
  record(`  vars ${c.slug}`, vars === expected, `${vars}/${expected}`);
  const hasR = fs.existsSync(path.join(ROOT, 'components', c.slug, 'code', 'react.jsx'));
  if (hasR) {
    const rlen = await page.evaluate(() => (document.getElementById('codeReact') || {}).textContent.trim().length);
    const rvis = await page.evaluate(() => !document.getElementById('varReactWrap').hidden);
    record(`  react ${c.slug}`, rlen > 50 && rvis, `len=${rlen} visible=${rvis}`);
    const vlen = await page.evaluate(() => (document.getElementById('codeVue') || {}).textContent.trim().length);
    const vvis = await page.evaluate(() => !document.getElementById('varVueWrap').hidden);
    record(`  vue ${c.slug}`, vlen > 50 && vvis, `len=${vlen} visible=${vvis}`);
  }
  const frames = page.frames().filter((f) => f !== page.mainFrame());
  record(`  iframe ${c.slug}`, frames.length === 1, String(frames.length));
  await page.waitForTimeout(400);
  if (frames[0]) {
    try {
      const info = await frames[0].evaluate(() => {
        const t = document.getElementById('tile');
        if (t && t.getContext) {
          const d = t.getContext('2d').getImageData(0, 0, t.width, t.height).data;
          let mn = 255, mx = 0;
          for (let i = 0; i < d.length; i += 397) { mn = Math.min(mn, d[i]); mx = Math.max(mx, d[i]); }
          return { tile: [t.width, t.height], min: mn, max: mx };
        }
        return { ok: true };
      });
      if (info.tile) record(`  canvas ${c.slug}`, info.tile[0] > 0 && info.max > info.min, JSON.stringify(info));
    } catch (e) { record(`  canvas ${c.slug}`, false, e.message); }
  }
  record(`  no page errors ${c.slug}`, pageErrors.length === 0, pageErrors.slice(0, 2).join(' | '));
}

// sample mobile component
await page.setViewportSize({ width: 390, height: 844 });
await goto(base + '/library/liquid-glass-crystal/');
const compOverflow = await overflow();
record('component mobile no overflow', compOverflow <= 0, `overflow=${compOverflow}px`);

await browser.close();
server.close();

fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs', 'verify-report.json'), JSON.stringify({ at: new Date().toISOString(), cwv, results }, null, 2));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} checks passed; CWV=${JSON.stringify(cwv)}`);
if (fails.length) { console.error('\nFAILURES:\n' + fails.join('\n')); process.exit(1); }
