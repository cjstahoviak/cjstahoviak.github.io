import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://calvinstahoviak.com',
  integrations: [
    sitemap({
      // /resume and /cv only forward to the PDFs, so keep them out.
      filter: (page) => !/\/(resume|cv)\/$/.test(page),
    }),
  ],
  markdown: {
    // Code blocks carry both palettes; global.css switches to the dark one
    // under html.dark.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
