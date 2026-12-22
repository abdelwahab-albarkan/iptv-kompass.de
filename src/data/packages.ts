export interface AccountTier {
  accounts: 1 | 2 | 3 | 4;
  priceUsd: number;
}

export interface PackagePlan {
  id: '3m' | '6m' | '12m';
  months: 3 | 6 | 12;
  title: string;
  badge: string;
  featured: boolean;
  prices: AccountTier[];
  points: string[];
}

export const WHATSAPP_NUMBER = '212625218443';
export const WHATSAPP_DISPLAY = '+212 625-218443';

export const PACKAGE_PLANS: PackagePlan[] = [
  {
    id: '3m',
    months: 3,
    title: '3 Monate',
    badge: '3 MONTHS',
    featured: false,
    prices: [
      { accounts: 1, priceUsd: 39.99 },
      { accounts: 2, priceUsd: 59.99 },
      { accounts: 3, priceUsd: 79.99 },
      { accounts: 4, priceUsd: 99.99 },
    ],
    points: [
      'Smart TV, Smartphone, Tablet, Stick & PC kompatibel',
      '1 bis 4 Accounts flexibel wählbar',
      '50-Hz-Optimierung für flüssige Live-Wiedergabe',
      'Schnelle Einrichtung ohne Receiver-Zwang',
    ],
  },
  {
    id: '6m',
    months: 6,
    title: '6 Monate',
    badge: '6 MONTHS',
    featured: false,
    prices: [
      { accounts: 1, priceUsd: 56.99 },
      { accounts: 2, priceUsd: 84.99 },
      { accounts: 3, priceUsd: 109.99 },
      { accounts: 4, priceUsd: 134.99 },
    ],
    points: [
      'Deutlich günstigerer Monatspreis als 3 Monate',
      'Alle gängigen TV-Apps, iOS, Android, Apple TV & Fire TV',
      '1 bis 4 parallele Accounts für Haushalt & unterwegs',
      'Inklusive persönlichem Geräte- & Bandbreiten-Check',
    ],
  },
  {
    id: '12m',
    months: 12,
    title: '12 Monate',
    badge: '12 MONTHS · BEST VALUE',
    featured: true,
    prices: [
      { accounts: 1, priceUsd: 79.99 },
      { accounts: 2, priceUsd: 119.99 },
      { accounts: 3, priceUsd: 149.99 },
      { accounts: 4, priceUsd: 179.99 },
    ],
    points: [
      'Bester Effektivpreis (ab $6.67 / Monat bei 1 Account)',
      'Multi-Device: Wohnzimmer-TV, Zweit-TV & Smartphone',
      'Bis zu 4 Accounts gleichzeitig für die ganze Familie',
      'Kompletter Einrichtungs- & FRITZ!Box-Optimierungs-Check',
    ],
  },
];

export function fmtUsd(val: number): string {
  return '$' + val.toFixed(2);
}
