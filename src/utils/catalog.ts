import catalog from '../data/tmdb-catalog.json';

export interface CatalogItem {
  id: number;
  mediaType: string;
  title: string;
  year: string;
  rating: number | null;
  genres: string[];
  deProviders: string[];
  image: string;
  logo: { src: string; width: number; height: number } | null;
}

export interface HeroItem extends Pick<CatalogItem, 'title' | 'mediaType' | 'year' | 'genres' | 'deProviders' | 'image'> {
  imageSmall: string;
}

export const heroItems = catalog.hero as HeroItem[];
export const seriesItems = catalog.series as CatalogItem[];
export const movieItems = catalog.movies as CatalogItem[];

export const syncedDe = new Date(catalog.syncedAtIso).toLocaleDateString('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** Platform names without tariff and reseller suffixes, e.g. "Netflix Standard with Ads" */
export function platforms(list: string[]): string[] {
  const names = list.map((name) => name.replace(/\s+(Standard with Ads|Amazon Channel)$/i, '').trim());
  return [...new Set(names)].filter(Boolean).slice(0, 2);
}
