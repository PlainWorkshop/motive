import fs from 'node:fs';
import path from 'node:path';
import { BASE } from '../site.config.mjs';

const ROOT = path.resolve(process.cwd());
const COMP = path.join(ROOT, 'components');
const SRC_DATA = path.join(ROOT, 'src', 'data');
const PUBLIC = path.join(ROOT, 'public');

// 构建版本号：GitHub Actions 传 GITHUB_SHA；本地构建回落到时间戳。
// 用于给「固定文件名」的资源加 ?v=，避免手机端拿到缓存旧图/旧 demo。
const BUILD_ID = (process.env.GITHUB_SHA || '').slice(0, 7) || Date.now().toString(36);

const errors = [];
const seen = new Set();

if (!fs.existsSync(COMP)) {
  console.error('components/ not found in', ROOT);
  process.exit(1);
}

const dirs = fs.readdirSync(COMP).filter((d) => {
  try { return fs.statSync(path.join(COMP, d)).isDirectory(); } catch { return false; }
});

const items = [];
for (const dir of dirs) {
  const base = path.join(COMP, dir);
  const read = (p) => {
    const f = path.join(base, p);
    if (!fs.existsSync(f)) { errors.push(`${dir}: missing ${p}`); return ''; }
    return fs.readFileSync(f, 'utf8');
  };
  const metaRaw = read('meta.json');
  let meta = {};
  try { meta = JSON.parse(metaRaw); } catch { errors.push(`${dir}: invalid meta.json`); continue; }

  if (meta.slug !== dir) errors.push(`${dir}: meta.slug (${meta.slug}) != folder`);
  if (!meta.name) errors.push(`${dir}: missing name`);
  if (!meta.category) errors.push(`${dir}: missing category`);
  if (seen.has(meta.slug)) errors.push(`${dir}: duplicate slug ${meta.slug}`);
  seen.add(meta.slug);

  const prompt = read('prompt.md');
  const css = read('code/styles.css');
  const html = read('code/markup.html');
  const readOpt = (p) => { const f = path.join(base, p); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; };
  const vreact = readOpt('code/react.jsx');
  const vvue = readOpt('code/vue.vue');
  const demoExists = fs.existsSync(path.join(base, 'demo', 'index.html'));
  if (!demoExists) errors.push(`${dir}: missing demo/index.html`);
  const thumbPng = fs.existsSync(path.join(PUBLIC, 'thumbnails', `${dir}.png`));
  const thumbSvg = fs.existsSync(path.join(PUBLIC, 'thumbnails', `${dir}.svg`));

  if (demoExists) {
    const srcDemo = path.join(base, 'demo');
    const outDir = path.join(PUBLIC, 'components', dir);
    fs.rmSync(outDir, { recursive: true, force: true });
    fs.cpSync(srcDemo, outDir, { recursive: true });
  }

  // extract the paste-ready prompt section
  let promptCopy = prompt;
  const m = prompt.match(/##\s*完整提示词\s*\n([\s\S]*?)(?=\n##\s|\s*$)/);
  if (m) promptCopy = m[1].trim();

  items.push({
    slug: meta.slug,
    name: meta.name,
    description: meta.description || '',
    category: meta.category,
    categoryLabel: meta.categoryLabel || meta.category,
    categoryOrder: meta.categoryOrder ?? 99,
    order: meta.order ?? 999,
    tags: meta.tags || [],
    version: meta.version || '1.0.0',
    target: meta.target || 'vanilla-html',
    deps: meta.deps || [],
    variables: meta.variables || [],
    prompt,
    promptCopy,
    css,
    html,
    variants: { react: vreact, vue: vvue },
    thumbnail: thumbPng ? `${BASE}/thumbnails/${dir}.png?v=${BUILD_ID}` : (thumbSvg ? `${BASE}/thumbnails/${dir}.svg?v=${BUILD_ID}` : ''),
    demoUrl: `${BASE}/components/${dir}/index.html?v=${BUILD_ID}`,
  });
}

if (errors.length) {
  console.error('BUILD FAILED — manifest validation:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

items.sort((a, b) => a.categoryOrder - b.categoryOrder || a.order - b.order);

fs.mkdirSync(SRC_DATA, { recursive: true });
fs.writeFileSync(path.join(SRC_DATA, 'manifest.json'), JSON.stringify(items, null, 2));

// 版本号写两个地方：源码侧给页面内联用，public 侧供前端轮询比对
fs.writeFileSync(path.join(SRC_DATA, 'build.json'), JSON.stringify({ id: BUILD_ID }));
fs.writeFileSync(path.join(PUBLIC, 'build.json'), JSON.stringify({ id: BUILD_ID }));

// lightweight search index (name + desc + prompt excerpt)
const index = items.map((it) => ({
  slug: it.slug, name: it.name, category: it.categoryLabel,
  text: `${it.name} ${it.description} ${it.tags.join(' ')} ${it.promptCopy}`,
}));
fs.writeFileSync(path.join(PUBLIC, 'search-index.json'), JSON.stringify(index));

console.log(`manifest ok (build ${BUILD_ID}): ${items.length} components, ${new Set(items.map(i => i.category)).size} categories`);