// Central tool registry. Drives the homepage grouping, breadcrumbs,
// "Related tools" blocks, and internal linking. One source of truth so the
// site stays consistent as tools are added.

export interface Tool {
  /** URL slug; page lives at /tools/<slug>/ */
  slug: string;
  /** Short name used in nav, cards, breadcrumbs */
  name: string;
  /** <title> text (without the site-name suffix) */
  title: string;
  /** <h1> text */
  h1: string;
  /** One-line description for cards and meta description */
  blurb: string;
  /** Meta description (<= ~155 chars). Falls back to blurb. */
  description?: string;
  /** Category key — see CATEGORIES below */
  category: CategoryKey;
  /** 3 in-cluster slugs for the "Related tools" block, chosen for real workflow adjacency */
  related: [string, string, string];
}

export type CategoryKey =
  | 'format'
  | 'encode'
  | 'crypto'
  | 'generate'
  | 'time'
  | 'text';

export const CATEGORIES: Record<CategoryKey, { title: string; blurb: string }> = {
  format: {
    title: 'Format & convert',
    blurb: 'Pretty-print, validate, and move data between JSON, YAML, and CSV.',
  },
  encode: {
    title: 'Encode & decode',
    blurb: 'Base64, percent-encoding, and JWT inspection — text and files.',
  },
  crypto: {
    title: 'Hash & HMAC',
    blurb: 'Checksums and keyed digests computed in your browser with SubtleCrypto.',
  },
  generate: {
    title: 'Generate',
    blurb: 'Identifiers and tokens with predictable, spec-correct output.',
  },
  time: {
    title: 'Time & scheduling',
    blurb: 'Unix timestamps across time zones and cron expressions in plain English.',
  },
  text: {
    title: 'Text & patterns',
    blurb: 'Regular-expression testing and line/word-level diffing.',
  },
};

