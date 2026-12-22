/**
 * Backend-Only TMDB Dynamic Catalog Sync (Germany / de-DE)
 * - Reads TMDB_ACCESS_TOKEN / TMDB_API_KEY strictly from backend .env (NEVER exposed to browser).
 * - Fetches trending TV shows & movies + official DE legal watch providers (JustWatch via TMDB).
 * - Stores every picture locally in public/images/tmdb/ so end-user browsers make ZERO
 *   third-party requests: hero backdrops, widescreen stills with title logos (series), posters (movies).
 * - Grades every picture to the site's black, grey and orange (see grade.mjs).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { gradeToOrange } from './grade.mjs';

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

const envPath = path.resolve('.env');
let fileEnv = {};
try {
  fileEnv = parseEnvFile(await fs.readFile(envPath, 'utf8'));
} catch {
  // Rely on process.env if .env is absent
}

const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN || fileEnv.TMDB_ACCESS_TOKEN || '';
const TMDB_API_KEY = process.env.TMDB_API_KEY || fileEnv.TMDB_API_KEY || '';

if (!TMDB_ACCESS_TOKEN && !TMDB_API_KEY) {
  console.error('ERROR: TMDB_ACCESS_TOKEN or TMDB_API_KEY is required in backend .env');
  process.exit(1);
}

const API_BASE = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p';
const ROW_SIZE = 14;
const HERO_SIZE = 5;
const NOT_FOR_HERO = new Set([27, 53, 80]); // horror, thriller, crime: too dark for a family TV guide's first impression

const OUT_IMG_DIR = path.resolve('public/images/tmdb');
const TMP_IMG_DIR = path.resolve('node_modules/.cache/tmdb-images');
const OUT_DATA_FILE = path.resolve('src/data/tmdb-catalog.json');

async function tmdbGet(endpoint, params = {}) {
  const url = new URL(`${API_BASE}${endpoint}`);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }
  const headers = { Accept: 'application/json' };
  if (TMDB_ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${TMDB_ACCESS_TOKEN}`;
  } else {
    url.searchParams.set('api_key', TMDB_API_KEY);
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`TMDB ${endpoint} returned HTTP ${res.status}`);
  }
  return res.json();
}

function normalizeProviderName(name) {
  if (/Amazon Prime Video/i.test(name)) return 'Prime Video';
  if (/MagentaTV/i.test(name)) return 'MagentaTV';
  if (/RTL\+/i.test(name)) return 'RTL+';
  if (/Joyn/i.test(name)) return 'Joyn';
  if (/WOW/i.test(name)) return 'WOW (Sky)';
  if (/Sky Go/i.test(name)) return 'Sky Go';
  if (/Disney Plus/i.test(name)) return 'Disney+';
  if (/Apple TV/i.test(name)) return 'Apple TV+';
  if (/Paramount Plus/i.test(name)) return 'Paramount+';
  if (/ARD Mediathek/i.test(name)) return 'ARD Mediathek';
  if (/ZDF/i.test(name)) return 'ZDF Mediathek';
  return name;
}

async function fetchGermanProviders(mediaType, id) {
  try {
    const data = await tmdbGet(`/${mediaType}/${id}/watch/providers`);
    const de = data?.results?.DE;
    if (!de) return [];
    const ordered = [
      ...(de.flatrate || []),
      ...(de.free || []),
      ...(de.ads || []),
    ];
    const seen = new Set();
    const names = [];
    for (const p of ordered) {
      const clean = normalizeProviderName(p.provider_name || '');
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        names.push(clean);
      }
      if (names.length >= 2) break;
    }
    return names;
  } catch {
    return [];
  }
}

async function download(filePath, size) {
  const res = await fetch(`${IMG_BASE}/${size}${filePath}`);
  if (!res.ok) throw new Error(`Image download failed (${res.status}) for ${filePath}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Saves a graded WebP and returns its public path */
async function saveWebp(buffer, filename, width, height, quality) {
  const graded = await gradeToOrange(sharp(buffer).resize(width, height, { fit: 'cover' }));
  await graded.webp({ quality }).toFile(path.join(TMP_IMG_DIR, filename));
  return `/images/tmdb/${filename}`;
}

