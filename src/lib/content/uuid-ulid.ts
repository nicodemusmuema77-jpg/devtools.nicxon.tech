import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'UUID & ULID generator',
  h1: 'UUID and ULID generator',
  blurb:
    'Generate cryptographically random UUID v4 values and lexicographically sortable ULIDs in bulk.',
  howto: [
    { name: 'Choose UUID v4 or ULID', text: 'UUID v4 for a standard random identifier; ULID for one that also sorts by creation time.' },
    { name: 'Set the count', text: 'Enter how many you need, from 1 to 1000.' },
    { name: 'Apply formatting (UUID only)', text: 'Optionally uppercase, remove dashes, or wrap each value in braces.' },
    { name: 'Generate and copy', text: 'Click Generate, then "Copy all" to copy the whole list, one per line.' },
  ],
  faq: [
    {
      q: 'Are these safe to use as unguessable tokens?',
      a: "UUID v4 has 122 random bits from the browser's cryptographic RNG (<code>crypto.randomUUID</code>), so it is effectively unguessable and fine as an opaque identifier. It is not a substitute for a real secret with rotation and revocation, but as a hard-to-enumerate key it is solid. ULID's random section has 80 bits, which is strong but lower; its timestamp portion is not secret at all.",
    },
    {
      q: 'Why would I choose ULID over UUID?',
      a: 'A ULID starts with a 48-bit millisecond timestamp, so lexical sort order matches creation order. That makes ULIDs pleasant as primary keys: inserts stay roughly sequential (kinder to B-tree indexes than fully random UUIDs) and you can eyeball which record is newer. The trade-off is that a ULID leaks its creation time.',
    },
    {
      q: 'Will I ever get a duplicate?',
      a: "For UUID v4 the collision probability is negligible for any realistic volume — you would need on the order of a billion billion values before it becomes a practical concern. For ULIDs generated here, two created in the same millisecond are independent random values, so a collision needs an 80-bit clash within that millisecond, which is also negligible. This tool does not implement ULID monotonic mode, so same-millisecond ULIDs are not guaranteed to sort in generation order relative to each other.",
    },
    {
      q: 'Which UUID version is this, and do you support v1 or v7?',
      a: 'This generates version 4 (random). v1 embeds a MAC address and timestamp and is rarely wanted today. v7 is the newer time-ordered UUID that serves the same purpose as ULID; it is not generated here yet, but a ULID covers the same need with a shorter, case-insensitive string.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  This generates identifiers in bulk using the browser's cryptographically
  secure random number generator. <strong>UUID v4</strong> is the familiar
  <code>xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</code> form defined by RFC 4122,
  with 122 bits of randomness. <strong>ULID</strong> is a 26-character
  Crockford-Base32 string: a 48-bit millisecond timestamp followed by 80
  random bits, designed so that sorting the strings sorts by time.
</p>
<p>
  Generation is entirely local — <code>crypto.randomUUID()</code> and
  <code>crypto.getRandomValues()</code> — so nothing is fetched and no two
  users can receive the same value from a shared server.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Seeding test data or fixtures that need realistic-looking IDs.</li>
  <li>Creating a correlation ID for a log trace or a request you're debugging.</li>
  <li>Generating primary keys for a migration or a one-off script.</li>
  <li>Producing an idempotency key for an API call.</li>
  <li>Filling in a config value that expects a UUID (a client ID, a namespace).</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Generate 3 UUID v4 values:</p>
<pre>b1e7c0a2-4f3d-4a6b-9c21-7d8e5f0a1b2c
0f9a8b7c-1d2e-4f30-8a1b-2c3d4e5f6071
7c6b5a49-3827-4160-95a4-b3c2d1e0f9a8</pre>
<p>
  Tick "Remove dashes" and "Uppercase" and the first becomes
  <code>B1E7C0A24F3D4A6B9C217D8E5F0A1B2C</code> — the compact form some
  systems store. Switch to ULID and generate 3:
</p>
<pre>01J9Z8QK3M4N5P6Q7R8S9T0V1W
01J9Z8QK3M7X8Y9Z0A1B2C3D4E
01J9Z8QK3MF5G6H7J8K9M0N1P2</pre>
<p>
  All three share the same leading characters because they were created in
  the same millisecond; the tails differ. Sort them as plain strings and
  they stay in a sensible order — that's the property a random UUID doesn't
  give you.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>ULIDs reveal creation time.</strong> Don't use them where that timing is sensitive.</li>
  <li><strong>No monotonic ULID mode.</strong> ULIDs generated within the same millisecond are not guaranteed to sort in creation order relative to each other.</li>
  <li><strong>UUID formatting is presentation only.</strong> Removing dashes or uppercasing doesn't change the underlying value, but some parsers are strict about the canonical lowercase, dashed form.</li>
  <li><strong>Not sequential integers.</strong> If a system expects an auto-incrementing numeric ID, a UUID or ULID won't fit.</li>
  <li><strong>Case sensitivity.</strong> UUIDs are conventionally lowercase; ULIDs are uppercase Base32 and exclude the letters I, L, O, and U to avoid ambiguity.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
