/**
 * Live-verified German lawful IPTV / OTT provider, regional fiber, Cloud-DVR & hardware dataset.
 * Verification date: 2026-12-20.
 * Policy: Strictly lawful, licensed German services only. No invented prices, scores, or partnerships.
 */

/** The plans shown first on the home page */
export const FEATURED_PLAN_IDS = [
  'magentatv-smart',
  'magentatv-flex',
  'waipu-comfort',
  'waipu-perfect-plus',
  'zattoo-ultimate',
  '1und1-hd-tv-plus',
];

export interface ProviderPlan {
  id: string;
  provider: string;
  planName: string;
  officialUrl: string;
  category: 'OTT' | 'Netzbetreiber-OTT' | 'Sender-OTT';
  promoMonths: number;
  promoPriceEur: number;
  regularPriceEur: number;
  minTermMonths: number;
  monthlyCancellable: boolean;
  mobileAddonEur: number; // e.g. waipu.tv +3.00 EUR for unrestricted mobile/EU private channels
  mobileIncluded: boolean;
  mobileCaveat: string;
  channelsSummary: string;
  hdResolution: string;
  parallelStreams: number;
  hasCloudDvr: boolean;
  dvrSummary: string;
  dvrRetentionRule: string;
  fastForwardPrivateRule: string;
  includesStreamingBundle: boolean;
  bundleSummary: string;
  requiresOwnIsp: boolean;
  ispRequirementNote: string;
  hdGbPerHour: number | null;
  liveLatencyNote: string;
  caveatShort: string;
}

