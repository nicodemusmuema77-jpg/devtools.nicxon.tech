import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Unix timestamp converter',
  h1: 'Unix timestamp converter',
  blurb:
    'Convert Unix seconds or milliseconds to a human date in any time zone, and back.',
  howto: [
    { name: 'Enter a timestamp or a date', text: 'Type a Unix number in the left box, or a date string in the right box. The other side updates.' },
    { name: 'Set the time zone', text: 'Pick the IANA zone the date should be read in or displayed in. UTC is the default.' },
    { name: 'Read every representation', text: 'The table shows Unix seconds and milliseconds, ISO 8601 UTC, the local time in your zone, an RFC string, and a relative phrase.' },
    { name: 'Copy the ISO value', text: 'Use the copy button for the ISO 8601 string, which is the safest format to store or transmit.' },
  ],
  faq: [
    {
      q: 'Is my number in seconds or milliseconds?',
      a: 'This tool guesses by length: about 10 digits is seconds, about 13 is milliseconds, about 16 is microseconds. A 10-digit value lands in 2001–2286; a 13-digit value that you treat as seconds would land tens of thousands of years in the future, which is the tell. If your number is near a boundary, set it explicitly by adding or removing three zeros.',
    },
    {
      q: 'Why does the same timestamp show a different date for someone else?',
      a: 'A Unix timestamp is an absolute instant — it has no time zone. The <em>calendar date</em> it corresponds to depends on the zone you view it in. 1700000000 is 2023-11-14 22:13:20 in UTC, but 2023-11-15 in Nairobi and still 2023-11-14 in New York. Always record which zone a displayed date was in.',
    },
    {
      q: 'I entered "2023-11-14 22:13" and got an unexpected instant.',
      a: 'A date string with no offset is ambiguous. This tool resolves it in the zone you selected. If you paste a string that <em>does</em> carry an offset or a trailing Z, that wins and the zone selector only affects the display. Mixing the two is the usual cause of a one-to-twelve-hour error.',
    },
    {
      q: 'Does it handle dates before 1970 or leap seconds?',
      a: 'Negative timestamps (before 1970) work. Leap seconds do not exist in Unix time — the count is defined as seconds since the epoch ignoring leap seconds, so 23:59:60 UTC on a leap-second day is not representable, same as in every mainstream language runtime.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  Unix time counts the seconds (or milliseconds) since
  1970-01-01T00:00:00Z. This tool converts a Unix number to a full set of
  readable forms, and parses a calendar date back into Unix seconds and
  milliseconds. Time-zone maths uses the browser's
  <code>Intl.DateTimeFormat</code> with the IANA database, so historical
  offset changes and daylight-saving rules for the selected zone are applied
  correctly.
</p>
<p>
  No network calls — the conversion and the zone data both come from your
  browser.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Making sense of a timestamp in a log line, a database row, or a JWT's <code>exp</code> claim.</li>
  <li>Producing a Unix value to paste into a query or a config that expects one.</li>
  <li>Checking what "now" is in epoch form for a quick test.</li>
  <li>Working out whether an <code>iat</code>/<code>exp</code> pair is minutes or hours apart.</li>
  <li>Converting a meeting time in one zone to UTC for a cron schedule.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>Enter <code>1700000000</code> with the zone set to UTC:</p>
<pre>Unix seconds        1700000000
Unix milliseconds   1700000000000
ISO 8601 (UTC)      2023-11-14T22:13:20.000Z
Local to UTC        Tuesday, 14 November 2023 at 22:13:20 UTC
RFC / UTC string    Tue, 14 Nov 2023 22:13:20 GMT
Relative            (depends on today)</pre>
<p>
  Switch the zone to <code>Africa/Nairobi</code> and the "Local" row becomes
  <code>15 November 2023 at 01:13:20 GMT+3</code> — same instant, next
  calendar day. Now type <code>2023-11-15 01:13:20</code> into the date box
  with the zone still on Nairobi and the left box reads
  <code>1700000000</code> again, confirming the round trip. Change the zone
  to UTC without changing the text and the timestamp shifts by three hours,
  because the same wall-clock string now denotes a different instant.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>Timestamps carry no zone.</strong> The zone selector controls interpretation of typed dates and the display of results, not the underlying instant.</li>
  <li><strong>Unit detection is heuristic.</strong> Override it by adjusting the digit count when a value sits near a boundary.</li>
  <li><strong>Ambiguous local times.</strong> During a DST "spring forward" gap or "fall back" overlap, a wall-clock string can map to no instant or two; the tool picks one.</li>
  <li><strong>Browser zone data.</strong> Results depend on the IANA data shipped with your browser; a very old browser may have stale rules for some zones.</li>
  <li><strong>Not a duration calculator.</strong> It converts single instants, not intervals between them.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
