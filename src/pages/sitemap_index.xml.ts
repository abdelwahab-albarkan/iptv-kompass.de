import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

export const GET: APIRoute = () => {
  const sitemaps = [
    'sitemap-vergleich.xml',
    'sitemap-geraete.xml',
    'sitemap-probleme.xml',
    'sitemap-ratgeber.xml',
  ];

  const entries = sitemaps
    .map(
      (file) =>
        `  <sitemap>\n    <loc>${SITE.siteUrl}/${file}</loc>\n    <lastmod>${SITE.lastVerifiedIso}</lastmod>\n  </sitemap>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
