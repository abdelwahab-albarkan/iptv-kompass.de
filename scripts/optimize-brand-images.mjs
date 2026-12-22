/**
 * Creates the responsive WebP versions the site serves from the PNG masters in
 * public/images/brand/, graded to black, grey and orange (see grade.mjs). The masters stay untouched. Run `npm run images:brand` after adding or replacing a master.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gradeToOrange, inkInOrange } from './grade.mjs';

const brandDir = path.resolve('public/images/brand');
const editorialDir = path.resolve('public/images/editorial');

// Keep in sync with BRAND_WIDTHS in src/config/images.ts
const WIDTHS = [640, 960, 1536];

// Pictures from the first version of the site: line art is redrawn in orange, photos are graded
const LINE_ART = ['iptv-legal-deutschland-waage', 'iptv-m3u-senderliste-recht', 'wlan-signal-5ghz-iptv'];
const PHOTOS = ['tuerkische-sender-familie-tv', 'nebenkostenprivileg-kabel-wechsel', 'alter-fernseher-hdmi-stick'];

const masters = fs.readdirSync(brandDir).filter((file) => file.endsWith('.png'));

await Promise.all(
  masters.flatMap((file) =>
    WIDTHS.map(async (width) => {
      const graded = await gradeToOrange(sharp(path.join(brandDir, file)).resize({ width }));
      await graded.webp({ quality: 80 }).toFile(path.join(brandDir, file.replace(/\.png$/, `-${width}.webp`)));
    })
  )
);

await Promise.all(
  [...LINE_ART, ...PHOTOS].map(async (name) => {
    const master = sharp(path.join(editorialDir, `${name}.webp`));
    const picture = await (LINE_ART.includes(name) ? inkInOrange(master) : gradeToOrange(master));
    await picture.webp({ quality: 82 }).toFile(path.join(brandDir, `${name}-orange.webp`));
  })
);

console.log(`${masters.length} Bildvorlagen in ${WIDTHS.length} Größen, ${LINE_ART.length + PHOTOS.length} ältere Bilder umgefärbt.`);
