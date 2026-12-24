import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Builds every logo, wordmark and icon file from the two transparent sources in .github/assets.
//   pnpm run brand
// sharp drops metadata unless asked to keep it, so none of the source's Canva details are published.

const ROOT = path.resolve(import.meta.dirname, '..');
const LOGO = path.join(ROOT, '.github/assets/logo.png');
const WORDMARK = path.join(ROOT, '.github/assets/wordmark.png');
const PUBLIC = path.join(ROOT, 'public');

// The site's paper colour (`surface`). Used where transparency would not work.
const PAPER = '#fbf9f5';
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

/** The box around everything that is visibly drawn (ignores all but invisible alpha). */
async function contentBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width;
  let top = info.height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] <= 2) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

const png = (image) => image.png({ compressionLevel: 9 }).toBuffer();
const save = async (name, buffer) => {
  await writeFile(path.join(PUBLIC, name), buffer);
  console.log(`public/${name}: ${(buffer.length / 1024).toFixed(1)} KB`);
};

/** An .ico file is a short directory followed by the images, which may be PNGs. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16;
    header.writeUInt8(size % 256, at); // width, where 0 means 256
    header.writeUInt8(size % 256, at + 1); // height
    header.writeUInt16LE(1, at + 4); // colour planes
    header.writeUInt16LE(32, at + 6); // bits per pixel
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const logoBox = await contentBox(LOGO);
const mark = await png(sharp(LOGO).extract(logoBox));

/** The trimmed mark centred on a square, filling `fill` of its width. */
async function square(size, fill, background = CLEAR) {
  const inner = Math.round(size * fill);
  const art = await png(sharp(mark).resize(inner, inner, { fit: 'contain', background: CLEAR }));
  const image = sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: art }]);
  return png(background === CLEAR ? image : sharp(await png(image)).removeAlpha());
}

// Browser icons: transparent, with about a 4% margin so the mark still reads at 16px.
const icons = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await square(size, 0.92) })));
await save('favicon.ico', ico(icons));
await save('favicon-96.png', await square(96, 0.92));
await save('favicon-192.png', await square(192, 0.92));

// iOS paints transparency black, so the home screen icon gets a solid background.
await save('apple-touch-icon.png', await square(180, 0.68, PAPER));

const ogMark = await png(sharp(mark).resize({ width: 379 }));
const ogCanvas = sharp({ create: { width: 1200, height: 630, channels: 4, background: PAPER } }).composite([
  { input: ogMark, gravity: 'centre' },
]);
await save('og-image.png', await png(sharp(await png(ogCanvas)).removeAlpha()));

// Navigation and footer: keeps the source's framing.
await save('assets/logo.webp', await sharp(LOGO).resize(500, 500).webp({ quality: 90, alphaQuality: 100 }).toBuffer());

// Press downloads
await save('assets/logo.png', await png(sharp(LOGO)));

const MARGIN = 60;
const wordmark = await png(
  sharp(WORDMARK)
    .extract(await contentBox(WORDMARK))
    .extend({ top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, background: CLEAR }),
);
await save('assets/wordmark.png', wordmark);
await save('assets/wordmark.webp', await sharp(wordmark).resize({ width: 900 }).webp({ quality: 90, alphaQuality: 100 }).toBuffer());

for (const name of ['logo.png', 'logo.webp', 'wordmark.png', 'wordmark.webp']) {
  const { width, height } = await sharp(path.join(PUBLIC, 'assets', name)).metadata();
  console.log(`assets/${name}: ${width} x ${height}`);
}
