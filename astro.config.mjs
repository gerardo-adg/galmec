// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO before launch: set this to the real domain. It drives canonical URLs, Open Graph URLs and the sitemap.
const SITE = process.env.SITE_URL || 'https://www.galmecengineering.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: process.env.PREVIEW ? 'file' : 'directory' },
});
