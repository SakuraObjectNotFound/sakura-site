import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Replace this with your custom domain before deploying.
export default defineConfig({
  site: 'https://zhongjiarong.eu.cc',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
