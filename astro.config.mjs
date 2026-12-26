// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mskk0803.github.io',
  base: '/my_site',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: /** @type {NonNullable<import('astro').AstroUserConfig['vite']>['plugins']} */ (
      /** @type {unknown} */ ([tailwindcss()])
    ),
  },
});
