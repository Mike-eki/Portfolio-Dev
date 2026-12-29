// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), sitemap()],
  // TODO: Update `site` (and optionally `base`) to match your GitHub Pages URL
  site: 'https://mike-eki.github.io',
  base: '/Portfolio-Dev',
  trailingSlash: "never",
});
