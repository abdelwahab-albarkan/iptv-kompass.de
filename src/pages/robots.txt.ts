import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

export const GET: APIRoute = () => {
  const body = SITE.allowIndexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE.siteUrl}/sitemap_index.xml\n`
    : `# Public indexing is disabled pending explicit launch approval\nUser-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
