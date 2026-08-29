import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'JSON formatter & validator',
  h1: 'JSON formatter and validator',
  blurb:
    'Pretty-print or minify JSON and get the exact line and column of any syntax error.',
  howto: [
    { name: 'Paste your JSON', text: 'Paste or type JSON into the input box. Formatting runs as you type.' },
    { name: 'Choose an indent', text: 'Pick 2 spaces, 4 spaces, a tab, or Minify to strip all whitespace.' },
    { name: 'Read the result', text: 'The formatted JSON appears on the right with a byte count, or an error message with the exact line and column if the JSON is invalid.' },
    { name: 'Copy or fix', text: 'Copy the output, or jump to the reported line and column to fix the syntax error.' },
  ],
  faq: [
    {
      q: 'Why does it say “Unexpected token” with a line and column?',
      a: 'That is a JSON syntax error at that position. The most common causes are a trailing comma after the last item in an object or array, a single quote used instead of a double quote, an unquoted key, or a missing comma between two items. Go to the reported line and column and check the character just before it.',
    },
    {
      q: 'It rejects my JSON that has comments — is that a bug?',
      a: 'No. The JSON specification does not allow comments, and this tool validates strict JSON. Files like <code>tsconfig.json</code> are actually JSONC (JSON with Comments), which is a different format. Strip <code>//</code> and <code>/* */</code> comments before formatting, or use a JSON5/JSONC-aware editor.',
    },
    {
      q: 'Are my numbers safe from being changed?',
      a: 'Large integers can lose precision. <code>JSON.parse</code> reads numbers into IEEE-754 doubles, so any integer above 2^53 (for example a Twitter-style 64-bit ID) is rounded. If you see a number ending in unexpected zeros, that value should be transported as a string.',
    },
    {
      q: 'Does “Sort keys” change the meaning of my JSON?',
      a: 'For most consumers, no — object member order is not significant in JSON. It can matter if a downstream system does a naive string comparison of serialized objects, or signs the raw bytes. Sort keys is useful precisely for making two objects comparable, but do not apply it to a payload whose signature was computed over a specific byte sequence.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  This tool parses JSON and re-serializes it with consistent indentation, or
  collapses it to a single line. Parsing uses the browser's native
  <code>JSON.parse</code>, so "valid here" means "valid to every standards-
  compliant JSON parser". If parsing fails, the error is translated from a
  raw character offset into a <strong>line and column</strong> so you can
  find the problem without counting characters. An optional pass sorts object
  keys recursively, which is handy when you want to diff two documents that
  contain the same data in a different order.
</p>
<p>
  Everything runs in your browser. A 4,000-line configuration file, an API
  response with customer records, or a service-account key can be pasted here
  without any of it being transmitted — there is no server to transmit it to.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Making a minified API response readable while debugging.</li>
  <li>Pretty-printing a JSON string that was logged on one line.</li>
  <li>Checking whether a hand-edited config file is still valid before you deploy it.</li>
  <li>Minifying a JSON fixture to embed it in a source file or a URL.</li>
  <li>Normalising key order so <code>git diff</code> on two JSON files shows only real changes.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Paste this (note the trailing comma):</p>
<pre>{"service":"auth","retries":3,"hosts":["a","b",],"debug":false}</pre>
<p>
  The tool reports: <code>Unexpected token ] — line 1, column 44</code>.
  Column 44 is the <code>]</code>; the character before it is a comma with no
  value after it. Remove the comma:
</p>
<pre>{"service":"auth","retries":3,"hosts":["a","b"],"debug":false}</pre>
<p>With indent set to 2 spaces, the output becomes:</p>
<pre>{
  "service": "auth",
  "retries": 3,
  "hosts": [
    "a",
    "b"
  ],
  "debug": false
}</pre>
<p>
  Switching indent to <em>Minify</em> returns the compact form, now with the
  comma fixed, at 60 bytes.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Strict JSON only.</strong> No comments, no trailing commas, no single quotes, no unquoted keys, no <code>NaN</code> or <code>Infinity</code>. Those are JSON5 or JavaScript object literals, not JSON.</li>
  <li><strong>Number precision.</strong> Integers beyond 2^53 and high-precision decimals are rounded to the nearest double on parse. Carry those as strings.</li>
  <li><strong>Key order.</strong> Re-serialization preserves insertion order unless you enable "Sort keys". Duplicate keys in the input are collapsed to the last value, per <code>JSON.parse</code> behaviour.</li>
  <li><strong>Very large documents.</strong> Formatting is synchronous. Tens of megabytes of JSON will briefly block the tab while it parses.</li>
  <li><strong>Not a schema validator.</strong> This checks syntax, not whether your document matches an expected shape. Use a JSON Schema validator for that.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