export const VERIFIED_PLANS: ProviderPlan[] = [
  {
    id: 'magentatv-flex',
    provider: 'Telekom MagentaTV',
    planName: 'MagentaTV Flex',
    officialUrl: 'https://www.telekom.de/magenta-tv/tarife-und-optionen/magenta-tv-mit-app',
    category: 'Netzbetreiber-OTT',
    promoMonths: 0,
    promoPriceEur: 11.0,
    regularPriceEur: 11.0,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Inklusive Mobil- & EU-Nutzung im Rahmen der EU-Portabilität',
    channelsSummary: '180–210+ Sender (190+ HD)',
    hdResolution: 'HD / ausgewählte UHD-Inhalte',
    parallelStreams: 3,
    hasCloudDvr: true,
    dvrSummary: '100 Stunden Cloud-Speicher',
    dvrRetentionRule: 'Automatische Löschung: 90 Tage (ÖR & RTL), 60 Tage (ProSiebenSat.1)',
    fastForwardPrivateRule: 'Vorspulsperren bei Aufnahmen/Timeshift der RTL- & ProSiebenSat.1-Gruppe',
    includesStreamingBundle: false,
    bundleSummary: 'MagentaTV+ Mediathek inklusive (ohne RTL+/Netflix)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Unabhängig vom Internetanbieter buchbar',
    hdGbPerHour: 3.4,
    liveLatencyNote: 'ca. +17–18 s OTT-Verzögerung ggü. Multicast',
    caveatShort: 'Aufnahmen verfallen nach 60 bzw. 90 Tagen',
  },
  {
    id: 'magentatv-smart',
    provider: 'Telekom MagentaTV',
    planName: 'MagentaTV Smart (24M)',
    officialUrl: 'https://www.telekom.de/magenta-tv/tarife-und-optionen/magenta-tv-mit-app',
    category: 'Netzbetreiber-OTT',
    promoMonths: 6,
    promoPriceEur: 0.0,
    regularPriceEur: 11.0,
    minTermMonths: 24,
    monthlyCancellable: false,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Mobil- & EU-Nutzung inklusive',
    channelsSummary: '180–210+ Sender (190+ HD)',
    hdResolution: 'HD / ausgewählte UHD-Inhalte',
    parallelStreams: 3,
    hasCloudDvr: true,
    dvrSummary: '100 Stunden Cloud-Speicher',
    dvrRetentionRule: 'Automatische Löschung: 90 Tage (ÖR & RTL), 60 Tage (ProSiebenSat.1)',
    fastForwardPrivateRule: 'Vorspulsperren bei RTL- & ProSiebenSat.1-HD-Aufnahmen',
    includesStreamingBundle: true,
    bundleSummary: 'RTL+ Premium & MagentaTV+ inklusive',
    requiresOwnIsp: false,
    ispRequirementNote: 'Unabhängig vom Internetanbieter buchbar',
    hdGbPerHour: 3.4,
    liveLatencyNote: 'ca. +17–18 s OTT-Verzögerung ggü. Multicast',
    caveatShort: '24 Monate Laufzeit; 0 € nur in Monaten 1–6 (24M-Gesamt: 198,00 €)',
  },
  {
    id: 'magentatv-smart-plus',
    provider: 'Telekom MagentaTV',
    planName: 'MagentaTV Smart+ (24M)',
    officialUrl: 'https://www.telekom.de/magenta-tv/tarife-und-optionen/magenta-tv-mit-app',
    category: 'Netzbetreiber-OTT',
    promoMonths: 6,
    promoPriceEur: 0.0,
    regularPriceEur: 16.0,
    minTermMonths: 24,
    monthlyCancellable: false,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Mobil- & EU-Nutzung inklusive',
    channelsSummary: '210+ Sender (190+ HD)',
    hdResolution: 'HD / ausgewählte UHD-Inhalte',
    parallelStreams: 3,
    hasCloudDvr: true,
    dvrSummary: '100 Stunden Cloud-Speicher',
    dvrRetentionRule: '90 Tage (ÖR & RTL) / 60 Tage (ProSiebenSat.1)',
    fastForwardPrivateRule: 'Vorspulsperren bei Privatsendern',
    includesStreamingBundle: true,
    bundleSummary: 'RTL+ Premium + 1 monatlich wechselbarer Dienst (Netflix, Disney+ oder HBO Max m. Werbung)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Unabhängig vom Internetanbieter buchbar',
    hdGbPerHour: 3.4,
    liveLatencyNote: 'ca. +17–18 s OTT-Verzögerung',
    caveatShort: '24 Monate Bindung; Preis ab 7. Monat ca. 16,00 €/Monat',
  },
  {
    id: 'waipu-comfort',
    provider: 'waipu.tv',
    planName: 'waipu.tv Comfort (Flex)',
    officialUrl: 'https://www.waipu.tv/',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 7.49,
    regularPriceEur: 7.49,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 3.0,
    mobileIncluded: false,
    mobileCaveat: 'Standardmäßig Heimnetz-Fokus; Mobil-Option für unterwegs/EU +3,00 €/Monat',
    channelsSummary: '250+ Sender (210+ HD)',
    hdResolution: 'Bis 1080p50 (HD-Sender)',
    parallelStreams: 2,
    hasCloudDvr: true,
    dvrSummary: '50 Stunden Cloud-Speicher',
    dvrRetentionRule: 'Keine generelle 90-Tage-Löschfrist wie bei MagentaTV 2.0 (solange Abo aktiv)',
    fastForwardPrivateRule: 'Lizenzbedingte Einschränkungen (z. B. RTL-Gruppe teils SD/Vorspulsperre)',
    includesStreamingBundle: false,
    bundleSummary: 'Waiputhek inklusive (ohne Pay-TV-Paket)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.5,
    liveLatencyNote: 'ca. +17 s (Android TV) bis +31 s (Browser) ggü. Multicast',
    caveatShort: 'Mobil-Option kostet +3,00 €/Monat extra; 24M-Aktionen teils ab 4,99 €',
  },
  {
    id: 'waipu-perfect-plus',
    provider: 'waipu.tv',
    planName: 'waipu.tv Perfect Plus (Flex)',
    officialUrl: 'https://www.waipu.tv/',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 14.99,
    regularPriceEur: 14.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 3.0,
    mobileIncluded: false,
    mobileCaveat: 'Unbeschränkte Mobil-/EU-Nutzung der Privatsender erfordert Mobil-Option (+3,00 €/M)',
    channelsSummary: '300+ Sender (ca. 300 HD, 70+ Pay-TV)',
    hdResolution: 'Full-HD 1080p50 & AC-3 5.1 (ausgewählte Sender)',
    parallelStreams: 4,
    hasCloudDvr: true,
    dvrSummary: '150 Stunden Cloud-Speicher (300h über Deutsche Glasfaser)',
    dvrRetentionRule: 'Dauerhafte Speicherung bei laufendem Abo (keine 90-Tage-Frist)',
    fastForwardPrivateRule: 'Lizenzvorgaben der Privatsender (RTL/ProSiebenSat.1) beachten',
    includesStreamingBundle: false,
    bundleSummary: '70+ Pay-TV-Sender & Waiputhek inklusive (Jahrespaket teils ca. 12,99 €/M)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.5,
    liveLatencyNote: 'ca. +17 s (Android TV) bis +31 s (Browser)',
    caveatShort: 'Mit Mobil-Option 17,99 €/Monat; 1. Testmonat für Neukunden oft gratis',
  },
  {
    id: 'zattoo-smart-hd',
    provider: 'Zattoo',
    planName: 'Zattoo Smart HD',
    officialUrl: 'https://zattoo.com/de/angebote',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 6.99,
    regularPriceEur: 6.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: false,
    mobileCaveat: 'RTL & ProSiebenSat.1 nur auf Smart-TV (auf Handy, Tablet & Web gesperrt)',
    channelsSummary: '250+ Sender (HD 720p)',
    hdResolution: 'HD (720p)',
    parallelStreams: 1,
    hasCloudDvr: false,
    dvrSummary: 'Keine Aufnahmefunktion',
    dvrRetentionRule: 'Nicht verfügbar',
    fastForwardPrivateRule: 'Keine Aufnahmen',
    includesStreamingBundle: false,
    bundleSummary: 'Nur Live-TV + Pause/Neustart (Jahresabo ca. 79,99 €)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.7,
    liveLatencyNote: 'Schnelles Zapping; ca. 10–20 s OTT-Latenz je Gerät',
    caveatShort: 'Nur 1 Stream, keine Aufnahmen, Privatsender mobil/Web gesperrt',
  },
  {
    id: 'zattoo-premium',
    provider: 'Zattoo',
    planName: 'Zattoo Premium',
    officialUrl: 'https://zattoo.com/de/angebote',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 9.99,
    regularPriceEur: 9.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Alle Geräte inkl. Smartphone, Tablet, Web & EU-Ausland (bis 90 Tage)',
    channelsSummary: '250+ Sender (HD 720p)',
    hdResolution: 'HD (720p)',
    parallelStreams: 2,
    hasCloudDvr: false,
    dvrSummary: 'Keine Aufnahmefunktion',
    dvrRetentionRule: 'Nicht verfügbar',
    fastForwardPrivateRule: 'Keine Aufnahmen',
    includesStreamingBundle: false,
    bundleSummary: 'Live-TV + Pause/Neustart (Jahresabo ca. 99,99 €)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.7,
    liveLatencyNote: 'Schnelles Zapping; ca. 10–20 s OTT-Latenz je Gerät',
    caveatShort: 'Keine Cloud-Aufnahmen (erst ab Zattoo Ultimate)',
  },
  {
    id: 'zattoo-ultimate',
    provider: 'Zattoo',
    planName: 'Zattoo Ultimate',
    officialUrl: 'https://zattoo.com/de/angebote',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 13.99,
    regularPriceEur: 13.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Volle Mobil- & EU-Nutzung (bis 90 Tage im EU-Ausland)',
    channelsSummary: '250+ Sender (~63 in Full-HD 1080p)',
    hdResolution: 'Full-HD 1080p (~63 Sender)',
    parallelStreams: 4,
    hasCloudDvr: true,
    dvrSummary: '100 Aufnahmeplätze (+50 Plätze via Recordings Plus für 1,99 €/M)',
    dvrRetentionRule: 'Bis zu 2 Jahre Speicherdauer in Deutschland (100 Aufnahmeplätze)',
    fastForwardPrivateRule: 'Werbe-/Vorspulsperren bei RTL & ProSiebenSat.1 gemäß Lizenzvorgabe',
    includesStreamingBundle: false,
    bundleSummary: 'Replay & Aufnahmen inklusive (Jahresabo ca. 149,99 €)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.7,
    liveLatencyNote: 'Schnelles Zapping; ca. 10–20 s OTT-Latenz je Gerät',
    caveatShort: 'Hoher Datenverbrauch bei Full-HD (~3,7 GB/h)',
  },
  {
    id: '1und1-hd-tv-plus',
    provider: '1&1 TV',
    planName: '1&1 HD TV plus (frei buchbar)',
    officialUrl: 'https://www.1und1.de/iptv/',
    category: 'Netzbetreiber-OTT',
    promoMonths: 0,
    promoPriceEur: 9.99,
    regularPriceEur: 9.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'App-Nutzung flexibel (1&1 HD TV Basis ohne 1&1 DSL ab 6,99 €; mit 1&1 DSL ab 4,99 €)',
    channelsSummary: '170+ Sender (120+ HD)',
    hdResolution: 'HD',
    parallelStreams: 4,
    hasCloudDvr: true,
    dvrSummary: 'Cloud-Aufnahmespeicher inklusive (Basis 10h, erweiterbar)',
    dvrRetentionRule: 'Senderabhängige Fristen (u. a. 60-Tage-Frist bei ProSiebenSat.1-Sendern)',
    fastForwardPrivateRule: 'Vorspulsperren bei Privatsendern gemäß Senderlizenz',
    includesStreamingBundle: false,
    bundleSummary: '1&1 Cinema / Mediatheken; 24M-Variante teils 3M 0 €; optionale TV-Box 4,99 €/M',
    requiresOwnIsp: false,
    ispRequirementNote: 'Auch ohne 1&1 DSL buchbar (HD TV 6,99 € / plus 9,99 €; mit 1&1 DSL ab 4,99 €)',
    hdGbPerHour: 3.5,
    liveLatencyNote: 'Basiert technisch auf Zattoo-B2B-Infrastruktur',
    caveatShort: 'Optionale TV-Box kostet Aufpreis (ca. 4,99 €/Monat)',
  },
  {
    id: 'vodafone-gigatv-net',
    provider: 'Vodafone',
    planName: 'GigaTV Net (24M)',
    officialUrl: 'https://www.vodafone.de/digital-fernsehen/iptv/',
    category: 'Netzbetreiber-OTT',
    promoMonths: 6,
    promoPriceEur: 9.99,
    regularPriceEur: 14.99,
    minTermMonths: 24,
    monthlyCancellable: false,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Inklusive GigaTV Mobile App (Smartphone/Tablet)',
    channelsSummary: 'Zahlreiche HD-Sender + Mediatheken',
    hdResolution: 'HD / 4K-Box inklusive',
    parallelStreams: 3,
    hasCloudDvr: true,
    dvrSummary: 'Cloud-Aufnahme über GigaTV-Plattform',
    dvrRetentionRule: 'Lizenzabhängige Speicherregeln',
    fastForwardPrivateRule: 'Vorspulsperren bei privaten HD-Sendern',
    includesStreamingBundle: false,
    bundleSummary: 'GigaTV Home Box inklusive (12M-Variante: durchgehend 14,99 €/M)',
    requiresOwnIsp: false,
    ispRequirementNote: 'Kein Vodafone-Kabelanschluss erforderlich (jeder Internetanbieter)',
    hdGbPerHour: 3.4,
    liveLatencyNote: 'OTT-Streaming über GigaTV Home Box / App',
    caveatShort: 'Aktionspreis 9,99 € nur 6 Monate, danach 14,99 € (24M-Gesamt: 329,76 €)',
  },
  {
    id: 'o2-tv-smart',
    provider: 'o2 TV (Telefónica)',
    planName: 'o2 TV Smart (Flex)',
    officialUrl: 'https://www.o2online.de/extras/o2-tv/',
    category: 'Netzbetreiber-OTT',
    promoMonths: 0,
    promoPriceEur: 9.99,
    regularPriceEur: 9.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Smart inkl. Mobil & EU; Classic (4,99 €/6,99 €) nur Heim-WLAN',
    channelsSummary: '150+ HD-Sender',
    hdResolution: 'HD',
    parallelStreams: 4,
    hasCloudDvr: true,
    dvrSummary: '150 Stunden Aufnahmespeicher (Classic: 100h)',
    dvrRetentionRule: 'Eigene Telefónica-Plattform (ehem. waipu.tv)',
    fastForwardPrivateRule: 'Lizenzvorgaben der Privatsender',
    includesStreamingBundle: false,
    bundleSummary: '24M-Variante: 8,99 €/M; o2 TV Premium (24M): 14,99 €/M inkl. 200h DVR, Netflix & Disney+ m. Werbung',
    requiresOwnIsp: true,
    ispRequirementNote: 'Setzt bestehenden o2 Mobilfunk- oder Festnetzvertrag voraus',
    hdGbPerHour: 3.4,
    liveLatencyNote: 'OTT-Streaming auf neuer eigener Telefónica-Plattform',
    caveatShort: 'Nur für bestehende o2-Kunden buchbar',
  },
  {
    id: 'hd-plus-ip',
    provider: 'HD+ IP',
    planName: 'HD+ IP Abo',
    officialUrl: 'https://www.hd-plus.de/',
    category: 'OTT',
    promoMonths: 0,
    promoPriceEur: 6.99,
    regularPriceEur: 6.99,
    minTermMonths: 1,
    monthlyCancellable: true,
    mobileAddonEur: 0,
    mobileIncluded: true,
    mobileCaveat: 'Kompakter HD-Einstieg (Jahrespaket 85 € einmalig; HD+ Premium 9,99 €/M); Stick UVP 69 € (Handel ab ~37 €)',
    channelsSummary: '100+ HD-Sender (Private + ÖR)',
    hdResolution: 'HD',
    parallelStreams: 2,
    hasCloudDvr: false,
    dvrSummary: 'Keine Cloud-Aufnahmefunktion',
    dvrRetentionRule: 'Nicht verfügbar (nur Neustart & Mediatheken-Suche)',
    fastForwardPrivateRule: 'Keine Aufnahmen',
    includesStreamingBundle: false,
    bundleSummary: 'Fokus auf klassisches Fernsehen in HD ohne Pay-TV-Ballast',
    requiresOwnIsp: false,
    ispRequirementNote: 'Mit jedem Internetanschluss nutzbar',
    hdGbPerHour: 3.2,
    liveLatencyNote: 'Geringe Umschaltzeiten auf HD+ IP TV-Stick',
    caveatShort: 'Keine Cloud-Aufnahmefunktion enthalten',
  },
];

