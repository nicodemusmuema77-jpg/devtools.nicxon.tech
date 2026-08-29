import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'CSV ↔ JSON converter',
  h1: 'CSV ↔ JSON converter',
  blurb:
    'Turn CSV into an array of objects and back, with delimiter and header control.',
  howto: [
    { name: 'Choose a direction', text: 'CSV → JSON to parse a spreadsheet export, or JSON → CSV to flatten an array of records.' },
    { name: 'Set the delimiter', text: 'Leave it on Auto for most files, or pick comma, semicolon, tab, or pipe if auto-detection guesses wrong.' },
    { name: 'Set header and typing options', text: 'For CSV → JSON, decide whether the first row is a header and whether numbers and booleans should be inferred.' },
    { name: 'Read and copy', text: 'The converted output appears on the right with a row count and the detected delimiter. Copy it out.' },
  ],
  faq: [
    {
      q: 'Why are my leading zeros gone (007 became 7)?',
      a: 'That happens when "Infer numbers &amp; booleans" is on: <code>007</code> is read as the number 7. Zip codes, product codes, and phone numbers should stay text — turn that option off, or the value will lose its formatting. With inference off, every field is kept as a string.',
    },
    {
      q: 'My file has commas inside quoted fields and the columns are misaligned.',
      a: 'A properly quoted CSV (<code>"Smith, John",42</code>) parses correctly here. Misalignment usually means the quoting is inconsistent — an unescaped quote inside a field, or a mix of quoted and unquoted rows. The error message names the row number; check that row for a stray <code>"</code>.',
    },
    {
      q: 'JSON → CSV produced [object Object] in a cell.',
      a: 'CSV is flat: one value per cell. If a record contains a nested object or array, there is no correct way to put it in a single cell, so it is stringified. Flatten nested fields first (for example <code>address.city</code> as its own column) before converting.',
    },
    {
      q: 'Which line endings and encoding does the output use?',
      a: 'Output CSV uses <code>\\r\\n</code> line endings, which is what the CSV specification (RFC 4180) and Excel expect. Text is UTF-8. If a downstream tool needs <code>\\n</code> only, convert the line endings after copying.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  CSV → JSON reads delimited text and produces either an array of objects
  (when the first row is a header) or an array of arrays (when it isn't).
  JSON → CSV takes an array and writes one row per element, with a header row
  derived from the union of all object keys. Parsing and serialization are
  handled by <a href="https://www.papaparse.com/">PapaParse</a>, which
  implements RFC 4180 quoting rules and handles quoted newlines, escaped
  quotes, and ragged rows.
</p>
<p>
  Everything runs in your browser, so a customer export, a finance report, or
  a user list can be reshaped here without uploading it anywhere.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Turning a spreadsheet export into JSON to seed a database or a test fixture.</li>
  <li>Converting an API's JSON array into CSV to open in a spreadsheet or hand to a non-technical colleague.</li>
  <li>Inspecting exactly how a CSV parses — where the column breaks land, what types are inferred — before writing code against it.</li>
  <li>Changing the delimiter of a file (for example semicolon-separated European CSV to comma-separated).</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Input CSV, with "First row is header" and "Infer numbers &amp; booleans" both on:</p>
<pre>sku,name,price,in_stock
A-100,Widget,9.99,true
A-101,Gadget,14.5,false</pre>
<p>Output JSON:</p>
<pre>[
  { "sku": "A-100", "name": "Widget", "price": 9.99, "in_stock": true },
  { "sku": "A-101", "name": "Gadget", "price": 14.5, "in_stock": false }
]</pre>
<p>
  Note that <code>sku</code> stays a string because it isn't numeric, while
  <code>price</code> becomes a number and <code>in_stock</code> becomes a
  boolean. Convert that JSON back with direction JSON → CSV and you get the
  original file, with a <code>\r\n</code> after each row.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Type inference is heuristic.</strong> It's convenient but lossy — turn it off whenever the exact text of a field matters.</li>
  <li><strong>Nested data doesn't survive JSON → CSV.</strong> Flatten objects and arrays into scalar columns first.</li>
  <li><strong>Inconsistent columns.</strong> If some rows have more fields than the header, the extras land under numeric keys; if fewer, missing keys are empty strings.</li>
  <li><strong>Big files.</strong> Parsing is done in one pass in memory. Multi-hundred-megabyte files may exhaust the tab's memory.</li>
  <li><strong>Excel quirks.</strong> A leading <code>=</code> in a cell is data here, not a formula; a UTF-8 BOM at the start of the file is stripped on parse.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
