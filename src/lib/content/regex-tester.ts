import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Regex tester',
  h1: 'Regex tester',
  blurb:
    'Test a JavaScript regular expression against sample text and inspect every match and capture group.',
  howto: [
    { name: 'Enter a pattern', text: 'Type the regular expression body — no surrounding slashes. Backslashes are literal here (write \\d, not \\\\d).' },
    { name: 'Set flags', text: 'Toggle g, i, m, s, u, and y as checkboxes. g is on by default so you see every match.' },
    { name: 'Paste test text', text: 'Put the sample string in the text box. Matches highlight as you type.' },
    { name: 'Inspect the groups', text: 'The table lists each match with its start index and every numbered and named capture group.' },
  ],
  faq: [
    {
      q: "Whose regex flavour is this?",
      a: "JavaScript's (ECMAScript). It is close to PCRE for everyday patterns but differs in details: no possessive quantifiers, no recursion, different Unicode property syntax, lookbehind is supported in modern engines, and named groups use <code>(?&lt;name&gt;...)</code>. A pattern copied from a Python or PHP codebase may need small changes.",
    },
    {
      q: 'My pattern with an empty match hangs or floods with matches.',
      a: "A pattern that can match an empty string (for example <code>a*</code>) will match at every position. This tool advances past zero-length matches and caps the loop, but the result is usually not what you want — anchor the pattern or require at least one character (<code>a+</code>).",
    },
    {
      q: 'Why does group 2 show "undefined"?',
      a: "That capture group did not participate in the match — commonly because it was inside an alternation (<code>(a)|(b)</code>) and the other branch matched, or inside an optional group that was skipped. Undefined is different from an empty string match; the tool distinguishes them.",
    },
    {
      q: 'Is there a catastrophic-backtracking risk?',
      a: 'Yes, in any regex engine. Nested quantifiers over overlapping character classes (the classic <code>(a+)+$</code> against a long non-matching string) can take exponential time. Testing here runs on your machine, so a bad pattern freezes your tab rather than a server, but the lesson transfers: restructure the pattern or add anchors.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  This compiles your pattern into a JavaScript <code>RegExp</code> with the
  flags you choose and runs it against the test string. Every match is
  highlighted in place, and a table breaks each match down into its overall
  text, its start offset, and the contents of every capture group — numbered
  groups and <code>(?&lt;name&gt;…)</code> named groups alike. Invalid
  patterns report the engine's own syntax error.
</p>
<p>
  There is no backend. The regex and the text never leave the page, so you
  can test against real log lines or user data.
</p>
`.trim(),
    },
    {
      heading: 'Flags, briefly',
      html: `
<ul>
  <li><strong>g</strong> — find all matches, not just the first.</li>
  <li><strong>i</strong> — case-insensitive.</li>
  <li><strong>m</strong> — <code>^</code> and <code>$</code> match at line breaks, not just string start/end.</li>
  <li><strong>s</strong> — <code>.</code> also matches newline characters.</li>
  <li><strong>u</strong> — treat the pattern as Unicode; needed for <code>\\p{...}</code> property escapes and correct handling of astral characters.</li>
  <li><strong>y</strong> — sticky; matches only at <code>lastIndex</code>, useful for tokenisers.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Pattern (the default), with the <code>g</code> flag:</p>
<pre>(\\w+)@(\\w+)\\.(\\w{2,})</pre>
<p>Test string:</p>
<pre>Contact ada@example.com or grace@dev.io for access.</pre>
<p>
  Two matches. For <code>ada@example.com</code> the groups are
  <code>1: ada</code>, <code>2: example</code>, <code>3: com</code>; for
  <code>grace@dev.io</code> they are <code>grace</code>, <code>dev</code>,
  <code>io</code>. Add the <code>i</code> flag and an address with capital
  letters would also match. Give the groups names:
</p>
<pre>(?&lt;user&gt;\\w+)@(?&lt;host&gt;\\w+)\\.(?&lt;tld&gt;\\w{2,})</pre>
<p>
  and the table shows <code>group &lt;user&gt;</code>,
  <code>group &lt;host&gt;</code>, and <code>group &lt;tld&gt;</code>
  alongside the numbered ones.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>ECMAScript semantics.</strong> Patterns from other languages may need adjustment.</li>
  <li><strong>Backslashes are literal in the input box.</strong> Enter <code>\d</code>, not the doubled <code>\\d</code> you'd write inside a JavaScript string literal.</li>
  <li><strong>Empty-match patterns</strong> match everywhere; anchor or require a character.</li>
  <li><strong>Catastrophic backtracking</strong> can freeze the tab. Avoid nested quantifiers over overlapping classes.</li>
  <li><strong>The <code>g</code> flag changes <code>exec</code> behaviour</strong> — the tool manages <code>lastIndex</code> for you, but remember that in your own code a shared <code>/g</code> regex is stateful.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
