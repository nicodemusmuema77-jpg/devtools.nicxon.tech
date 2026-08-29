// JSON-LD builders. Keep the shapes minimal and accurate — every claim in
// structured data must match what the page actually shows.

import { SITE, TOOLS } from './tools';

export interface FaqItem {
  q: string;
  a: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export function faqPageLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function howToLd(name: string, steps: HowToStep[], totalTime = 'PT1M') {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    totalTime,
    tool: { '@type': 'HowToTool', name: `${SITE.name} — browser tool` },
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function breadcrumbLd(trail: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

export function softwareApplicationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any (web browser)',
    description: SITE.description,
    url: SITE.url,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: TOOLS.map((t) => t.name),
    author: {
      '@type': 'Person',
      name: SITE.author,
      address: { '@type': 'PostalAddress', addressLocality: SITE.authorLocation },
    },
  };
}

/**
 * Standalone Schema.org Person block for the site author.
 * Used on the /about/ page so the author is its own first-class entity
 * (separate from being a sub-property of SoftwareApplication).
 */
export function personLd() {
  // Split "City, Country" on the first comma; everything after is the country/region.
  const [city, ...rest] = SITE.authorLocation.split(',');
  const locality = city?.trim() || SITE.authorLocation;
  const country = rest.join(',').trim() || undefined;
  const aboutUrl = `${SITE.url}/about/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.author,
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      ...(country ? { addressCountry: country } : {}),
    },
    url: aboutUrl,
    worksFor: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    sameAs: [aboutUrl],
  };
}
