import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Text diff',
  h1: 'Text diff',
  blurb:
    'Compare two blocks of text and see additions and deletions highlighted at the word level.',
  howto: [
    { name: 'Paste both versions', text: 'Put the original on the left and the changed text on the right.' },
    { name: 'Choose granularity', text: 'Word for prose, Line for code or config, Character for small precise edits.' },
    { name: 'Set the ignore options', text: 'Optionally ignore case, or ignore leading and trailing whitespace, to hide changes you do not care about.' },
    { name: 'Read the inline diff', text: 'Deletions are struck through in red, insertions are highlighted in green, unchanged text is left plain.' },
  ],
  faq: [
    {
      q: 'Word, line, or character — which should I pick?',
      a: 'Line for source code, config files, and anything where a line is the unit of meaning. Word for paragraphs of prose, where line-level diffing would mark a whole rewrapped paragraph as changed. Character for spotting a single transposed letter or a changed digit in an otherwise identical string.',
    },
    {
      q: 'Two visually identical texts show as different.',
      a: 'Almost always an invisible character: trailing spaces, a tab vs spaces, Windows <code>\\r\\n</code> vs Unix <code>\\n</code> line endings, a non-breaking space pasted from a web page, or a Unicode look-alike. Try Line mode with "ignore leading/trailing whitespace", and if it still differs, use Character mode to find the exact spot.',
    },
    {
      q: 'Is this a real merge tool?',
      a: 'No. It shows what changed between two texts; it does not do three-way merges, conflict resolution, or produce a patch file. It is for eyeballing differences — comparing two API responses, two versions of a message, a config before and after an edit.',
    },
    {
      q: 'Does the diff match what git would show?',
      a: 'The set of changed regions is usually the same, but the presentation differs. Git shows whole changed lines with <code>+</code>/<code>-</code> prefixes; this tool shows changes inline, and in Word or Character mode it highlights sub-line edits that a default <code>git diff</code> would show as a full line replacement.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  This computes the difference between two blocks of text and renders it
  inline: removed spans struck through, added spans highlighted, everything
  else untouched. It uses <a href="https://github.com/kpdecker/jsdiff">jsdiff</a>,
  which implements the standard Myers diff algorithm, at three
  granularities — whole lines, whole words (keeping whitespace), or
  individual characters. Options let you fold away case-only and
  surrounding-whitespace-only differences.
</p>
<p>
  It runs in your browser. Two drafts of a contract clause, two versions of a
  log, or a config diff with credentials in it can all be compared without
  anything being sent anywhere.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Comparing two API responses to see exactly which field changed.</li>
  <li>Checking what an automated formatter or a find-and-replace actually altered.</li>
  <li>Reviewing an edit to a piece of copy, an email, or documentation.</li>
  <li>Spotting the one character that differs between a working and a broken config value.</li>
  <li>Diffing text you can't paste into a hosted tool for confidentiality reasons.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Left:</p>
<pre>The quick brown fox jumps over the lazy dog.</pre>
<p>Right:</p>
<pre>The quick red fox leaps over the lazy dog!</pre>
<p>
  In <strong>Word</strong> mode the diff reads: "The quick
  <del>brown</del><ins>red</ins> fox <del>jumps</del><ins>leaps</ins> over
  the lazy dog<del>.</del><ins>!</ins>" — three small changes, each shown
  exactly where it happens. Switch to <strong>Line</strong> mode and, because
  the single line changed at all, the whole line is marked removed and the
  whole new line added — more faithful to how a line-oriented tool sees it,
  less useful for reading. <strong>Character</strong> mode would additionally
  show that <code>jumps</code> → <code>leaps</code> keeps the <code>s</code>
  at the end.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Not a merge or patch tool.</strong> No three-way merge, no conflict markers, no unified-diff export.</li>
  <li><strong>Large inputs.</strong> Character-mode diffing of very large texts is O(n·d) and can be slow; drop to Word or Line mode.</li>
  <li><strong>Whitespace and line endings</strong> are real differences unless you enable the ignore option. Mixed <code>\r\n</code>/<code>\n</code> is a frequent false positive.</li>
  <li><strong>Moved blocks</strong> show as a deletion in one place and an insertion in another; the tool doesn't detect that a paragraph was relocated.</li>
  <li><strong>Unicode.</strong> Combining characters and emoji sequences may split in Character mode in ways that look odd; Word mode is safer for those.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
