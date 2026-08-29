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
      // Trust pages + tools; nothing here is paginated or noindex.
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      // The default integration only walks built HTML pages. Add the
      // .md views and machine-readable assets so they appear in the
      // sitemap alongside the human pages.
      customPages: [
        'https://devtools.nicxon.tech/llms.txt',
        'https://devtools.nicxon.tech/llms-full.txt',
        'https://devtools.nicxon.tech/og-image.png',
        'https://devtools.nicxon.tech/.well-known/ai.txt',
        'https://devtools.nicxon.tech/.well-known/security.txt',
        'https://devtools.nicxon.tech/robots.txt',
        'https://devtools.nicxon.tech/tools/base64.md',
        'https://devtools.nicxon.tech/tools/csv-json.md',
        'https://devtools.nicxon.tech/tools/cron.md',
        'https://devtools.nicxon.tech/tools/hash-generator.md',
        'https://devtools.nicxon.tech/tools/hmac-generator.md',
        'https://devtools.nicxon.tech/tools/json-formatter.md',
        'https://devtools.nicxon.tech/tools/json-yaml.md',
        'https://devtools.nicxon.tech/tools/jwt-decoder.md',
        'https://devtools.nicxon.tech/tools/regex-tester.md',
        'https://devtools.nicxon.tech/tools/text-diff.md',
        'https://devtools.nicxon.tech/tools/timestamp.md',
        'https://devtools.nicxon.tech/tools/url-encode.md',
        'https://devtools.nicxon.tech/tools/uuid-ulid.md',
        'https://devtools.nicxon.tech/og/tools/base64.png',
        'https://devtools.nicxon.tech/og/tools/cron.png',
        'https://devtools.nicxon.tech/og/tools/csv-json.png',
        'https://devtools.nicxon.tech/og/tools/hash-generator.png',
        'https://devtools.nicxon.tech/og/tools/hmac-generator.png',
        'https://devtools.nicxon.tech/og/tools/json-formatter.png',
        'https://devtools.nicxon.tech/og/tools/json-yaml.png',
        'https://devtools.nicxon.tech/og/tools/jwt-decoder.png',
        'https://devtools.nicxon.tech/og/tools/regex-tester.png',
        'https://devtools.nicxon.tech/og/tools/text-diff.png',
        'https://devtools.nicxon.tech/og/tools/timestamp.png',
        'https://devtools.nicxon.tech/og/tools/url-encode.png',
        'https://devtools.nicxon.tech/og/tools/uuid-ulid.png',
      ],
    }),
  ],
});
