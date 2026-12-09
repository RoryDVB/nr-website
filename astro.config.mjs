// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Statische build voor Cloudflare (Pages/Workers static assets).
// Pas `site` aan zodra het definitieve domein bekend is.
export default defineConfig({
  site: 'https://www.nextroundboxing.com',
  trailingSlash: 'never',
  integrations: [sitemap()],
});