export const TOOLS: Tool[] = [
  {
    slug: 'json-formatter',
    name: 'JSON formatter',
    title: 'JSON Formatter & Validator',
    h1: 'JSON formatter and validator',
    blurb: 'Pretty-print or minify JSON and get the exact line and column of any syntax error.',
    description:
      'Format, minify, and validate JSON in your browser. Reports the exact line and column of syntax errors. Nothing is uploaded.',
    category: 'format',
    related: ['json-yaml', 'csv-json', 'regex-tester'],
  },
  {
    slug: 'json-yaml',
    name: 'JSON ↔ YAML',
    title: 'JSON to YAML and YAML to JSON Converter',
    h1: 'JSON ↔ YAML converter',
    blurb: 'Convert between JSON and YAML in either direction, preserving types and key order.',
    description:
      'Convert JSON to YAML and YAML to JSON in the browser. Preserves scalar types and key order. No server, no upload.',
    category: 'format',
    related: ['json-formatter', 'csv-json', 'base64'],
  },
  {
    slug: 'csv-json',
    name: 'CSV ↔ JSON',
    title: 'CSV to JSON and JSON to CSV Converter',
    h1: 'CSV ↔ JSON converter',
    blurb: 'Turn CSV into an array of objects and back, with delimiter and header control.',
    description:
      'Convert CSV to a JSON array of objects and back again. Choose the delimiter, header row, and type inference. Runs entirely client-side.',
    category: 'format',
    related: ['json-formatter', 'json-yaml', 'text-diff'],
  },
  {
    slug: 'base64',
    name: 'Base64',
    title: 'Base64 Encode / Decode (Text and Files)',
    h1: 'Base64 encoder and decoder',
    blurb: 'Encode or decode Base64 and Base64URL for UTF-8 text or any file, with no size limit beyond your RAM.',
    description:
      'Encode and decode Base64 and Base64URL for UTF-8 text and binary files. Files never leave your browser.',
    category: 'encode',
    related: ['url-encode', 'jwt-decoder', 'hash-generator'],
  },
  {
    slug: 'url-encode',
    name: 'URL encode',
    title: 'URL Encode / Decode (Percent-Encoding)',
    h1: 'URL encoder and decoder',
    blurb: 'Percent-encode or decode a full URL, a query component, or a single path segment.',
    description:
      'Percent-encode and decode URLs and URL components. Choose component-level or full-string encoding. Client-side only.',
    category: 'encode',
    related: ['base64', 'json-formatter', 'jwt-decoder'],
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT decoder',
    title: 'JWT Decoder with Claim Explanation',
    h1: 'JWT decoder',
    blurb: 'Decode a JSON Web Token’s header and payload, expand standard claims, and flag alg:none and expired tokens.',
    description:
      'Decode JWT header and payload, explain registered claims, and flag alg:none, missing expiry, and expired tokens. No signature keys are sent anywhere.',
    category: 'encode',
    related: ['base64', 'hash-generator', 'hmac-generator'],
  },
  {
    slug: 'hash-generator',
    name: 'Hash generator',
    title: 'Hash Generator — MD5, SHA-1, SHA-256, SHA-512',
    h1: 'Hash generator',
    blurb: 'Compute MD5, SHA-1, SHA-256, and SHA-512 digests of text or a file, with hex and Base64 output.',
    description:
      'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes of text or files in the browser using SubtleCrypto. Hex and Base64 output.',
    category: 'crypto',
    related: ['hmac-generator', 'base64', 'jwt-decoder'],
  },
  {
    slug: 'hmac-generator',
    name: 'HMAC generator',
    title: 'HMAC Generator — SHA-1 / SHA-256 / SHA-384 / SHA-512',
    h1: 'HMAC generator',
    blurb: 'Compute a keyed HMAC over a message using SHA-1, SHA-256, SHA-384, or SHA-512.',
    description:
      'Generate an HMAC for a message and secret key using SHA-1/256/384/512, computed locally with SubtleCrypto. Hex and Base64 output.',
    category: 'crypto',
    related: ['hash-generator', 'jwt-decoder', 'base64'],
  },
  {
    slug: 'uuid-ulid',
    name: 'UUID / ULID',
    title: 'UUID v4 and ULID Generator',
    h1: 'UUID and ULID generator',
    blurb: 'Generate cryptographically random UUID v4 values and lexicographically sortable ULIDs in bulk.',
    description:
      'Generate RFC 4122 UUID v4 values and Crockford-Base32 ULIDs, one or many at a time, using the browser CSPRNG.',
    category: 'generate',
    related: ['hash-generator', 'timestamp', 'jwt-decoder'],
  },
  {
    slug: 'cron',
    name: 'Cron builder',
    title: 'Cron Expression Builder and Explainer',
    h1: 'Cron expression builder and explainer',
    blurb: 'Build a cron expression from fields, read it back in plain English, and preview the next five run times.',
    description:
      'Build and explain 5-field cron expressions, see the next five scheduled runs in any time zone, and catch common mistakes.',
    category: 'time',
    related: ['timestamp', 'regex-tester', 'uuid-ulid'],
  },
  {
    slug: 'regex-tester',
    name: 'Regex tester',
    title: 'Regex Tester with Capture Group Display',
    h1: 'Regex tester',
    blurb: 'Test a JavaScript regular expression against sample text and inspect every match and capture group.',
    description:
      'Test JavaScript regular expressions live, with flag toggles, full match list, and named and numbered capture groups.',
    category: 'text',
    related: ['text-diff', 'json-formatter', 'cron'],
  },
  {
    slug: 'timestamp',
    name: 'Timestamp converter',
    title: 'Unix Timestamp Converter (Any Time Zone)',
    h1: 'Unix timestamp converter',
    blurb: 'Convert Unix seconds or milliseconds to a human date in any time zone, and back.',
    description:
      'Convert between Unix timestamps (seconds or milliseconds) and calendar dates in any IANA time zone, with ISO 8601 output.',
    category: 'time',
    related: ['cron', 'uuid-ulid', 'jwt-decoder'],
  },
  {
    slug: 'text-diff',
    name: 'Text diff',
    title: 'Text Diff with Word-Level Highlighting',
    h1: 'Text diff',
    blurb: 'Compare two blocks of text and see additions and deletions highlighted at the word level.',
    description:
      'Compare two texts and highlight insertions and deletions at line or word granularity. Everything stays in your browser.',
    category: 'text',
    related: ['regex-tester', 'csv-json', 'json-formatter'],
  },
];

