import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import titleCase from './src/integrations/titlecase.mjs';

// SANDBOX=1 builds the GitHub Pages preview at straventis.github.io/straventis.com.
const sandbox = process.env.SANDBOX === '1';

// Fully static output, served by Cloudflare Workers static assets in production.
export default defineConfig({
  site: sandbox ? 'https://straventis.github.io' : 'https://straventis.com',
  base: sandbox ? (process.env.BASE_PATH || '/straventis.com') : '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: sandbox ? [titleCase()] : [titleCase(), sitemap({ filter: (page) => !/\/(home|cart|scheduletime|new-page-1|team-profile\/.+)\/?$/.test(page) })],
});
