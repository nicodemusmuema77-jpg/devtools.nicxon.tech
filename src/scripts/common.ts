// Shared client-side helpers for tool widgets. Imported by each widget's
// <script>, so pages without a widget ship none of this.

export function $<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`Missing element: ${sel}`);
  return el;
}

export function $all<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(sel));
}

/** Wire every <button data-copy="#selector"> inside root to copy that element's text/value. */
export function wireCopyButtons(root: ParentNode = document): void {
  $all<HTMLButtonElement>('button[data-copy]', root).forEach((btn) => {
    btn.addEventListener('click', async () => {
      const sel = btn.getAttribute('data-copy')!;
      const target = root.querySelector(sel) as HTMLElement | HTMLTextAreaElement | null;
      if (!target) return;
      const text =
        'value' in target ? (target as HTMLTextAreaElement).value : (target.textContent ?? '');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        flash(btn, 'Copied');
      } catch {
        flash(btn, 'Copy failed');
      }
    });
  });
}

const originalLabel = new WeakMap<HTMLElement, string>();
export function flash(btn: HTMLElement, msg: string, ms = 1400): void {
  if (!originalLabel.has(btn)) originalLabel.set(btn, btn.textContent ?? '');
  btn.textContent = msg;
  window.setTimeout(() => {
    btn.textContent = originalLabel.get(btn) ?? '';
  }, ms);
}

/** Trigger a client-side file download from a string or Blob. */
export function download(filename: string, data: string | Blob, mime = 'text/plain'): void {
  const blob = typeof data === 'string' ? new Blob([data], { type: mime }) : data;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function humanBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(v < 10 ? 2 : 1)} ${units[i]}`;
}

export function setStatus(
  el: HTMLElement,
  kind: 'ok' | 'warn' | 'err' | 'none',
  text: string,
): void {
  el.innerHTML = '';
  if (kind === 'none' || !text) return;
  const span = document.createElement('span');
  span.className = `status ${kind}`;
  span.textContent = text;
  el.appendChild(span);
}

/** Debounce for live-updating widgets. */
export function debounce<A extends unknown[]>(fn: (...a: A) => void, ms = 180): (...a: A) => void {
  let t: number | undefined;
  return (...args: A) => {
    window.clearTimeout(t);
    t = window.setTimeout(() => fn(...args), ms);
  };
}

/** Escape text for safe insertion into HTML. */
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!;
  });
}

/** Bytes -> lowercase hex. Accepts an ArrayBuffer or a Uint8Array. */
export function toHex(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Copy a typed array's bytes into a fresh, standalone ArrayBuffer. */
export function toArrayBuffer(view: Uint8Array): ArrayBuffer {
  const ab = new ArrayBuffer(view.byteLength);
  new Uint8Array(ab).set(view);
  return ab;
}

/** Bytes -> standard Base64. */
export function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}
