export interface NavHub {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  sitemapGroup: 'vergleich' | 'geraete' | 'probleme' | 'ratgeber';
}

export const SITE = {
  // Neutral, brand-independent working title — replace via PUBLIC_SITE_NAME when your final brand is chosen
  name: import.meta.env.PUBLIC_SITE_NAME || 'IPTV-Kompass',
  tagline: 'Unabhängiger Ratgeber für legales IPTV & Internet-TV in Deutschland',
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || 'https://iptv-kompass.de').replace(/\/+$/, ''),
  locale: 'de_DE',
  lang: 'de',
  // Public indexing enabled for live iptv-kompass.de launch (override with PUBLIC_ALLOW_INDEXING=false for staging)
  allowIndexing: import.meta.env.PUBLIC_ALLOW_INDEXING !== 'false',
  lastVerifiedIso: '2026-12-20',
  lastVerifiedDe: '20. Dezember 2026',
  // Explicit placeholders for statutory German § 5 DDG & DSGVO details — never fabricate real legal identities
  legal: {
    operatorName: '[PLATZHALTER: Name / Unternehmen des Betreibers]',
    legalForm: '[PLATZHALTER: Rechtsform, z. B. Einzelunternehmen / GmbH]',
    streetAddress: '[PLATZHALTER: Straße und Hausnummer]',
    postalCity: '[PLATZHALTER: PLZ und Ort, Deutschland]',
    email: '[PLATZHALTER: kontakt@iptv-kompass.de]',
    phone: '[PLATZHALTER: +49 (0) XXX XXXXXXX]',
    registerEntry: '[PLATZHALTER: Handelsregister & Registernummer, falls vorhanden]',
    vatId: '[PLATZHALTER: USt-IdNr. gemäß § 27a UStG, falls vorhanden]',
    mstvResponsible: '[PLATZHALTER: Verantwortliche Person gemäß § 18 Abs. 2 MStV mit Anschrift]',
    editorialAuthor: '[PLATZHALTER: Redaktion / Name der Autorin bzw. des Autors]',
  },
  // No active affiliate partnerships or paid placements in pre-launch state
  monetizationNotice:
    'Hinweis zur Unabhängigkeit: In dieser Vorab-Version sind keine bezahlten Partnerschaften, Sponsorings oder Affiliate-Links aktiv. Alle externen Links führen direkt zu den offiziellen Anbieter- oder Behördenseiten.',
} as const;

export const HUBS: NavHub[] = [
  {
    slug: '/vergleich/',
    label: 'Vergleich',
    shortLabel: 'Vergleich',
    description: 'Legale IPTV-Anbieter, 24-Monats-Kosten, Cloud-Aufnahme & Direktvergleiche.',
    sitemapGroup: 'vergleich',
  },
  {
    slug: '/kabel-alternativen/',
    label: 'Kabel-Alternativen',
    shortLabel: 'Kabel-Exit',
    description: 'Nebenkostenprivileg, Abrechnungs-Check, Kündigungsvorlage & freies Live-TV.',
    sitemapGroup: 'ratgeber',
  },
  {
    slug: '/geraete-apps/',
    label: 'Geräte & Apps',
    shortLabel: 'Geräte',
    description: 'TV-Sticks, 2026 Fire TV Vega OS, Senioren-Boxen mit Zifferntasten & Alt-TV-Upgrades.',
    sitemapGroup: 'geraete',
  },
  {
    slug: '/probleme-hilfe/',
    label: 'Probleme & Hilfe',
    shortLabel: 'Hilfe',
    description: '50 Hz/60 Hz Laufschrift-Ruckler, FRITZ!Box IGMP/WLAN, Powerline & Ton-Diagnose.',
    sitemapGroup: 'probleme',
  },
  {
    slug: '/recht-wissen/',
    label: 'Recht & Wissen',
    shortLabel: 'Recht & Wissen',
    description: 'Rechtslage (§ 106 UrhG), DVB-I Deutschland 2026/2027, IPTV vs. OTT & Bandbreitenrechner.',
    sitemapGroup: 'ratgeber',
  },
  {
    slug: '/regional-nischen/',
    label: 'Regional & Nischen',
    shortLabel: 'Regional',
    description: 'Glasfaser-IPTV (M-net, NetCologne, EWE, Deutsche Glasfaser), EU-Ausland & Camping.',
    sitemapGroup: 'ratgeber',
  },
];

export const FOOTER_COLUMNS = {
  vergleiche: [
    { href: '/vergleich/iptv-anbieter/', label: 'IPTV-Anbieter & Kostenrechner' },
    { href: '/vergleich/iptv-monatlich-kuendbar/', label: 'IPTV monatlich kündbar' },
    { href: '/vergleich/waipu-vs-zattoo/', label: 'waipu.tv vs. Zattoo' },
    { href: '/vergleich/waipu-vs-magentatv/', label: 'waipu.tv vs. MagentaTV' },
    { href: '/vergleich/iptv-aufnehmen-cloud-speicher/', label: 'Cloud-Aufnahme & 90-Tage-Frist' },
  ],
  hilfeRechner: [
    { href: '/recht-wissen/bandbreite-datenverbrauch-rechner/', label: 'Bandbreiten- & GB-Rechner' },
    { href: '/probleme-hilfe/iptv-50hz-60hz-ruckelt/', label: '50 Hz / 60 Hz Ruckler beheben' },
    { href: '/probleme-hilfe/fritzbox-iptv-einstellungen/', label: 'FRITZ!Box für IPTV optimieren' },
    { href: '/geraete-apps/fire-tv-stick-vega-os-iptv/', label: 'Fire TV 2026 & Vega OS Check' },
    { href: '/kabel-alternativen/nebenkostenprivileg-wechsel/', label: 'Kabel-TV Kündigungsvorlage' },
  ],
  redaktion: [
    { href: '/redaktion-testmethodik/', label: 'Prüfmethodik & Unabhängigkeit' },
    { href: '/recht-wissen/ist-iptv-legal/', label: 'Rechtslage & legale Anbieter' },
    { href: '/geraete-apps/iptv-fuer-senioren/', label: 'IPTV für Senioren (Zifferntasten)' },
    { href: '/vergleich/tuerkische-sender-legal/', label: 'Türkische & int. Sender legal' },
    { href: '/recht-wissen/dvb-i-deutschland/', label: 'DVB-I Deutschland Tracker' },
  ],
  rechtliches: [
    { href: '/impressum/', label: 'Impressum' },
    { href: '/datenschutz/', label: 'Datenschutzerklärung' },
    { href: '/redaktion-testmethodik/#transparenz', label: 'Quellen & Transparenz' },
    { href: '/sitemap_index.xml', label: 'XML-Sitemap' },
  ],
};
