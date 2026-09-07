import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// One repo per cluster. This site is served at devtools.nicxon.tech via a
// GitHub Pages custom domain (public/CNAME). Because it lives at the domain
// root, no `base` path is needed.
export default defineConfig({
  site: 'https://devtools.nicxon.tech',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      // The sitemap is for canonical, indexable HTML pages only. Markdown
      // alternates and static assets remain discoverable from their HTML pages.
      changefreq: 'monthly',
      priority: 0.7,
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return pathname.endsWith('/') && !pathname.endsWith('/404/') && !pathname.endsWith('.md/');
      },
    }),
  ],
});
