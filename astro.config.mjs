import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typoFr from './scripts/typo-fr.mjs';

export default defineConfig({
  site: 'https://natation.net',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') }), typoFr()],
  build: { format: 'directory' },
});
