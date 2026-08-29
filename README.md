# devtools.nicxon.tech

Client-side developer format & encoding tools. Static site built with Astro 5,
deployed to GitHub Pages. **All tool processing happens in the browser** — there
is no backend and no upload endpoint anywhere in this repo.

This is **Cluster 1** of the five-cluster plan. Build it fully, let it sit in
Search Console for ~60 days, then reuse the template for the next clusters.

## Tools

| Category | Tools |
| --- | --- |
| Format & convert | JSON formatter/validator, JSON ↔ YAML, CSV ↔ JSON |
| Encode & decode | Base64 (text + files), URL encode/decode, JWT decoder |
| Hash & HMAC | MD5/SHA-1/SHA-256/SHA-512 hash, HMAC-SHA1/256/384/512 |
| Generate | UUID v4 + ULID |
| Time & scheduling | Cron builder/explainer, Unix timestamp converter |
| Text & patterns | Regex tester, text diff |

Each tool page has: a `client:visible`-style vanilla-JS widget, a 700-word
prose section (What this does / When you'd use it / Worked example / Limits and
gotchas), `HowTo` + `FAQPage` JSON-LD, breadcrumb JSON-LD, and a "Related tools"
block. The homepage carries `SoftwareApplication` JSON-LD.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview
npm run check      # astro check (type + template diagnostics)
```

## Deployment

Push to `main`. `.github/workflows/deploy.yml` builds with `withastro/action`
and publishes to GitHub Pages. One-time setup in the GitHub repo:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Pages → Custom domain:** `devtools.nicxon.tech` (this matches
   `public/CNAME`). Enable "Enforce HTTPS" once the cert is issued.
3. DNS: add a `CNAME` record `devtools` → `<your-user>.github.io` (or the four
   `A` records for apex-style setups; a subdomain should use `CNAME`).

`trailingSlash` is `always`, so every route is served as `/path/index.html`.

## Before go-live — fill these in

All in `src/lib/tools.ts` (`SITE` object) unless noted:

| Placeholder | What to set |
| --- | --- |
| `SITE.author` | **Currently `"Nicodemus Muema"` — confirm or correct.** Used on the About page, footer, and `SoftwareApplication` / `Person` JSON-LD. |
| `SITE.authorLocation` | Currently `"Nairobi, Kenya"`. |
| `SITE.contactEmail` | Currently `hello@nicxon.tech`. Set a real inbox. |
| `SITE.web3formsKey` | Get a free key at web3forms.com and paste it. Until then the contact form falls back to a `mailto:` link. |
| `SITE.cfBeaconToken` | Optional. Only works if the domain is proxied through Cloudflare. Leave blank for no analytics. |
| `src/components/AdSlot.astro` → `ADSENSE_CLIENT` | Leave empty. Per the plan, **do not apply to AdSense until ~30–50k monthly sessions.** The dormant slot reserves layout space so enabling it later causes no CLS. When ready: set the client ID, add the AdSense loader `<script>` to `BaseLayout.astro`, and update the "Advertising" section of `src/pages/privacy.astro`. |

## SEO checklist for launch day

- [ ] Submit `https://devtools.nicxon.tech/sitemap-index.xml` to Google Search
      Console and Bing Webmaster Tools.
- [ ] Verify the domain in both.
- [ ] Confirm `robots.txt` is reachable and allows all.
- [ ] Spot-check a tool page in the Rich Results Test (HowTo + FAQ).
- [ ] Do **not** add programmatic keyword-variant pages.

## Notes

- The cron widget bundles `cron-parser` (+ luxon), ~34 KB gzipped — it loads
  only on `/tools/cron/`. If Lighthouse perf on that page needs a nudge, swap to
  a lighter cron library.
- No web fonts; system font stack only.
- Dark mode: follows `prefers-color-scheme`, with a manual toggle persisted to
  `localStorage` (`theme`). No flash on load (inline script in `BaseHead`).