export interface HardwareDevice {
  name: string;
  os: string;
  priceRangeEur: string;
  hasNumberKeys: boolean;
  numberKeysNote: string;
  backlitRemote: boolean;
  ethernetPort: boolean;
  sideloadingApk: string;
  seniorSuitability: 'Sehr hoch' | 'Hoch' | 'Mittel' | 'Niedrig';
  bestFor: string;
}

export const VERIFIED_HARDWARE: HardwareDevice[] = [
  {
    name: 'waipu.tv Stick (2. Generation)',
    os: 'Android TV',
    priceRangeEur: 'ab ca. 85,00 €',
    hasNumberKeys: true,
    numberKeysNote: 'Ja — vollständiges 0–9 Ziffernfeld direkt auf der Fernbedienung',
    backlitRemote: true,
    ethernetPort: false,
    sideloadingApk: 'Android TV App-Ökosystem (Google Play)',
    seniorSuitability: 'Sehr hoch',
    bestFor: 'Senioren & Kabel-Umsteiger, die klassisches Zappen per Zahlentasten wollen',
  },
  {
    name: 'MagentaTV One (2. Generation)',
    os: 'Android TV (Telekom UI)',
    priceRangeEur: 'ca. 138,00–199,00 € (UVP 199 €)',
    hasNumberKeys: true,
    numberKeysNote: 'Ja — 3×3-Ziffernblock (0–9) mit fühlbarer Markierung auf Taste 5 + Teletext',
    backlitRemote: true,
    ethernetPort: true,
    sideloadingApk: 'Google Play Store (Android TV)',
    seniorSuitability: 'Sehr hoch',
    bestFor: 'MagentaTV-Haushalte, Senioren (Sensor-Beleuchtung & Teletext) und LAN-Nutzer',
  },
  {
    name: 'HD+ IP TV-Stick',
    os: 'Android TV',
    priceRangeEur: 'ca. 37,00–69,00 €',
    hasNumberKeys: true,
    numberKeysNote: 'Ja — vollwertige 10er-Zifferntastatur für direkte Senderwahl',
    backlitRemote: false,
    ethernetPort: false,
    sideloadingApk: 'Google Play Store (Android TV)',
    seniorSuitability: 'Sehr hoch',
    bestFor: 'Preisbewusste Umsteiger & ältere HDMI-Fernseher ohne Aufnahmebedarf',
  },
  {
    name: 'Google TV Streamer (4K)',
    os: 'Google TV',
    priceRangeEur: 'ca. 149,99–177,10 €',
    hasNumberKeys: false,
    numberKeysNote: 'Nein — minimalistische Fernbedienung ohne Zifferntasten',
    backlitRemote: false,
    ethernetPort: true,
    sideloadingApk: 'Vollständiger Google Play Store & offenes Android/Google TV',
    seniorSuitability: 'Mittel',
    bestFor: 'Anbieter-unabhängige Haushalte mit LAN-Anschluss und vielen Streaming-Apps',
  },
  {
    name: 'Apple TV 4K (3./4. Gen.)',
    os: 'tvOS',
    priceRangeEur: 'ab ca. 153 € (3. Gen.) / ca. 346–349 € (4. Gen.)',
    hasNumberKeys: false,
    numberKeysNote: 'Nein — Siri Remote ohne Ziffernblock',
    backlitRemote: false,
    ethernetPort: true,
    sideloadingApk: 'Apple App Store (kein Android-APK)',
    seniorSuitability: 'Mittel',
    bestFor: 'Heimkino-Nutzer mit Fokus auf präzise 50-Hz-Bildratenanpassung & Apple-Ökosystem',
  },
  {
    name: 'Amazon Fire TV Stick 2026 (Vega OS: HD 2026 / 4K Select)',
    os: 'Vega OS (Linux-basiert)',
    priceRangeEur: 'modellabhängig',
    hasNumberKeys: false,
    numberKeysNote: 'Nein — klassische Fire-TV-Fernbedienung ohne Zifferntasten',
    backlitRemote: false,
    ethernetPort: false,
    sideloadingApk: 'NEIN — kein Android, keine .apk-Dateien, kein klassisches Downloader-Sideloading',
    seniorSuitability: 'Niedrig',
    bestFor: 'Nur sinnvoll, wenn alle gewünschten deutschen TV-Apps explizit im Vega-Store verfügbar sind',
  },
];

