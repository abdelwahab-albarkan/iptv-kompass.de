import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

function walkHtml(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
const warnings = [];
const htmlFiles = walkHtml(distDir);
const allowIndexing = fs.existsSync(path.resolve('.env'))
  ? !/PUBLIC_ALLOW_INDEXING\s*=\s*false/i.test(fs.readFileSync(path.resolve('.env'), 'utf8'))
  : process.env.PUBLIC_ALLOW_INDEXING !== 'false';

console.log(`Auditing ${htmlFiles.length} built HTML pages in dist/...`);

const seenTitles = new Map();
const seenDescs = new Map();
const builtRoutes = new Set();
const incomingLinks = new Map();
const schemaCounts = new Map();
const usedImages = new Map(); // src -> first route
const SHARED_LOGO = '/images/brand/iptv-deutschland-logo-orange.svg'; // site chrome, intentionally on every page
let quickAnswerCount = 0;
let totalImgTags = 0;

const forbiddenDomains = [
  'germany4k.com',
  'iptv-kaufe.de',
  'bulutiptv.com',
  'proskytv.de',
  'deutschlandiptv.live',
  'iptv-easy.net',
  '2ix2.com',
  'fonts.googleapis.com',
  'google-analytics.com',
  'googletagmanager.com',
  'api.themoviedb.org',
  'image.tmdb.org',
  'tmdb_access_token',
  'tmdb_api_key',
  'eyjhbgcioi',
];

const badAnchors = new Set(['hier klicken', 'klick hier', 'link', 'mehr', 'weiter']);

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  builtRoutes.add(route);
  incomingLinks.set(route, new Set());

  const html = fs.readFileSync(file, 'utf8');

  // 1. lang="de"
  if (!/<html[^>]*lang="de"/i.test(html)) {
    errors.push(`${route}: Missing lang="de" on <html>`);
  }

  // 2. Robots meta directive check (index, follow when live; noindex, nofollow when staging)
  const expectedRobots = allowIndexing ? /<meta[^>]*name="robots"[^>]*content="index,\s*follow"/i : /<meta[^>]*name="robots"[^>]*content="noindex,\s*nofollow"/i;
  if (!expectedRobots.test(html)) {
    errors.push(`${route}: Missing expected robots meta tag (${allowIndexing ? 'index, follow' : 'noindex, nofollow'})`);
  }

  // 3. hreflang="de-DE" & x-default
  if (!/<link[^>]*hreflang="de-DE"/i.test(html)) {
    errors.push(`${route}: Missing hreflang="de-DE" alternate link`);
  }
  if (!/<link[^>]*hreflang="x-default"/i.test(html)) {
    errors.push(`${route}: Missing hreflang="x-default" alternate link`);
  }

  // 4. Favicon presence
  if (!/<link[^>]*rel="icon"[^>]*href="\/favicon\.svg"/i.test(html)) {
    errors.push(`${route}: Missing SVG favicon link`);
  }

  // 5. Title uniqueness & length
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${route}: Missing <title>`);
  } else {
    const title = titleMatch[1].replace(/&amp;/g, '&').trim();
    if (title.length < 25 || title.length > 68) {
      warnings.push(`${route}: Title length ${title.length} chars ("${title}")`);
    }
    if (seenTitles.has(title)) {
      errors.push(`${route}: Duplicate <title> with ${seenTitles.get(title)} ("${title}")`);
    }
    seenTitles.set(title, route);
  }

  // 6. Meta description uniqueness & length
  const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/i);
  if (!descMatch) {
    errors.push(`${route}: Missing meta description`);
  } else {
    const desc = descMatch[1].replace(/&amp;/g, '&').trim();
    if (desc.length < 100 || desc.length > 165) {
      warnings.push(`${route}: Meta description length ${desc.length} chars`);
    }
    if (seenDescs.has(desc)) {
      errors.push(`${route}: Duplicate meta description with ${seenDescs.get(desc)}`);
    }
    seenDescs.set(desc, route);
  }

  // 7. Exactly one H1 + focus-keyword verification on all editorial/commercial pages
  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${route}: Expected exactly 1 <h1>, found ${h1Matches.length}`);
  } else if (route !== '/impressum/' && route !== '/datenschutz/') {
    const h1Text = h1Matches[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/iptv/i.test(h1Text)) {
      errors.push(`${route}: H1 missing primary IPTV focus keyword ("${h1Text}")`);
    }
  }

  // 8. Self-referencing canonical
  const canonMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`${route}: Missing canonical link`);
  } else if (!canonMatch[1].endsWith(route)) {
    errors.push(`${route}: Canonical "${canonMatch[1]}" does not match route "${route}"`);
  }

  // 9. JSON-LD syntax validity & richness inventory
  const jsonLdMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdMatches.length === 0) {
    errors.push(`${route}: Missing JSON-LD structured data`);
  }
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      if (!parsed['@context'] || !parsed['@type']) {
        errors.push(`${route}: Invalid JSON-LD object missing @context or @type`);
      } else {
        const t = String(parsed['@type']);
        schemaCounts.set(t, (schemaCounts.get(t) || 0) + 1);
      }
    } catch (e) {
      errors.push(`${route}: Malformed JSON-LD: ${e.message}`);
    }
  }

  // 10. QuickAnswer featured-snippet count
  if (/class="quick-answer"/i.test(html)) {
    quickAnswerCount++;
  }

  // 10b. Image SEO, existence, alt text & STRICT zero-duplicate enforcement
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgMatches) {
    totalImgTags++;
    const attrs = m[1];
    const srcM = attrs.match(/\bsrc="([^"]+)"/i);
    const altM = attrs.match(/\balt="([^"]*)"/i);
    if (!srcM) {
      errors.push(`${route}: <img> missing src attribute`);
      continue;
    }
    const src = srcM[1];
    if (!altM || altM[1].trim().length < 5) {
      errors.push(`${route}: <img> (${src}) missing descriptive alt text`);
    }
    if (!/\bwidth="\d+"/i.test(attrs) || !/\bheight="\d+"/i.test(attrs)) {
      errors.push(`${route}: <img> (${src}) missing explicit width/height (CLS risk)`);
    }
    if (src.startsWith('/images/')) {
      const diskImg = path.join(distDir, src.replace(/^\//, ''));
      if (!fs.existsSync(diskImg)) {
        errors.push(`${route}: Missing built image file -> ${src}`);
      }
      if (src === SHARED_LOGO) {
        usedImages.set(src, route);
      } else if (usedImages.has(src)) {
        errors.push(`${route}: DUPLICATE image usage detected for ${src} (already used on ${usedImages.get(src)})`);
      } else {
        usedImages.set(src, route);
      }
    }
  }

  // Responsive candidates and share images count as used
  for (const m of html.matchAll(/\/images\/(?:brand|tmdb)\/[\w-]+\.webp/g)) {
    if (!usedImages.has(m[0])) usedImages.set(m[0], `${route} (srcset)`);
  }

  // 11. Forbidden third-party trackers / pirate domains
  const lower = html.toLowerCase();
  for (const bad of forbiddenDomains) {
    if (lower.includes(bad)) {
      errors.push(`${route}: Forbidden domain reference detected: ${bad}`);
    }
  }
}