/** Title lettering, trimmed; dark lettering turns white because it sits on a dark picture */
async function saveLogo(filePath, filename) {
  const { data, info } = await sharp(await download(filePath, 'w500'))
    .ensureAlpha()
    .trim()
    .resize(400, 160, { fit: 'inside', withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let light = 0;
  let opaque = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    light += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    opaque++;
  }
  if (!opaque) return null;
  if (light / opaque < 110) {
    for (let i = 0; i < data.length; i += 4) data[i] = data[i + 1] = data[i + 2] = 255;
  }
  await sharp(data, { raw: info }).webp({ quality: 88 }).toFile(path.join(TMP_IMG_DIR, filename));
  return { src: `/images/tmdb/${filename}`, width: info.width, height: info.height };
}

/** Best textless backdrop plus German (or English) title logo */
async function fetchArtwork(mediaType, id) {
  const data = await tmdbGet(`/${mediaType}/${id}/images`, { include_image_language: 'de,en,null' });
  const textless = (data.backdrops || []).filter((b) => !b.iso_639_1);
  const logos = (data.logos || []).filter((l) => l.file_path.endsWith('.png'));
  return {
    backdrop: textless.find((b) => b.width >= 1920) || null,
    logo: logos.find((l) => l.iso_639_1 === 'de') || logos.find((l) => l.iso_639_1 === 'en') || null,
  };
}

console.log('Fetching live German TV & Movie catalog from TMDB API (de-DE / DE)...');

const [tvGenresRes, movieGenresRes, tvTrendRes, movieTrendRes] = await Promise.all([
  tmdbGet('/genre/tv/list', { language: 'de-DE' }),
  tmdbGet('/genre/movie/list', { language: 'de-DE' }),
  tmdbGet('/trending/tv/week', { language: 'de-DE', region: 'DE' }),
  tmdbGet('/trending/movie/week', { language: 'de-DE', region: 'DE' }),
]);

const genreMap = new Map();
for (const g of [...(tvGenresRes.genres || []), ...(movieGenresRes.genres || [])]) {
  genreMap.set(g.id, g.name);
}

const titleOf = (item) => item.title || item.name || '';
const pick = (results = []) =>
  results
    .filter((item) => item.poster_path && item.backdrop_path && !item.adult)
    // Titles without a Latin-script name, and spin-off entries such as "<film> World Premiere"
    .filter((item) => /\p{Script=Latin}|\d/u.test(titleOf(item)))
    .filter((item) => !results.some((other) => other !== item && titleOf(item).startsWith(`${titleOf(other)} `)))
    .slice(0, ROW_SIZE);
const tvCandidates = pick(tvTrendRes.results);
const movieCandidates = pick(movieTrendRes.results);

// Build into a cache folder first: a failed sync must not wipe the pictures that are live
await fs.rm(TMP_IMG_DIR, { recursive: true, force: true });
await fs.mkdir(TMP_IMG_DIR, { recursive: true });

async function buildItem(item, mediaType) {
  const isTv = mediaType === 'tv';
  const title = isTv ? item.name || item.original_name : item.title || item.original_title;
  const year = ((isTv ? item.first_air_date : item.release_date) || '').slice(0, 4);
  const base = `tmdb-${mediaType}-${item.id}`;
  const [deProviders, artwork] = await Promise.all([fetchGermanProviders(mediaType, item.id), fetchArtwork(mediaType, item.id)]);

  let image;
  let logo = null;
  if (isTv) {
    const still = await download(artwork.backdrop?.file_path || item.backdrop_path, 'w780');
    image = await saveWebp(still, `${base}-still.webp`, 640, 360, 74);
    if (artwork.logo) logo = await saveLogo(artwork.logo.file_path, `${base}-logo.webp`);
  } else {
    const poster = await download(item.poster_path, 'w500');
    image = await saveWebp(poster, `${base}-poster.webp`, 400, 600, 76);
  }

  return {
    id: item.id,
    mediaType,
    title,
    year,
    rating: item.vote_count >= 10 ? Number(item.vote_average.toFixed(1)) : null,
    genres: (item.genre_ids || []).map((id) => genreMap.get(id)).filter(Boolean).slice(0, 2),
    deProviders,
    image,
    logo,
    heroBackdrop: item.overview && !item.genre_ids?.some((id) => NOT_FOR_HERO.has(id)) ? artwork.backdrop?.file_path || null : null,
  };
}

const series = await Promise.all(tvCandidates.map((item) => buildItem(item, 'tv')));
const movies = await Promise.all(movieCandidates.map((item) => buildItem(item, 'movie')));

// Hero: alternate movies and series that can be watched legally in Germany right now
const eligible = (list) => list.filter((i) => i.heroBackdrop && i.deProviders.length > 0);
const [heroMovies, heroSeries] = [eligible(movies), eligible(series)];
const heroItems = heroSeries.flatMap((tv, i) => [heroMovies[i], tv]).filter(Boolean).slice(0, HERO_SIZE);
const hero = [];
for (const item of heroItems) {
  const base = `tmdb-hero-${item.mediaType}-${item.id}`;
  const original = await download(item.heroBackdrop, 'original');
  hero.push({
    title: item.title,
    mediaType: item.mediaType,
    year: item.year,
    genres: item.genres,
    deProviders: item.deProviders,
    image: await saveWebp(original, `${base}-1920.webp`, 1920, 1080, 72),
    imageSmall: await saveWebp(original, `${base}-960.webp`, 960, 540, 70),
  });
}
for (const item of [...series, ...movies]) delete item.heroBackdrop;

await fs.rm(OUT_IMG_DIR, { recursive: true, force: true });
await fs.cp(TMP_IMG_DIR, OUT_IMG_DIR, { recursive: true });

const payload = {
  syncedAtIso: new Date().toISOString(),
  region: 'DE',
  language: 'de-DE',
  source: 'TMDB API v3 (backend-only sync)',
  hero,
  series,
  movies,
};

await fs.writeFile(OUT_DATA_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(`Synced ${hero.length} hero titles, ${series.length} series and ${movies.length} movies -> src/data/tmdb-catalog.json`);