export interface RegionalIsp {
  provider: string;
  region: string;
  productName: string;
  platformBackend: string;
  verifiedPrice: string;
  networkLockNote: string;
  highlights: string;
}

export const REGIONAL_ISPS: RegionalIsp[] = [
  {
    provider: 'Deutsche Glasfaser',
    region: 'Bundesweit (ländlicher FTTH-Ausbau)',
    productName: 'waipu.tv Perfect Plus Partneroption',
    platformBackend: 'waipu.tv B2B',
    verifiedPrice: '14,99 €/Monat',
    networkLockNote: 'Flexibel über waipu.tv nutzbar; optionaler 4K-Stick ca. 59,99 €',
    highlights: '270–300+ Sender, 300 Stunden Cloud-Aufnahme (doppelt so viel wie Standard), 4 Geräte',
  },
  {
    provider: 'M-net',
    region: 'Bayern (München, Nürnberg, Augsburg u. a.)',
    productName: 'M-net TVplus',
    platformBackend: 'Ocilion IPTV',
    verifiedPrice: 'abhängig vom M-net-Glasfaser-/DSL-Tarif',
    networkLockNote: 'An den regionalen M-net-Internetanschluss gebunden',
    highlights: '120+ Sender, Replay, Cloud-Aufnahme, Nutzung auf TV, Tablet und Smartphone',
  },
  {
    provider: 'NetCologne',
    region: 'Köln, Bonn, Aachen & Rheinland',
    productName: 'NetCologne NetTV',
    platformBackend: 'Zattoo B2B',
    verifiedPrice: 'ca. 9,99 €/Monat Basis (+ ca. 6,99 € HD-Option)',
    networkLockNote: 'An NetCologne-Anschluss gebunden (regionale Vertragsbindung)',
    highlights: 'ca. 80 Basis-Sender, optionale HD- und Fremdsprachenpakete (u. a. Türkisch)',
  },
  {
    provider: 'EWE',
    region: 'Nordwestdeutschland (Niedersachsen, Bremen, Brandenburg)',
    productName: 'EWE ZuhauseTV',
    platformBackend: 'Ocilion IPTV',
    verifiedPrice: '9,99 €/Monat (Box ca. 49,99 € einmalig)',
    networkLockNote: 'Setzt EWE-Internet-/Glasfaseranschluss voraus (monatlich kündbar)',
    highlights: '100+ Sender, 50 Stunden Cloud-Aufnahme, Mediatheken & App-Zugriff',
  },
];

export function calc24MonthTco(plan: ProviderPlan, includeMobile: boolean): {
  total24Months: number;
  effectiveMonthly: number;
  monthlyAddonApplied: number;
} {
  const addon = includeMobile && !plan.mobileIncluded ? plan.mobileAddonEur : 0;
  const promoMonths = Math.min(plan.promoMonths, 24);
  const regularMonths = 24 - promoMonths;
  const total24Months =
    promoMonths * (plan.promoPriceEur + addon) + regularMonths * (plan.regularPriceEur + addon);
  const effectiveMonthly = total24Months / 24;
  return {
    total24Months: Math.round(total24Months * 100) / 100,
    effectiveMonthly: Math.round(effectiveMonthly * 100) / 100,
    monthlyAddonApplied: addon,
  };
}

export function formatEur(value: number): string {
  return value.toLocaleString('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' €';
}