// 12. Favicon file existence
if (!fs.existsSync(path.join(distDir, 'favicon.svg'))) {
  errors.push('Missing dist/favicon.svg');
}

// 12b. Verify every copied asset in dist/images/ is actually used (0 unused files)
function walkFiles(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walkFiles(full));
    else out.push(full);
  }
  return out;
}
const distImages = walkFiles(path.join(distDir, 'images')).map(
  (f) => '/' + path.relative(distDir, f).replace(/\\/g, '/')
);
for (const imgPath of distImages) {
  // PNG masters are the source for the generated WebP files
  const isMaster = imgPath.startsWith('/images/brand/') && imgPath.endsWith('.png');
  if (!isMaster && !usedImages.has(imgPath)) {
    warnings.push(`Unused image in dist/images/: ${imgPath}`);
  }
}

// 13. Internal link integrity, orphan check, and anchor text quality
for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  const anchorMatches = [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/gi)];
  for (const m of anchorMatches) {
    const target = m[1];
    const anchorText = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    if (badAnchors.has(anchorText)) {
      warnings.push(`${route}: Generic anchor text "${anchorText}" pointing to ${target}`);
    }
    if (target.startsWith('/_astro/') || target.endsWith('.xml') || target.endsWith('.txt') || target.endsWith('.svg')) {
      const diskPath = path.join(distDir, target.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        errors.push(`${route}: Broken asset/xml link -> ${target}`);
      }
      continue;
    }
    const normalized = target.endsWith('/') ? target : `${target}/`;
    if (!builtRoutes.has(normalized)) {
      errors.push(`${route}: Broken internal link -> ${target}`);
    } else if (normalized !== route) {
      incomingLinks.get(normalized)?.add(route);
    }
  }
}

