import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'JSON ↔ YAML converter',
  h1: 'JSON ↔ YAML converter',
  blurb:
    'Convert between JSON and YAML in either direction, preserving types and key order.',
  howto: [
    { name: 'Paste JSON or YAML', text: 'Paste either format into the input box. The direction is auto-detected from the first non-whitespace character.' },
    { name: 'Confirm the direction', text: 'If auto-detection is wrong, set the Direction dropdown to JSON → YAML or YAML → JSON explicitly.' },
    { name: 'Adjust output options', text: 'For YAML → JSON, choose an indent width or minify. YAML output uses a fixed 2-space indent.' },
    { name: 'Copy the result', text: 'Copy the converted output, or click "Use output as input" to round-trip and check nothing was lost.' },
  ],
  faq: [
    {
      q: 'Why did my YAML comments disappear?',
      a: 'YAML comments are not part of the parsed data model — they exist only in the source text. Any converter that goes YAML → data → JSON or YAML → data → YAML drops them. If comments matter, keep the original file and treat the converted version as generated.',
    },
    {
      q: 'My string "yes" / "no" / "on" turned into true / false.',
      a: 'That is the YAML 1.1 boolean rule, which treats <code>yes</code>, <code>no</code>, <code>on</code>, <code>off</code>, and <code>y</code>/<code>n</code> as booleans. This tool loads YAML with the JSON-compatible schema to reduce that surprise, but if you are reading YAML produced elsewhere, quote those values (<code>"yes"</code>) to keep them as strings.',
    },
    {
      q: 'Numbers like 007 or 1.10 came back different.',
      a: 'YAML and JSON both parse <code>007</code> as the integer 7 and <code>1.10</code> as the number 1.1 — the leading and trailing zeros are not preserved because they carry no numeric meaning. Values where the exact text matters (version strings, zip codes, phone numbers) must be quoted so they stay strings.',
    },
    {
      q: 'Can it handle YAML anchors and aliases?',
      a: 'On input, yes — anchors (<code>&amp;name</code>) and aliases (<code>*name</code>) are resolved and the referenced data is expanded inline in the JSON output. On output, this tool does not emit anchors; repeated structures are written out in full.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  This converter parses one format into an in-memory data structure and
  serializes it as the other. JSON is parsed with the native
  <code>JSON.parse</code>; YAML is parsed with
  <a href="https://github.com/nodeca/js-yaml">js-yaml</a> using its
  JSON-compatible schema, which keeps type coercion predictable. Because both
  formats describe the same underlying model — maps, sequences, strings,
  numbers, booleans, null — the conversion is lossless for data, though
  format-only details like comments, blank lines, and quote style are not
  carried across.
</p>
<p>
  It runs entirely in your browser. Kubernetes manifests, CI pipeline
  definitions, and application config with secrets in them can be converted
  here without leaving the page.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Turning a JSON API response into YAML to paste into a config file.</li>
  <li>Converting a Docker Compose or GitHub Actions YAML file to JSON so a script can read it with a standard parser.</li>
  <li>Checking whether a hand-written YAML file parses to the structure you expect by viewing it as JSON.</li>
  <li>Normalising a YAML file's formatting by round-tripping it through the tool.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Input (JSON):</p>
<pre>{"service":"web","replicas":3,"env":[{"name":"LOG_LEVEL","value":"info"}],"tls":true}</pre>
<p>Output (YAML):</p>
<pre>service: web
replicas: 3
env:
  - name: LOG_LEVEL
    value: info
tls: true</pre>
<p>
  Converting that YAML back to JSON with 2-space indent returns the original
  object exactly. Now change <code>value: info</code> to
  <code>value: yes</code> in the YAML and convert to JSON: you get
  <code>"value": true</code>, because bare <code>yes</code> is a YAML boolean.
  Quote it as <code>value: "yes"</code> and it stays the string
  <code>"yes"</code>.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Comments and layout are not preserved</strong> in either direction.</li>
  <li><strong>YAML-only types</strong> such as <code>!!timestamp</code>, <code>!!binary</code>, and custom tags are not represented in JSON and will error or be stringified.</li>
  <li><strong>Multi-document YAML</strong> (files separated by <code>---</code>) is not supported; convert one document at a time.</li>
  <li><strong>Key order</strong> is preserved as written. JSON object keys and YAML mapping keys both keep insertion order here.</li>
  <li><strong>Very deep or very large documents</strong> are converted synchronously and will briefly block the tab.</li>
  <li>This is a syntax converter, not a schema or policy validator — it will happily convert a manifest that your cluster would reject.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
