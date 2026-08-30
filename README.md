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
| `SITE.adsenseEnabled` | Leave `false`. Per the plan, **do not turn ads on until ~30–50k monthly sessions.** See "Turning on ads" below for the exact steps — it is a one-flag flip but three things must move together. |

## Ad layout (currently dormant)

Two ad placements are wired into the templates and driven entirely by the
`SITE` config in `src/lib/tools.ts`:

| Placement | Where | Unit type | Slot ID field |
| --- | --- | --- | --- |
| In-article | Each tool page, **after** the full explainer + FAQ, above "Related tools" — well below the fold, never next to the tool itself | AdSense **In-article** (fluid) | `SITE.ads.slotInArticle` |
| Display | Homepage, **below** the full tool grid, above "How this site works" | AdSense **Display** (responsive `auto`) | `SITE.ads.slotHome` |

While `adsenseEnabled` is `false` (or a slot ID is blank) each placement
renders a dashed **reserved-space placeholder** of the same height the real
ad will occupy, so switching ads on causes **no layout shift (CLS)**. No
third-party script and no ad cookie ship in the dormant state — the only
AdSense artefact on the live site is the `<meta name="google-adsense-account">`
ownership tag, which loads nothing.

### Turning on ads

Do **all** of these in one commit — the site's own privacy copy becomes
untrue otherwise:

1. **Confirm AdSense is actually ready.** In AdSense → Sites, `nicxon.tech`
   must show **"Ready"** (not "Getting ready"), and the payments/identity
   **"Verify"** banner must be gone. (Subdomains are covered by the apex
   `nicxon.tech` registration — there is no separate `devtools.nicxon.tech`
   site to add.)
2. **Create the two ad units** in AdSense → Ads → By ad unit (one *In-article*,
   one *Display*) and paste their numeric slot IDs into `SITE.ads.slotInArticle`
   and `SITE.ads.slotHome`.
3. **Set `SITE.adsenseEnabled: true`.** This adds the `adsbygoogle.js` loader
   in `BaseHead.astro` and switches every `<AdSlot>` to a live `<ins>`. The
   Astro-rendered privacy claims (`/privacy/` "Advertising" + "What the site
   collects" sections, `/about/`, and the homepage badge) all switch their
   wording off this flag automatically.
4. **Hand-edit the two static text files** that make absolute claims the flag
   can't reach:
   - `public/.well-known/ai.txt` — the "runs no analytics, no cookies, and no
     third-party scripts" line.
   - `public/llms.txt` — the "No accounts, no tracking, no cookies" line.
5. **EEA/UK/CH consent:** a Google-certified consent message must be published
   for `nicxon.tech` in AdSense → Privacy & messaging → European regulations
   before EEA traffic sees ads. (Tracked with the `strategy.nicxon.tech` work,
   which shares the same publisher account.)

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
