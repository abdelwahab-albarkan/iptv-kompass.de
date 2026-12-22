export interface TocItem {
  id: string;
  label: string;
}

const UMLAUTS: Record<string, string> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/[äöüß]/g, (char) => UMLAUTS[char])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

/** Gives every h2 in the rendered HTML an id and returns the matching table-of-contents entries. */
export function addHeadingAnchors(html: string): { html: string; items: TocItem[] } {
  const items: TocItem[] = [];
  const withIds = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (_, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const existing = attrs.match(/\bid="([^"]+)"/)?.[1];
    let id = existing ?? slugify(text);
    while (items.some((item) => item.id === id)) id += '-2';
    // Drop trailing notes such as "(Stand: …)" so entries stay short
    items.push({ id, label: text.replace(/\s*\([^)]*\)$/, '') });
    return `<h2${existing ? attrs : `${attrs} id="${id}"`}>${inner}</h2>`;
  });
  return { html: withIds, items };
}
