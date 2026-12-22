/**
 * House look for the brand pictures: orange stays, every other colour turns into neutral grey.
 * Coral, amber and skin tones are pulled towards the brand orange; blue, green and violet lose their colour.
 */
import sharp from 'sharp';

const BRAND_HUE = 22;
const ORANGE = [235, 86, 0];

const smooth = (from, to, x) => {
  const t = Math.min(Math.max((x - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
};

/** 1 for reds to ambers, fading to 0 towards pink and yellow-green */
const warmth = (hue) => {
  const h = hue > 180 ? hue - 360 : hue;
  return smooth(-22, 4, h) * (1 - smooth(46, 62, h));
};

/** Takes a sharp pipeline (already resized) and returns a graded one */
export async function gradeToOrange(picture) {
  const { data, info } = await picture.removeAlpha().raw().toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, b);
    const chroma = max - Math.min(r, g, b);
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    let hue = 0;
    if (chroma) {
      if (max === r) hue = 60 * (((g - b) / chroma + 6) % 6);
      else if (max === g) hue = 60 * ((b - r) / chroma + 2);
      else hue = 60 * ((r - g) / chroma + 4);
    }
    // Nearly grey pixels go fully grey, otherwise compression blocks in white walls would show
    const weight = warmth(hue) * smooth(10, 44, chroma);
    const signed = hue > 180 ? hue - 360 : hue;
    const target = BRAND_HUE + (signed - BRAND_HUE) * 0.4;

    // Same brightness and strength, but on the brand hue
    const low = max - chroma;
    const middle = low + (chroma * Math.min(Math.max(target, 0), 60)) / 60;
    const grey = luma * 0.94;
    const deep = 0.93; // the brand orange is a dark one
    data[i] = grey + (max * deep - grey) * weight;
    data[i + 1] = grey + (middle * deep - grey) * weight;
    data[i + 2] = grey + (low * deep - grey) * weight;
  }

  return sharp(data, { raw: info });
}

/** For line art on a dark ground: black through orange to white, by brightness alone */
export async function inkInOrange(picture) {
  const { data, info } = await picture.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const levels = [];
  for (let i = 0; i < data.length; i += 3) levels.push(Math.max(data[i], data[i + 1], data[i + 2]));
  const sorted = Uint8Array.from(levels).sort();
  const [black, white] = [sorted[Math.floor(sorted.length * 0.3)], sorted[Math.floor(sorted.length * 0.998)]];

  levels.forEach((level, pixel) => {
    const light = Math.min(Math.max((level - black) / (white - black), 0), 1);
    const glow = Math.min(light / 0.75, 1) ** 1.35;
    const core = Math.max((light - 0.75) / 0.25, 0) * 0.45;
    ORANGE.forEach((value, c) => (data[pixel * 3 + c] = value * glow + (255 - value) * core));
  });
  return sharp(data, { raw: info });
}
