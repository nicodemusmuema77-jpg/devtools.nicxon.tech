import type { FaqItem, HowToStep } from '../seo';

/**
 * A tool's prose + structured content, extracted out of the .astro
 * page so the dynamic .md route can re-emit the same text verbatim.
 *
 * Each `sections` entry has an H2 heading and an HTML body string.
 * Sections are emitted in array order. Most tools use the canonical
 * four ("What this does", "When you'd use it", "Worked example",
 * "Limits and gotchas"); a few insert an extra one (e.g. JWT adds
 * "Reading the signature segment" and "Why alg:none and algorithm
 * confusion matter" between the standard four).
 */
export interface ContentSection {
  heading: string;
  html: string;
}

export interface ToolContent {
  title: string;
  h1: string;
  blurb: string;
  howto: HowToStep[];
  faq: FaqItem[];
  sections: ContentSection[];
}

