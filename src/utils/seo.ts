import { SITE } from '../config/site';
import type { FaqEntry } from '../components/FaqSection.astro';

export interface EntityRef {
  name: string;
  sameAs?: string;
  type?: 'Thing' | 'Organization' | 'SoftwareApplication' | 'Legislation' | 'Product';
}

export const GERMAN_IPTV_ENTITIES = {
  iptv: { name: 'IPTV', sameAs: 'https://www.wikidata.org/wiki/Q184804', type: 'Thing' as const },
  ott: { name: 'Over-the-Top-Content (OTT)', sameAs: 'https://www.wikidata.org/wiki/Q1135948', type: 'Thing' as const },
  telekom: { name: 'Deutsche Telekom (MagentaTV)', sameAs: 'https://www.wikidata.org/wiki/Q9396', type: 'Organization' as const },
  waipu: { name: 'waipu.tv (EXARING AG)', sameAs: 'https://www.wikidata.org/wiki/Q60760863', type: 'Organization' as const },
  zattoo: { name: 'Zattoo', sameAs: 'https://www.wikidata.org/wiki/Q148303', type: 'Organization' as const },
  vodafone: { name: 'Vodafone Deutschland (GigaTV)', sameAs: 'https://www.wikidata.org/wiki/Q122141', type: 'Organization' as const },
  fritzbox: { name: 'AVM FRITZ!Box', sameAs: 'https://www.wikidata.org/wiki/Q1389515', type: 'Product' as const },
  hdmi: { name: 'HDMI & HDMI-CEC', sameAs: 'https://www.wikidata.org/wiki/Q171572', type: 'Thing' as const },
  dvbi: { name: 'DVB-I (Digital Video Broadcasting – Internet)', type: 'Thing' as const },
  urhg: { name: 'Urheberrechtsgesetz (UrhG Deutschland)', sameAs: 'https://www.wikidata.org/wiki/Q1528459', type: 'Legislation' as const },
  betrkv: { name: 'Betriebskostenverordnung (§ 2 Nr. 15 BetrKV / Nebenkostenprivileg)', type: 'Legislation' as const },
  firetv: { name: 'Amazon Fire TV (Fire OS & Vega OS)', sameAs: 'https://www.wikidata.org/wiki/Q15998520', type: 'Product' as const },
  appletv: { name: 'Apple TV 4K', sameAs: 'https://www.wikidata.org/wiki/Q270285', type: 'Product' as const },
};

export function buildFaqSchema(items: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'de-DE',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildHowToSchema(name: string, description: string, steps: { name: string; text: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    inLanguage: 'de-DE',
    name,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildItemListSchema(
  name: string,
  items: { name: string; url?: string; description?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.url ? { url: item.url.startsWith('http') ? item.url : `${SITE.siteUrl}${item.url}` } : {}),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildWebAppSchema(name: string, description: string, path: string, category = 'UtilitiesApplication') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: `${SITE.siteUrl}${path}`,
    inLanguage: 'de-DE',
    applicationCategory: category,
    operatingSystem: 'Webbrowser',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
  };
}

export function buildGlossarySchema(name: string, terms: { term: string; definition: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name,
    inLanguage: 'de-DE',
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.definition,
    })),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.siteUrl}/`,
    inLanguage: 'de-DE',
    description: SITE.tagline,
  };
}

export interface SitemapRoute {
  path: string;
  group: 'vergleich' | 'geraete' | 'probleme' | 'ratgeber';
  lastmod: string;
}

export const PHASE1_ROUTES: SitemapRoute[] = [
  // Vergleich Hub
  { path: '/vergleich/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/iptv-anbieter/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/iptv-monatlich-kuendbar/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/waipu-vs-zattoo/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/waipu-vs-magentatv/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/magentatv-ohne-telekom/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/iptv-aufnehmen-cloud-speicher/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/vergleich/tuerkische-sender-legal/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },
  { path: '/checkout/', group: 'vergleich', lastmod: SITE.lastVerifiedIso },

  // Geräte & Apps Hub
  { path: '/geraete-apps/', group: 'geraete', lastmod: SITE.lastVerifiedIso },
  { path: '/geraete-apps/fire-tv-stick-vega-os-iptv/', group: 'geraete', lastmod: SITE.lastVerifiedIso },
  { path: '/geraete-apps/iptv-fuer-senioren/', group: 'geraete', lastmod: SITE.lastVerifiedIso },
  { path: '/geraete-apps/alter-fernseher-internet/', group: 'geraete', lastmod: SITE.lastVerifiedIso },

  // Probleme & Hilfe Hub
  { path: '/probleme-hilfe/', group: 'probleme', lastmod: SITE.lastVerifiedIso },
  { path: '/probleme-hilfe/iptv-50hz-60hz-ruckelt/', group: 'probleme', lastmod: SITE.lastVerifiedIso },
  { path: '/probleme-hilfe/fritzbox-iptv-einstellungen/', group: 'probleme', lastmod: SITE.lastVerifiedIso },
  { path: '/probleme-hilfe/iptv-ruckelt-buffering/', group: 'probleme', lastmod: SITE.lastVerifiedIso },

  // Ratgeber, Recht, Kabel-Alternativen, Regional & Global
  { path: '/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/kabel-alternativen/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/kabel-alternativen/nebenkostenprivileg-wechsel/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/recht-wissen/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/recht-wissen/ist-iptv-legal/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/recht-wissen/dvb-i-deutschland/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/recht-wissen/bandbreite-datenverbrauch-rechner/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/regional-nischen/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/redaktion-testmethodik/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/impressum/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
  { path: '/datenschutz/', group: 'ratgeber', lastmod: SITE.lastVerifiedIso },
];

export function renderUrlSetXml(group: SitemapRoute['group']): string {
  const routes = PHASE1_ROUTES.filter((r) => r.group === group);
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${SITE.siteUrl}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
