// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with your production domain before deploying
  site: 'https://yourdomain.com',

  compressHTML: true,

  integrations: [
    sitemap()
  ],

  adapter: cloudflare()
});