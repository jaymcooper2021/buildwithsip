import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { insights } from './src/data/insights.ts';

export default defineConfig({
  site: 'https://buildwithsip.com',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({
      filter: (url) => !url.endsWith('/capabilities/') &&
        (insights.length > 0 || !url.endsWith('/insights/')),
    }),
  ],
});