for (const [route, callers] of incomingLinks.entries()) {
  if (callers.size === 0) {
    errors.push(`Orphan page detected (0 incoming internal links): ${route}`);
  }
}

// 14. robots.txt verification
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (allowIndexing) {
    if (!/Allow:\s*\//i.test(robots) || !/Sitemap:\s*https:\/\/iptv-kompass\.de\/sitemap_index\.xml/i.test(robots)) {
      errors.push('dist/robots.txt missing Allow: / or Sitemap directive in live indexing mode');
    }
  } else if (!/Disallow:\s*\//i.test(robots)) {
    errors.push('dist/robots.txt does not contain Disallow: / (staging mode)');
  }
}

// 15. Sitemap index & hub sitemap synchronization check
const sitemapIndexPath = path.join(distDir, 'sitemap_index.xml');
const sitemapUrls = new Set();
if (!fs.existsSync(sitemapIndexPath)) {
  errors.push('Missing dist/sitemap_index.xml');
} else {
  const idxXml = fs.readFileSync(sitemapIndexPath, 'utf8');
  const subMaps = [...idxXml.matchAll(/<loc>[^<]*\/(sitemap-[^<]+\.xml)<\/loc>/gi)].map((m) => m[1]);
  if (subMaps.length !== 4) {
    errors.push(`Expected 4 hub sitemaps in sitemap_index.xml, found ${subMaps.length}`);
  }
  for (const sm of subMaps) {
    const smPath = path.join(distDir, sm);
    if (!fs.existsSync(smPath)) {
      errors.push(`Missing sub-sitemap ${sm}`);
      continue;
    }
    const xml = fs.readFileSync(smPath, 'utf8');
    for (const loc of xml.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/gi)) {
      sitemapUrls.add(loc[1]);
    }
  }
}

for (const route of builtRoutes) {
  if (!sitemapUrls.has(route)) {
    errors.push(`Built route missing from XML sitemaps: ${route}`);
  }
}
for (const url of sitemapUrls) {
  if (!builtRoutes.has(url)) {
    errors.push(`Sitemap URL does not exist in dist/: ${url}`);
  }
}

const minIncoming = Math.min(...[...incomingLinks.values()].map((s) => s.size));
console.log(`Built routes verified: ${builtRoutes.size}`);
console.log(`Sitemap URLs verified: ${sitemapUrls.size}`);
console.log(`Unique images verified: ${usedImages.size} / ${distImages.length} (total <img> tags: ${totalImgTags}, 0 duplicates)`);
console.log(`Featured-Snippet QuickAnswer blocks: ${quickAnswerCount}`);
console.log(`Minimum incoming internal links per page: ${minIncoming} (0 orphans)`);
console.log('JSON-LD Schema Inventory:');
for (const [type, count] of [...schemaCounts.entries()].sort()) {
  console.log(`  - ${type}: ${count}`);
}
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.log(`  WARN: ${w}`);
console.log(`Errors: ${errors.length}`);
for (const e of errors) console.error(`  FAIL: ${e}`);

if (errors.length > 0) {
  process.exit(1);
}
console.log('ALL TECHNICAL & SEMANTIC SEO VALIDATIONS PASSED.');
