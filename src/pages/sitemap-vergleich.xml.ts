import type { APIRoute } from 'astro';
import { renderUrlSetXml } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(renderUrlSetXml('vergleich'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
