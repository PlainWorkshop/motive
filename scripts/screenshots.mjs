import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CDIR = path.join(ROOT, 'components');
const OUT = path.join(ROOT, 'public', 'thumbnails');
fs.mkdirSync(OUT, { recursive: true });

const slugs = fs.readdirSync(CDIR).filter((d) => fs.existsSync(path.join(CDIR, d, 'demo', 'index.html')));
const delay = { 'download-card': 2200 };

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
for (const slug of slugs) {
  const url = 'file://' + path.join(CDIR, slug, 'demo', 'index.html');
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(delay[slug] || 900);
  await page.locator('.stage').screenshot({ path: path.join(OUT, slug + '.png') });
  console.log('shot', slug);
}
await browser.close();
console.log(`done: ${slugs.length} screenshots`);
