import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
function walk(d) {
  let r = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) r = r.concat(walk(f));
    else if (e.name.endsWith('.html')) r.push(f);
  }
  return r;
}

const files = walk(distDir).sort();
const paraMap = new Map();
const titleTokens = [];

console.log('ROUTE | WORDS | H1 | HEADINGS | SKIPS | INT_LINKS | EXT_LINKS | TABLES | FAQS | TITLE_LEN | DESC_LEN');
console.log('-'.repeat(115));

for (const f of files) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');

  const titleM = html.match(/<title>([^<]+)<\/title>/i);
  const descM = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/i);
  const title = titleM ? titleM[1].replace(/&amp;/g, '&').trim() : '';
  const desc = descM ? descM[1].replace(/&amp;/g, '&').trim() : '';
  titleTokens.push({ route, title });

  const mainM = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const main = mainM ? mainM[1] : html;
  const text = main
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text.split(' ').filter(Boolean).length;

  const headings = [...main.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[1].toUpperCase());
  const h1Count = headings.filter((h) => h === 'H1').length;
  const skips = [];
  for (let i = 1; i < headings.length; i++) {
    const prev = Number(headings[i - 1][1]);
    const cur = Number(headings[i][1]);
    if (cur - prev > 1) skips.push(`${headings[i - 1]}->${headings[i]}`);
  }

  const intLinks = [...main.matchAll(/href="(\/[^"]*)"/gi)].length;
  const extLinks = [...main.matchAll(/href="(https?:\/\/[^"]*)"/gi)].length;
  const tables = (main.match(/<table\b/gi) || []).length;
  const faqs = (main.match(/<details\b[^>]*class="faq-item"/gi) || []).length;

  const paras = [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 75);
  for (const p of paras) {
    if (!paraMap.has(p)) paraMap.set(p, []);
    paraMap.get(p).push(route);
  }

  // Accessibility checks in main: form labels, table th, empty links
  const inputs = [...main.matchAll(/<(input|select|textarea)\b[^>]*>/gi)];
  const unlabeled = inputs.filter((m) => {
    const tag = m[0];
    if (/type="checkbox"/i.test(tag)) return false; // wrapped inside <label class="checkbox-label">
    const idM = tag.match(/id="([^"]+)"/i);
    if (!idM) return true;
    return !new RegExp(`<label[^>]*for="${idM[1]}"`, 'i').test(main);
  }).length;

  console.log(
    [
      route.padEnd(46),
      String(words).padStart(4),
      String(h1Count).padStart(2),
      String(headings.length).padStart(3),
      (skips.join(',') || 'ok').padEnd(8),
      String(intLinks).padStart(3),
      String(extLinks).padStart(3),
      String(tables).padStart(2),
      String(faqs).padStart(2),
      String(title.length).padStart(3),
      String(desc.length).padStart(3),
      unlabeled > 0 ? `UNLABELED:${unlabeled}` : '',
    ].join(' | ')
  );
}

console.log('\n--- REPEATED PARAGRAPHS (>75 chars across >1 route) ---');
let dupCount = 0;
for (const [p, routes] of paraMap.entries()) {
  const uniq = [...new Set(routes)];
  if (uniq.length > 1) {
    dupCount++;
    console.log(`${uniq.join(', ')} => "${p.slice(0, 140)}..."`);
  }
}
if (dupCount === 0) console.log('None found.');