export const TOOLS_BY_SLUG: Record<string, Tool> = Object.fromEntries(
  TOOLS.map((t) => [t.slug, t]),
);

export function toolsInCategory(key: CategoryKey): Tool[] {
  return TOOLS.filter((t) => t.category === key);
}

export function relatedTools(slug: string): Tool[] {
  const tool = TOOLS_BY_SLUG[slug];
  if (!tool) return [];
  return tool.related.map((s) => TOOLS_BY_SLUG[s]).filter(Boolean);
}

export const SITE = {
  name: 'devtools.nicxon.tech',
  shortName: 'devtools',
  domain: 'devtools.nicxon.tech',
  url: 'https://devtools.nicxon.tech',
  tagline: 'Developer format & encoding tools that run entirely in your browser',
  description:
    'A collection of fast, private developer utilities — JSON and YAML formatting, Base64, JWT decoding, hashing, cron, regex, and more. All processing happens in your browser; nothing is uploaded.',
  author: 'Nicodemus Muema',
  authorLocation: 'Nairobi, Kenya',
  // Set to your Web3Forms access key to make the contact form post real submissions.
  // Until then the form falls back to a mailto: link.
  web3formsKey: 'REPLACE_WITH_WEB3FORMS_KEY',
  contactEmail: 'hello@nicxon.tech',
  // Optional: Cloudflare Web Analytics beacon token (only used if the domain is proxied through Cloudflare).
  cfBeaconToken: '',
  // Google AdSense publisher ID. When `adsenseEnabled` is false this emits ONLY
  // the <meta name="google-adsense-account"> ownership tag — no loader, no
  // cookies, no ads — which is what lets AdSense verify the subdomain under the
  // nicxon.tech account without touching the site's "no third-party scripts"
  // posture.
  adsenseClient: 'ca-pub-5866794555885279',
  // Master switch for live ad serving. Flipping this to `true` is the ONLY code
  // change needed to go live, BUT do all of the following in the same commit or
  // the site's own privacy copy becomes untrue:
  //   1. Confirm the `nicxon.tech` site shows "Ready" in AdSense (not "Getting
  //      ready") AND the payments/identity "Verify" banner is cleared.
  //   2. Fill in real ad unit IDs below (create the units in AdSense →
  //      Ads → By ad unit; use an "In-article" unit for `slotInArticle`).
  //   3. Hand-edit the two static files that make absolute privacy claims:
  //      public/.well-known/ai.txt  (the "no analytics, no cookies, no
  //      third-party scripts" line) and public/llms.txt (the "no tracking, no
  //      cookies" line). The Astro pages (/privacy/, /about/, homepage badge)
  //      switch their wording off this flag automatically.
  //   4. Keep the plan in view: the cluster plan says hold ads until the site
  //      is doing ~30–50k monthly sessions. This flag existing does not mean
  //      it's time to flip it.
  adsenseEnabled: false,
  // Ad unit slot IDs (the numeric `data-ad-slot` value from AdSense). Empty
  // until the units are created. `adsenseEnabled` has no effect while these
  // are blank — AdSlot falls back to the reserved-space placeholder.
  ads: {
    // In-article unit shown once per tool page, after the written explainer.
    slotInArticle: '',
    // Responsive display unit shown once on the homepage, below the tool grid.
    slotHome: '',
  },
} as const;
