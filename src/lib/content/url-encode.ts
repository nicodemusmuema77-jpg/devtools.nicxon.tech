import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'URL encoder & decoder',
  h1: 'URL encoder and decoder',
  blurb:
    'Percent-encode or decode a full URL, a query component, or a single path segment.',
  howto: [
    { name: 'Pick encode or decode', text: 'Encode turns text into percent-escapes; Decode turns them back.' },
    { name: 'Choose the scope', text: 'Component for a single query value or path segment, Full URL to keep structural characters, or Form for application/x-www-form-urlencoded.' },
    { name: 'Paste your text', text: 'Enter the string in the input box. Conversion runs as you type.' },
    { name: 'Copy the result', text: 'Copy the output, or use "Use output as input" to reverse the operation and check it round-trips.' },
  ],
  faq: [
    {
      q: 'When do I use "Component" versus "Full URL"?',
      a: 'Use Component (<code>encodeURIComponent</code>) when the text is a single piece that goes inside a URL — one query-string value, one path segment. It escapes <code>/</code>, <code>?</code>, <code>&amp;</code>, <code>=</code>, and <code>#</code> so they can\'t be mistaken for structure. Use Full URL (<code>encodeURI</code>) only when you have a whole URL and just want to fix spaces and non-ASCII while leaving the <code>://</code>, slashes, and <code>?</code> intact.',
    },
    {
      q: 'Why is a space sometimes %20 and sometimes +?',
      a: 'In a URL path or a generic component, a space is <code>%20</code>. In <code>application/x-www-form-urlencoded</code> data — the body of a classic HTML form POST, and often the query string — a space is <code>+</code>. They are not interchangeable in every context. The Form scope here produces and reads <code>+</code>; the other scopes use <code>%20</code>.',
    },
    {
      q: 'Decoding threw "URI malformed". What does that mean?',
      a: 'The input contains a <code>%</code> that isn\'t followed by two valid hex digits, or a percent-escape that doesn\'t form a valid UTF-8 sequence. A literal percent sign in text must itself be written as <code>%25</code> before the string can be decoded.',
    },
    {
      q: 'Does it double-encode if I run encode twice?',
      a: 'Yes. Encoding <code>a b</code> gives <code>a%20b</code>; encoding that again gives <code>a%2520b</code> because the <code>%</code> is now escaped. Double-encoding is a common bug when a value passes through two layers that both encode. Decode the same number of times you encoded.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  Percent-encoding (also called URL-encoding) replaces characters that are
  unsafe or reserved in a URL with a <code>%</code> followed by their byte
  value in hexadecimal. This tool applies the three standard JavaScript
  behaviours — <code>encodeURIComponent</code>,
  <code>encodeURI</code>, and form-style encoding where space becomes
  <code>+</code> — and reverses each. Non-ASCII characters are encoded as
  their UTF-8 bytes, so <code>é</code> becomes <code>%C3%A9</code>.
</p>
<p>
  It's all client-side. You can paste a full URL with an auth token or a
  customer identifier in the query string and nothing is sent anywhere.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Building a query string by hand and needing to escape a value that contains <code>&amp;</code>, <code>=</code>, or a space.</li>
  <li>Reading a redirect URL where the <code>return_to</code> parameter is itself an encoded URL.</li>
  <li>Debugging why a link breaks — often because a value wasn't component-encoded and its <code>&amp;</code> split the query string.</li>
  <li>Decoding a copied URL so you can read the parameters, then re-encoding after editing one.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>
  You want <code>q</code> to be the search phrase
  <code>tabs &amp; spaces</code> and <code>next</code> to be the path
  <code>/settings?tab=1</code>. Component-encode each value:
</p>
<pre>tabs%20%26%20spaces
%2Fsettings%3Ftab%3D1</pre>
<p>Assemble the URL:</p>
<pre>https://example.com/search?q=tabs%20%26%20spaces&next=%2Fsettings%3Ftab%3D1</pre>
<p>
  Because the <code>&amp;</code> and <code>?</code> inside the values were
  escaped, the browser sees exactly two parameters. Feed the whole thing
  back through Decode (Component scope on just each value) to recover the
  originals. If instead you had used Full URL scope on the values, the
  <code>&amp;</code> would have stayed literal and <code>next</code> would
  have been truncated.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Scope matters.</strong> Encoding a whole URL with Component scope escapes the <code>://</code> and slashes, producing a string that is no longer a usable URL.</li>
  <li><strong>Plus vs percent-twenty.</strong> Decoding form data with the wrong scope leaves <code>+</code> signs as literal pluses or turns real pluses into spaces.</li>
  <li><strong>Reserved but not escaped.</strong> <code>encodeURI</code> leaves <code>&amp;</code>, <code>+</code>, <code>,</code>, and <code>#</code> alone by design; those still need manual attention inside a value.</li>
  <li><strong>Non-UTF-8 input.</strong> The encoders assume UTF-8. Legacy encodings like Latin-1 will produce different bytes than a system expecting them would.</li>
  <li><strong>It doesn't validate URLs.</strong> A well-encoded string can still be a nonsense URL.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
