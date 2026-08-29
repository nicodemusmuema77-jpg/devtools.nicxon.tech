import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Hash generator',
  h1: 'Hash generator',
  blurb:
    'Compute MD5, SHA-1, SHA-256, and SHA-512 digests of text or a file, with hex and Base64 output.',
  howto: [
    { name: 'Enter text or choose a file', text: 'Type or paste text, or click "Hash a file instead" to hash a file from your device.' },
    { name: 'Pick an output encoding', text: 'Lowercase hex is the default and matches most command-line tools. Uppercase hex and Base64 are also available.' },
    { name: 'Read all four digests', text: 'MD5, SHA-1, SHA-256, and SHA-512 are computed together and shown in a table.' },
    { name: 'Copy the one you need', text: 'Each row has its own copy button. Compare against a published checksum to verify a download.' },
  ],
  faq: [
    {
      q: 'Which hash should I use?',
      a: 'For integrity checks and general use, SHA-256. Use SHA-512 if a spec calls for it. MD5 and SHA-1 are here only for compatibility with old systems and published legacy checksums — do not use them where an attacker could try to engineer a collision, because practical collision attacks exist for both.',
    },
    {
      q: "My file's hash doesn't match the one on the download page.",
      a: 'Check three things: that the download completed (a truncated file hashes differently), that you are comparing the same algorithm (a SHA-256 sum won\'t match a SHA-1 sum), and that you didn\'t hash the wrong file. If the site offers a signature (<code>.asc</code>) as well as a checksum, the signature is the stronger check.',
    },
    {
      q: 'Is hashing the same as encrypting?',
      a: "No. A hash is one-way — you cannot recover the input from the digest — and has no key. Encryption is reversible with a key. Hashes are for integrity and fingerprinting; they are not a way to hide data. A short or low-entropy input can often be recovered by brute force regardless.",
    },
    {
      q: "Why is there no MD5 in the browser's built-in crypto?",
      a: "The Web Crypto API (<code>SubtleCrypto.digest</code>) deliberately omits MD5 because it is broken for security purposes. This tool computes SHA-1/256/512 with SubtleCrypto and MD5 with a small bundled JavaScript implementation, so the MD5 row is there when you genuinely need it for a legacy checksum.",
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  A cryptographic hash turns any input into a fixed-size digest. The same
  input always produces the same digest; changing a single bit changes about
  half the output bits. This tool computes four digests at once — MD5 (128
  bit), SHA-1 (160 bit), SHA-256, and SHA-512 — over UTF-8 text or the raw
  bytes of a file. SHA functions use the browser's
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest">SubtleCrypto</a>
  implementation; MD5 uses a bundled library because SubtleCrypto doesn't
  provide it.
</p>
<p>
  Files are read locally with the <code>File</code> API and never uploaded,
  so you can fingerprint a private document or a build artifact without it
  leaving your machine.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Verifying that a downloaded ISO, binary, or archive matches the checksum the publisher listed.</li>
  <li>Confirming two files are byte-for-byte identical without diffing them.</li>
  <li>Generating an <code>ETag</code>-style fingerprint or a cache key for a piece of content.</li>
  <li>Reproducing a hash that another tool or language produced, to debug a mismatch.</li>
  <li>Checking a value against a legacy system that still stores MD5 or SHA-1 digests.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Hash the text <code>hello</code> (no newline), lowercase hex:</p>
<pre>MD5      5d41402abc4b2a76b9719d911017c592
SHA-1    aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d
SHA-256  2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
SHA-512  9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043</pre>
<p>
  Run <code>printf 'hello' | sha256sum</code> on any Linux box and you get
  the same SHA-256 value — a quick way to confirm this tool and your shell
  agree. Add a trailing newline (<code>echo hello</code> instead of
  <code>printf</code>) and every digest changes completely, which shows why a
  stray newline is a common cause of "the hash doesn't match".
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>MD5 and SHA-1 are not collision-resistant.</strong> Use them only for compatibility, never to guard against a motivated attacker.</li>
  <li><strong>Text is hashed as UTF-8.</strong> A system that hashes the same characters as UTF-16 or Latin-1 will get a different digest.</li>
  <li><strong>Trailing whitespace and newlines count.</strong> They are part of the input.</li>
  <li><strong>Not a password hash.</strong> Storing user passwords needs a slow, salted function such as bcrypt, scrypt, or Argon2 — a raw SHA digest is unsuitable.</li>
  <li><strong>Large files</strong> are read into memory before hashing; extremely large files can exhaust the tab.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
