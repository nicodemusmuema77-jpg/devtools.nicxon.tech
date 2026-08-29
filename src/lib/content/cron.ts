import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'Cron expression builder',
  h1: 'Cron expression builder and explainer',
  blurb:
    'Build a cron expression from fields, read it back in plain English, and preview the next five run times.',
  howto: [
    { name: 'Type an expression or use the fields', text: 'Enter a 5-field cron expression directly, or edit the per-field boxes and the expression updates.' },
    { name: 'Pick a time zone', text: 'Choose the zone the schedule should run in. The next-run times are shown in that zone and in UTC.' },
    { name: 'Read the plain-English description', text: 'Confirm the sentence matches what you intended before you deploy the schedule.' },
    { name: 'Check the next 5 runs', text: "Verify the upcoming run times look right — this catches most off-by-one and day-of-week mistakes." },
  ],
  faq: [
    {
      q: 'Why does my "day of month" and "day of week" both being set behave oddly?',
      a: 'In standard cron, when both field 3 (day of month) and field 5 (day of week) are restricted (neither is <code>*</code>), the job runs when <em>either</em> matches, not both. So <code>0 0 13 * 5</code> means "midnight on the 13th, and also every Friday", not "Friday the 13th". To get a single condition, leave the other field as <code>*</code>.',
    },
    {
      q: 'What does */15 actually mean?',
      a: 'A step value. <code>*/15</code> in the minute field means minutes 0, 15, 30, 45. It is "every 15 starting from the field\'s minimum", not "15 minutes after whenever the job last ran". <code>*/20</code> in the hour field gives 0 and 20 — because there is no hour 40 — which is a common surprise.',
    },
    {
      q: 'Is the schedule in UTC or my local time?',
      a: 'That depends on the system running it. Linux <code>cron</code> uses the machine\'s local time zone; many managed schedulers default to UTC. This tool lets you pick, and shows each run in both the chosen zone and UTC so you can match it to your platform. Around daylight-saving transitions, a job scheduled for a skipped or repeated local hour may run zero or two times.',
    },
    {
      q: 'Does this support seconds or the @hourly / @daily shortcuts?',
      a: 'No. This tool handles the classic 5-field format (minute, hour, day-of-month, month, day-of-week). Six-field expressions with a leading seconds field (used by Quartz, some Kubernetes tooling, and node-cron) and named shortcuts like <code>@daily</code> are not parsed here.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  A cron expression is five space-separated fields — minute (0–59), hour
  (0–23), day of month (1–31), month (1–12), day of week (0–7, where 0 and 7
  are both Sunday) — each of which can be a number, a list
  (<code>1,15</code>), a range (<code>9-17</code>), a step
  (<code>*/15</code>), or <code>*</code>. This tool renders the expression as
  an English sentence using <a href="https://github.com/bradymholt/cRonstrue">cronstrue</a>
  and computes the next five fire times with
  <a href="https://github.com/harrisiirak/cron-parser">cron-parser</a> in the
  time zone you select.
</p>
<p>
  It's a static page with the logic bundled in — no request is made when you
  type.
</p>
`.trim(),
    },
    {
      heading: "When you'd use it",
      html: `
<ul>
  <li>Writing a schedule for a cron job, a CI pipeline, a serverless function, or a Kubernetes CronJob and wanting to confirm it means what you think.</li>
  <li>Reading an unfamiliar cron line in someone else's config.</li>
  <li>Checking when a job will next run, and whether a change shifts that.</li>
  <li>Debugging a job that "didn't run" — often a day-of-week vs day-of-month interaction or a step value that doesn't divide evenly.</li>
</ul>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>The default expression:</p>
<pre>*/15 9-17 * * 1-5</pre>
<p>
  reads as "every 15 minutes, between 09:00 and 17:59, Monday through
  Friday". Note it fires at 17:00, 17:15, 17:30, and 17:45 but not 18:00,
  because the hour range <code>9-17</code> includes hour 17 in full. If you
  wanted it to stop at 17:00 exactly, the expression is
  <code>0,15,30,45 9-16 * * 1-5</code> plus a separate <code>0 17 * * 1-5</code>,
  or simply <code>*/15 9-17 * * 1-5</code> accepted as "through the 5 o'clock
  hour". Change the last field to <code>1-5</code> → <code>6,0</code> and the
  next-runs list jumps to Saturday and Sunday.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>5 fields only.</strong> No seconds field, no <code>@daily</code>-style macros, no <code>L</code>/<code>W</code>/<code>#</code> Quartz extensions.</li>
  <li><strong>OR semantics for the two day fields.</strong> Restricting both day-of-month and day-of-week broadens the schedule rather than narrowing it.</li>
  <li><strong>Steps start from the minimum.</strong> <code>*/40</code> in minutes is 0 and 40 only, then it resets at the top of the hour.</li>
  <li><strong>DST.</strong> Run times near a daylight-saving change can be skipped or doubled depending on the running system's rules.</li>
  <li><strong>The runner's clock wins.</strong> This tool's prediction assumes the schedule is interpreted in the zone you pick; verify what your platform actually uses.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
