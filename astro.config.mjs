import { defineConfig } from 'astro/config';
import { BASE, SITE } from './site.config.mjs';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  build: { assets: '_assets', inlineStylesheets: 'always' },
});
