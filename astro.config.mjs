import { defineConfig } from 'astro/config';
import { excludedPage } from './src/data/series.mjs';
import { labWorker } from './scripts/lab-worker.mjs';
import { bundleBudget } from './scripts/bundle-budget.mjs';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://objectnotfound.top',
  vite: { plugins: [labWorker(),bundleBudget()], worker: { format: 'es' } },
  integrations: [sitemap({ filter: url => !excludedPage(url) })],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
