import { defineConfig } from 'astro/config';
import { excludedPage } from './src/data/series.mjs';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://zhongjiarong.eu.cc',
  integrations: [sitemap({ filter: url => !excludedPage(url) })],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
