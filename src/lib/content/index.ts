// Content registry. Each tool page owns a content module under ./<slug>.ts
// that exports the prose + structured copy as a ToolContent. Both the
// browser page and the dynamic .md route import from here so the two
// views stay in lockstep.

import base64 from './base64';
import csvJson from './csv-json';
import cron from './cron';
import hashGenerator from './hash-generator';
import hmacGenerator from './hmac-generator';
import jsonFormatter from './json-formatter';
import jsonYaml from './json-yaml';
import jwtDecoder from './jwt-decoder';
import regexTester from './regex-tester';
import textDiff from './text-diff';
import timestamp from './timestamp';
import urlEncode from './url-encode';
import uuidUlid from './uuid-ulid';
import type { ToolContent } from './types';

const bySlug: Record<string, ToolContent> = {
  base64,
  'csv-json': csvJson,
  cron,
  'hash-generator': hashGenerator,
  'hmac-generator': hmacGenerator,
  'json-formatter': jsonFormatter,
  'json-yaml': jsonYaml,
  'jwt-decoder': jwtDecoder,
  'regex-tester': regexTester,
  'text-diff': textDiff,
  timestamp,
  'url-encode': urlEncode,
  'uuid-ulid': uuidUlid,
};

export function getContent(slug: string): ToolContent | null {
  return bySlug[slug] ?? null;
}

export function listContentSlugs(): string[] {
  return Object.keys(bySlug);
}
