import icons from '../data/icons.json';

export type IconName = keyof typeof icons;

const TOPIC_ICONS: Record<string, IconName> = {
  '/vergleich/': 'scales-duotone',
  '/vergleich/iptv-anbieter/': 'chart-bar-horizontal-duotone',
  '/vergleich/iptv-monatlich-kuendbar/': 'calendar-check-duotone',
  '/vergleich/waipu-vs-zattoo/': 'arrows-left-right-duotone',
  '/vergleich/waipu-vs-magentatv/': 'arrows-left-right-duotone',
  '/vergleich/magentatv-ohne-telekom/': 'link-break-duotone',
  '/vergleich/iptv-aufnehmen-cloud-speicher/': 'cloud-arrow-down-duotone',
  '/vergleich/tuerkische-sender-legal/': 'globe-hemisphere-west-duotone',
  '/kabel-alternativen/': 'plugs-duotone',
  '/kabel-alternativen/nebenkostenprivileg-wechsel/': 'receipt-duotone',
  '/geraete-apps/': 'devices-duotone',
  '/geraete-apps/fire-tv-stick-vega-os-iptv/': 'usb-duotone',
  '/geraete-apps/iptv-fuer-senioren/': 'numpad-duotone',
  '/geraete-apps/alter-fernseher-internet/': 'television-duotone',
  '/probleme-hilfe/': 'lifebuoy-duotone',
  '/probleme-hilfe/iptv-50hz-60hz-ruckelt/': 'waveform-duotone',
  '/probleme-hilfe/fritzbox-iptv-einstellungen/': 'wifi-high-bold',
  '/probleme-hilfe/iptv-ruckelt-buffering/': 'spinner-gap-duotone',
  '/recht-wissen/': 'gavel-duotone',
  '/recht-wissen/ist-iptv-legal/': 'shield-check-duotone',
  '/recht-wissen/dvb-i-deutschland/': 'broadcast-duotone',
  '/recht-wissen/bandbreite-datenverbrauch-rechner/': 'gauge-duotone',
  '/regional-nischen/': 'map-pin-duotone',
  '/redaktion-testmethodik/': 'magnifying-glass-duotone',
};

export function iconFor(href: string): IconName {
  return TOPIC_ICONS[href.replace(/[?#].*$/, '')] ?? 'monitor-play-duotone';
}

export function iconSvg(name: IconName, className = ''): string {
  return `<svg class="${`icon ${className}`.trim()}" viewBox="0 0 256 256" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

/**
 * Gives every card in a rendered page the icon of the page it links to.
 * Cards without a link name their icon themselves: <article class="card" data-icon="usb-duotone">.
 */
export function addCardIcons(html: string): string {
  return html.replace(/<article class="card"([^>]*)>([\s\S]*?)<\/article>/g, (_, attrs: string, inner: string) => {
    const own = attrs.match(/data-icon="([^"]+)"/)?.[1] as IconName | undefined;
    const href = [...inner.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag).find((tag) => tag.includes('card-link'))?.match(/href="([^"]+)"/)?.[1];
    return `<article class="card">${iconSvg(own ?? iconFor(href ?? ''), 'card-icon')}${inner}</article>`;
  });
}
