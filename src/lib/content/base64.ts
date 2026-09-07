import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Base64 encoder & decoder',
  h1: 'Base64 encoder and decoder',
  blurb:
    'Encode UTF-8 text or any file to Base64 (standard or URL-safe), and decode a Base64 string back to text or a downloadable file. Runs in your browser; no upload.',
  howto: [
    {
      name: 'Pick encode or decode',
      text: 'Set Mode to Encode to produce Base64, or Decode to read Base64 back.',
    },
    {
      name: 'Provide input',
      text: 'Type or paste text into the box, or choose a file to encode. Files are read locally.',
    },
    {
      name: 'Choose the alphabet',
      text: 'Leave standard Base64 for most uses, or tick URL-safe for tokens that travel in a URL or filename.',
    },
    {
      name: 'Read the output',
      text: 'Copy the encoded string, or for a decoded binary result use the download button.',
    },
  ],
  faq: [
    {
      q: 'What is the difference between Base64 and Base64URL?',
      a: 'Standard Base64 uses <code>+</code>, <code>/</code>, and <code>=</code> padding. Those three characters have special meaning in URLs and filenames, so Base64URL replaces <code>+</code> with <code>-</code>, <code>/</code> with <code>_</code>, and usually drops the <code>=</code> padding. The decoded bytes are identical; only the text representation differs. JWTs use Base64URL.',
    },
    {
      q: 'Why did decoding produce garbled characters?',
      a: 'The Base64 decoded fine, but the resulting bytes are not UTF-8 text — they might be an image, a gzip stream, or text in another encoding. This tool detects that and offers a download instead. Garbled output specifically means the bytes were forced through a UTF-8 decoder that couldn’t make sense of them.',
    },
    {
      q: 'Is Base64 encryption? Is it safe to put a password in it?',
      a: 'No. Base64 is a reversible encoding with no key. Anyone can decode it instantly. It exists to carry binary data through text-only channels (email, JSON, URLs), not to protect anything. Never treat a Base64 string as a secret in itself.',
    },
    {
      q: 'The encoded output is bigger than my input — is that expected?',
      a: 'Yes. Base64 represents every 3 bytes as 4 ASCII characters, so output is about 33% larger than input, plus padding and any line breaks. This is the cost of using only printable characters.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  Base64 decoding converts a text representation back into its original
  bytes. For a JWT, decode the first two dot-separated segments as Base64URL
  to read the JSON header and payload; the third segment is binary signature
  data and decoding it does not verify the token.
</p>
<p>
  Base64 maps arbitrary bytes onto 64 printable ASCII characters so binary
  data can pass through systems that only handle text. This tool encodes
  UTF-8 text or any file you select, and decodes a Base64 string back to
  text — or, when the bytes aren't valid text, to a downloadable file. It
  supports both the standard alphabet and the URL-safe variant, and it
  tolerates missing padding and embedded whitespace on decode.
</p>
<p>
  The standard alphabet and padding rules come from
  <a href="https://www.rfc-editor.org/rfc/rfc4648#section-4">RFC 4648 section 4</a>;
  Base64URL is specified in
  <a href="https://www.rfc-editor.org/rfc/rfc4648#section-5">section 5</a>.
</p>
<p>
  File encoding happens with the <code>File</code> and <code>FileReader</code>
  APIs in your browser. The bytes are never uploaded, so encoding a
  certificate, a private key, or a document to embed in a config file is
  safe to do here.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Embedding a small image or font in a CSS <code>data:</code> URI or an HTML page.</li>
  <li>Putting a binary file into a JSON or YAML field that only accepts strings.</li>
  <li>Decoding the <code>Authorization: Basic</code> header value to see the username and password it carries.</li>
  <li>Inspecting the payload of a Base64URL token by hand.</li>
  <li>Preparing a Kubernetes <code>Secret</code>, whose values are Base64-encoded.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Encode the text <code>user:pa55</code> with the standard alphabet:</p>
<pre>dXNlcjpwYTU1</pre>
<p>
  That is exactly what sits after <code>Basic </code> in an HTTP
  <code>Authorization</code> header. Switch Mode to Decode, paste
  <code>dXNlcjpwYTU1</code>, and you get <code>user:pa55</code> back —
  demonstrating that Basic auth offers no confidentiality without HTTPS.
</p>
<p>
  Now tick <em>URL-safe</em> and encode the bytes <code>0xFB 0xFF</code>
  (paste them as text won't work; use a 2-byte file). Standard Base64 gives
  <code>+/8=</code>; URL-safe gives <code>-_8</code> — same bytes, different
  characters, no padding.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Not a cipher.</strong> Base64 provides zero secrecy. Encode-then-encrypt, never encode-instead-of-encrypt.</li>
  <li><strong>Text mode assumes UTF-8.</strong> Pasting text in another encoding and encoding it will produce UTF-8 bytes, which may not match what another system expects.</li>
  <li><strong>Whitespace on decode is ignored,</strong> which is lenient. A stricter decoder elsewhere may reject the same input if it contains newlines.</li>
  <li><strong>Large files</strong> are held entirely in memory as a string during encoding; multi-hundred-megabyte files can exhaust the tab.</li>
  <li><strong>MIME line wrapping</strong> (76-character lines) is not added. If a legacy system needs wrapped output, wrap it after copying.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
