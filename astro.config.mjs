import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static output, served by Cloudflare Workers static assets.
export default defineConfig({
  site: 'https://straventis.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
