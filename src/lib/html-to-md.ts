/**
 * Tiny HTML → Markdown converter scoped to the small subset of tags
 * the tool content uses. Keeping the surface area small means the
 * output is predictable and there's no third-party dep to vet.
 *
 * Supported:
 *   block:  p, pre, ul, ol, li, h2, h3, h4
 *   inline: strong, em, code, a
 *   br, hr
 *
 * The input is trusted (it's our own tool content), so we don't try
 * to be defensive against malformed markup.
 */

const BLOCK = /^(?:p|pre|ul|ol|h[2-4])$/i;

export function htmlToMarkdown(input: string): string {
  if (!input) return '';

  const out: string[] = [];
  let i = 0;
  let buf = '';

  const flushBuf = () => {
    const t = buf.trim();
    if (t) out.push(t);
    buf = '';
  };

  // Walk the input character-by-character, accumulating block-level
  // chunks into `buf`. We flush only on a closing block tag, which
  // means a <ul>...<li>...</li><li>...</li></ul> stays as a single
  // chunk ready for the second pass to interpret as a list.
  while (i < input.length) {
    if (input[i] === '<') {
      const close = input.indexOf('>', i);
      if (close === -1) {
        buf += input.slice(i);
        break;
      }
      const tag = input.slice(i, close + 1);
      const tagName = (tag.match(/^<\/?([a-zA-Z0-9]+)/) || [])[1]?.toLowerCase() ?? '';
      const isBlock = BLOCK.test(tagName);
      const isClose = tag.startsWith('</');

      buf += tag;
      if (isBlock && isClose) flushBuf();
      i = close + 1;
      continue;
    }
    buf += input[i];
    i++;
  }
  flushBuf();

  // Second pass: convert each block chunk to its Markdown form.
  const md: string[] = [];
  let inList: 'ul' | 'ol' | null = null;
  const closeList = () => {
    if (inList) {
      md.push('');
      inList = null;
    }
  };

  for (const chunk of out) {
    const block = chunk.trim();
    if (!block) continue;

    const heading = block.match(/^<(h[2-4])[^>]*>([\s\S]*?)<\/\1>$/i);
    if (heading) {
      closeList();
      const level = parseInt(heading[1].charAt(1), 10);
      md.push('#'.repeat(level) + ' ' + inlineToMd(heading[2]));
      md.push('');
      continue;
    }

    const pre = block.match(/^<pre[^>]*>([\s\S]*?)<\/pre>$/i);
    if (pre) {
      closeList();
      md.push('```');
      md.push(stripTags(pre[1]).replace(/^\n+|\n+$/g, ''));
      md.push('```');
      md.push('');
      continue;
    }

    const ulOpen = /^<ul[^>]*>([\s\S]*?)<\/ul>$/i.exec(block);
    if (ulOpen) {
      const items = splitLi(ulOpen[1]);
      if (inList !== 'ul') closeList();
      inList = 'ul';
      for (const item of items) md.push('- ' + inlineToMd(item));
      md.push('');
      continue;
    }

    const olOpen = /^<ol[^>]*>([\s\S]*?)<\/ol>$/i.exec(block);
    if (olOpen) {
      const items = splitLi(olOpen[1]);
      if (inList !== 'ol') closeList();
      inList = 'ol';
      items.forEach((item, idx) => md.push(`${idx + 1}. ${inlineToMd(item)}`));
      md.push('');
      continue;
    }

    const p = /^<p[^>]*>([\s\S]*?)<\/p>$/i.exec(block);
    if (p) {
      closeList();
      md.push(inlineToMd(p[1]));
      md.push('');
      continue;
    }

    // Fallback (rare): treat as inline-only.
    closeList();
    md.push(inlineToMd(stripTags(block)));
    md.push('');
  }
  closeList();

  return md.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function splitLi(listInner: string): string[] {
  const items: string[] = [];
  const re = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(listInner))) {
    items.push(m[1].trim());
  }
  return items;
}

function inlineToMd(input: string): string {
  let s = input;
  s = s.replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, text) => {
    return `[${stripTags(text)}](${href})`;
  });
  s = s.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**');
  s = s.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*');
  s = s.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');
  s = s.replace(/<br\s*\/?>(?!\n)/gi, '\n');
  return collapseWhitespace(stripTags(s));
}

function stripTags(s: string): string {
  return s
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function collapseWhitespace(s: string): string {
  return s.replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
}
