import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'HMAC generator',
  h1: 'HMAC generator',
  blurb:
    'Compute a keyed HMAC over a message using SHA-1, SHA-256, SHA-384, or SHA-512.',
  howto: [
    { name: 'Choose the hash', text: 'SHA-256 is the usual choice. SHA-1, SHA-384, and SHA-512 are also available for matching an existing implementation.' },
    { name: 'Enter the message and key', text: 'Paste the exact message bytes and the shared secret. Set "Key encoding" if your secret is hex or Base64 rather than text.' },
    { name: 'Pick the output encoding', text: 'Hex or Base64, to match what you are comparing against.' },
    { name: 'Compare', text: 'Compute the HMAC and compare it to the value in the webhook header or API signature you are verifying.' },
  ],
  faq: [
    {
      q: 'What is the difference between a hash and an HMAC?',
      a: "A plain hash of <code>message</code> can be recomputed by anyone. An HMAC mixes a secret key into the hashing process, so only someone who holds the key can produce or check the value. That is what makes it a message authentication code: it proves both that the message wasn't altered and that it came from someone with the key.",
    },
    {
      q: "My HMAC doesn't match the webhook's signature header.",
      a: 'The usual causes: (1) hashing the wrong bytes — many providers sign the exact raw request body, so re-serialising the JSON changes it; (2) wrong key encoding — the secret might be hex or Base64, not text; (3) the provider prefixes the value (for example <code>sha256=</code>) or uses Base64 while you used hex; (4) a timestamp or other field is concatenated with the body before signing. Check the provider\'s signing recipe precisely.',
    },
    {
      q: "Why can't I just use == to compare two HMACs in my own code?",
      a: "A normal string comparison returns as soon as it finds a differing byte, which leaks timing information an attacker can use to recover the correct value byte by byte. Use a constant-time comparison function (<code>crypto.timingSafeEqual</code> in Node, <code>hmac.compare_digest</code> in Python). Comparing here in the browser for debugging is fine; the production check needs to be constant-time.",
    },
    {
      q: 'Is the secret I type sent anywhere?',
      a: "No. The key and message are passed to the browser's SubtleCrypto HMAC implementation locally. Nothing leaves the page. Still, prefer a test key over your real production secret when you can.",
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  HMAC-SHA512 generates a 512-bit message authentication code from a message
  and a secret key. Unlike a plain SHA-512 hash, only someone with the shared
  key can reproduce the tag. Choose SHA-512 in this tool when a protocol or
  existing integration specifically requires it. Use the algorithm required
  by your protocol or integration.
</p>
<p>
  This tool also computes HMAC-SHA1, HMAC-SHA256, and HMAC-SHA384 with the browser's
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/sign">SubtleCrypto</a>.
  The key can be entered as UTF-8 text, hex, or Base64, and the tag can be
  shown as hex or Base64, so you can reproduce whatever format the system
  you're integrating with uses.
</p>
<p>
  HMAC is defined by <a href="https://www.rfc-editor.org/rfc/rfc2104">RFC 2104</a>;
  the SHA-512 hash function is specified in
  <a href="https://csrc.nist.gov/pubs/fips/180-4/upd1/final">NIST FIPS 180-4</a>.
</p>
<p>
  Everything runs locally. Nothing about the key or message is transmitted.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Verifying an incoming webhook signature (Stripe, GitHub, Shopify, Slack, and many others sign their payloads with HMAC-SHA256).</li>
  <li>Signing an outgoing API request that uses a shared-secret scheme (for example AWS SigV4-style or older HMAC auth).</li>
  <li>Generating a tamper-evident token or a signed URL parameter.</li>
  <li>Debugging a signature mismatch by isolating which input — body, key encoding, output encoding — is wrong.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>
  Message <code>id=42&amp;amount=1000</code>, key <code>topsecret</code> (as
  UTF-8 text), HMAC-SHA256, hex output:
</p>
<pre>641bedff29f7168bc87504b5927bf20598fcf9cd5a4f5022b8317310f0de54a9</pre>
<p>
  Switch the output to Base64 and the same 32 bytes become
  <code>ZBvt/yn3FovIdQS1knvyBZj8+c1aT1AiuDFzEPDeVKk=</code> — this is exactly
  the choice that trips people up when a provider's header is Base64 but
  their example code prints hex. Change the
  key encoding to "Hex" without changing the key text and the tool rejects it:
  after non-hex characters are removed, an odd number of digits remains.
  Reproduce the provider's documented
  example first; once that matches, your real payload will too.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Sign the exact bytes.</strong> For webhooks, that usually means the raw request body before any JSON parsing or reformatting.</li>
  <li><strong>Key encoding is not cosmetic.</strong> The same characters interpreted as text, hex, or Base64 are three different keys.</li>
  <li><strong>Output encoding must match</strong> the value you compare against, including any provider prefix like <code>sha256=</code>.</li>
  <li><strong>Production comparisons must be constant-time.</strong> Don't ship a plain <code>===</code> check.</li>
  <li><strong>HMAC-SHA1</strong> is still cryptographically acceptable for HMAC use, but choose SHA-256 for anything new unless a spec forces SHA-1.</li>
  <li><strong>This is authentication, not encryption.</strong> The message is not hidden; HMAC only detects tampering and proves origin.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
