/**
 * IndexNow Fast-Indexing Script for iptv-kompass.de
 * - Zero external dependencies (Node 20 native fetch).
 * - Supports both <sitemapindex> (sitemap_index.xml + child sitemaps) and flat <urlset>.
 * - Verifies key file availability before submitting to api.indexnow.org, Bing, and Yandex.
 *
 * Usage:
 *   npm run indexnow:dry                                  # Preview payload from local dist/ or live site
 *   npm run indexnow                                      # Submit all live sitemap URLs after deployment
 *   npm run indexnow -- https://iptv-kompass.de/checkout/ # Submit specific URL(s)
 */
import fs from 'node:fs/promises';
import path from 'node:path';

function parseEnvFile(text) {
  const out = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

let fileEnv = {};
try {
  fileEnv = parseEnvFile(await fs.readFile(path.resolve('.env'), 'utf8'));
} catch {
  // Optional .env
}

const SITE_URL = (process.env.PUBLIC_SITE_URL || fileEnv.PUBLIC_SITE_URL || 'https://iptv-kompass.de').replace(/\/+$/, '');
const HOST = new URL(SITE_URL).hostname;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || fileEnv.INDEXNOW_KEY || '8f4a9c2e1b7d3056a2e9c4f1d8b6037e';
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const SITEMAP_INDEX_URL = `${SITE_URL}/sitemap_index.xml`;

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const forceSubmit = args.includes('--force');
const specificUrls = args.filter((a) => a.startsWith('http://') || a.startsWith('https://'));

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
}

async function fetchXml(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'IPTV-Kompass-IndexNow/1.0 (+https://iptv-kompass.de)',
      Accept: 'application/xml, text/xml, */*',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.text();
}

async function getUrlsFromLiveSitemap() {
  console.log(`Fetching live sitemap index: ${SITEMAP_INDEX_URL}`);
  const rootXml = await fetchXml(SITEMAP_INDEX_URL);
  if (/<sitemapindex\b/i.test(rootXml)) {
    const childSitemaps = extractLocs(rootXml);
    const urls = new Set();
    for (const smUrl of childSitemaps) {
      const childXml = await fetchXml(smUrl);
      for (const u of extractLocs(childXml)) urls.add(u);
    }
    return [...urls];
  }
  return extractLocs(rootXml);
}

async function getUrlsFromLocalDist() {
  const distDir = path.resolve('dist');
  const idxXml = await fs.readFile(path.join(distDir, 'sitemap_index.xml'), 'utf8');
  const childFiles = extractLocs(idxXml).map((u) => new URL(u).pathname.replace(/^\//, ''));
  const urls = new Set();
  for (const rel of childFiles) {
    const childXml = await fs.readFile(path.join(distDir, rel), 'utf8');
    for (const u of extractLocs(childXml)) urls.add(u);
  }
  return [...urls];
}

async function verifyKeyLive() {
  try {
    const res = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ok: false, reason: `HTTP ${res.status} at ${KEY_LOCATION}` };
    const body = (await res.text()).trim();
    if (body !== INDEXNOW_KEY) return { ok: false, reason: `Key mismatch at ${KEY_LOCATION}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err.message };
  }
}

async function submitToIndexNow(urls) {
  const batchSize = 1000;
  // api.indexnow.org automatically shares submissions across participating engines (Bing, Yandex, Seznam, Naver)
  const engines = [
    'https://api.indexnow.org/IndexNow',
    'https://www.bing.com/IndexNow',
    'https://yandex.com/indexnow',
  ];

  console.log(`\nSubmitting ${urls.length} URL(s) for ${HOST} via IndexNow...`);

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };

    for (const engine of engines) {
      try {
        const res = await fetch(engine, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
        });
        if (res.ok || res.status === 202) {
          console.log(`  OK (${res.status}): ${engine}`);
        } else {
          const errText = await res.text().catch(() => '');
          console.log(`  WARN (${res.status}): ${engine} ${errText.slice(0, 140)}`);
        }
      } catch (err) {
        console.error(`  ERR: ${engine} -> ${err.message}`);
      }
    }
  }
}

(async () => {
  console.log(`IndexNow Protocol — Host: ${HOST} | Key: ${INDEXNOW_KEY}`);

  let urls = [];
  if (specificUrls.length > 0) {
    urls = specificUrls;
    console.log(`Using ${urls.length} CLI URL(s).`);
  } else if (isDryRun) {
    urls = await getUrlsFromLocalDist();
    console.log(`Loaded ${urls.length} URL(s) from local dist/sitemap_index.xml (dry-run).`);
  } else {
    try {
      urls = await getUrlsFromLiveSitemap();
      console.log(`Loaded ${urls.length} URL(s) from live ${SITEMAP_INDEX_URL}.`);
    } catch (err) {
      console.warn(`Live sitemap unavailable (${err.message}); falling back to local dist/sitemap_index.xml.`);
      urls = await getUrlsFromLocalDist();
      console.log(`Loaded ${urls.length} URL(s) from local dist/.`);
    }
  }

  if (urls.length === 0) {
    console.error('No URLs found to submit.');
    process.exit(1);
  }

  if (isDryRun) {
    console.log('\n[DRY-RUN] Key file expected at:', KEY_LOCATION);
    console.log('[DRY-RUN] Sample payload:');
    console.log(
      JSON.stringify(
        {
          host: HOST,
          key: INDEXNOW_KEY,
          keyLocation: KEY_LOCATION,
          urlCount: urls.length,
          firstFiveUrls: urls.slice(0, 5),
        },
        null,
        2
      )
    );
    console.log('\nDry-run passed. Run `npm run indexnow` once iptv-kompass.de is deployed with PUBLIC_ALLOW_INDEXING=true.');
    return;
  }

  const allowIndexing = (process.env.PUBLIC_ALLOW_INDEXING || fileEnv.PUBLIC_ALLOW_INDEXING) === 'true';
  if (!allowIndexing && !forceSubmit) {
    console.error(
      '\nBLOCKED: PUBLIC_ALLOW_INDEXING is currently false (site still outputs noindex, nofollow).\n' +
        'Enable PUBLIC_ALLOW_INDEXING=true, rebuild & deploy to iptv-kompass.de first, then run `npm run indexnow` (or pass --force).'
    );
    process.exit(1);
  }

  const keyCheck = await verifyKeyLive();
  if (!keyCheck.ok && !forceSubmit) {
    console.error(
      `\nBLOCKED: IndexNow key file is not reachable yet (${keyCheck.reason}).\n` +
        `Deploy dist/ to ${SITE_URL} so ${KEY_LOCATION} returns HTTP 200 first.`
    );
    process.exit(1);
  }

  await submitToIndexNow(urls);
  console.log('\nDone! IndexNow notification complete.');
})();
