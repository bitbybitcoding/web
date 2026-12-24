import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Converts source images in .github/assets to the webp files served from public/assets.
//   pnpm run images                                  convert everything listed below
//   pnpm run images "HWAH.png" jace_profile.jpeg     convert only these (any file in .github/assets)
//
// logo.png and wordmark.png are the brand sources: `pnpm run brand` builds from them.

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE_DIR = path.join(ROOT, '.github/assets');
const OUTPUT_DIR = path.join(ROOT, 'public/assets');

// maaya_profile.jpg is left out because its webp was cropped by hand.
const JPEG_FILES = [
  'ashton_profile.jpeg',
  'boonhow_profile.jpeg',
  'bootcamp_photo.jpeg',
  'brian_profile.jpeg',
  'changemakersguild.jpeg',
  'cheeheng_profile.jpeg',
  'csm_class_frombackleft_term1.jpeg',
  'educado.jpeg',
  'joel_profile.jpeg',
  'kevin_profile.jpeg',
  'kevin_teaching.jpeg',
  'neil_profile.jpeg',
  'nicholas_profile.jpeg',
  'pann_profile.jpeg',
  'pratik_profile.jpeg',
  'raghav_profile.jpeg',
  'renae_profile.jpeg',
  'scape_class_frombackmiddle_term1.jpeg',
  'scape_class_pannbrianselfie_term1.jpeg',
  'scape_class_pannteaching_term1.jpeg',
  'scape_class_pannteachingzoomed_term1.jpeg',
  'scape_class_term1.jpeg',
  'sgpo.jpeg',
  'soristic.jpeg',
  'stickem.jpeg',
  'suki_profile.jpeg',
  'suki_teaching_whiteboard.jpeg',
  'tutor_debate_session.jpeg',
  'wework.jpeg',
  'wework_class_brianteaching_term1.jpeg',
  'wework_class_frombackleft_term1.jpeg',
  'wework_class_frombackmiddle_term1.jpeg',
  'wework_class_frombackright2_term1.jpeg',
  'wework_class_frombackright_term1.jpeg',
  'wework_class_hackathonfrombackleft_term1.jpeg',
  'wework_class_hackathongroupzoomed_term1.jpeg',
  'wework_class_mrchriszoomed_term1.jpeg',
  'wework_class_mrridzwandiscussionzoomed_term1.jpeg',
  'wework_class_mrridzwanzoomed_term1.jpeg',
  'wework_class_nicholasguiding_term1.jpeg',
  'wework_class_nicholastutoringcloseup_term1.jpeg',
  'wework_class_panelfrombackleft_term1.jpeg',
  'wework_class_panelfrombackright_term1.jpeg',
  'wework_class_panelhongpengzoomed_term1.jpeg',
  'wework_class_pratikteachingzoomed_term1.jpeg',
  'wework_class_term1.jpeg',
  'wework_class_wholepanel_term1.jpeg',
  'yixiang_profile.jpeg',
  'zoomed_in_kevin_teaching.jpeg',
  'katherine_profile.jpeg',
  'junin_profile.jpeg',
  'jace_profile.jpeg',
  'Jerry_profile.jpeg',
  'Ismaili.jpeg',
  'BV Zone D RN.jpeg',
];

const PNG_FILES = [
  'MCCY_profile.png',
  'bagus_together.png',
  'csm_academy.png',
  'dibs.png',
  'msf.png',
  'nvpc.png',
  'scape.png',
  'sgsocialsupport.png',
  'tote_board.png',
  'vjc.png',
  'HWAH.png',
];

// Other formats (e.g. AVIF) re-encoded to webp at the PNG quality.
const OTHER_FILES = ['PA Logo.avif'];

const WEBP_FILES = ['clubrainbow.webp', 'temasek_foundation.webp'];

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

// Source files whose names have spaces or odd casing get a clean output name.
const OUTPUT_NAMES = {
  'Jerry_profile.jpeg': 'jerry_profile.webp',
  'Ismaili.jpeg': 'ismaili.webp',
  'BV Zone D RN.jpeg': 'bv_zone_d_rn.webp',
  'HWAH.png': 'hwah.webp',
  'PA Logo.avif': 'pa_logo.webp',
};

// Source files that are far larger than they are ever displayed get downscaled (max width in px).
const MAX_WIDTHS = {
  'HWAH.png': 800,
};

// Crops as fractions of the source image (left, top, width, height), applied before resizing.
// renae_profile.jpeg is a phone screenshot with black bars above and below the photo.
const CROPS = {
  'renae_profile.jpeg': { left: 0, top: 0.3125, width: 0.652, height: 0.375 },
};

async function applyCrop(image, crop) {
  if (!crop) return image;
  const { width, height } = await image.metadata();
  return image.extract({
    left: Math.round(crop.left * width),
    top: Math.round(crop.top * height),
    width: Math.round(crop.width * width),
    height: Math.round(crop.height * height),
  });
}

function toWebpName(fileName) {
  return OUTPUT_NAMES[fileName] ?? `${fileName.replace(/\.[^.]+$/, '')}.webp`;
}

// webp sources are copied as they are; photos compress harder than logos and graphics.
function qualityFor(fileName) {
  if (/\.webp$/i.test(fileName)) return undefined;
  return /\.jpe?g$/i.test(fileName) ? 82 : 90;
}

function formatSavings(originalSize, outputSize) {
  const savings = ((1 - outputSize / originalSize) * 100).toFixed(1);
  return `${savings}%`;
}

async function processFile(fileName, quality) {
  const originalBuffer = await readFile(path.join(SOURCE_DIR, fileName));
  const outputName = toWebpName(fileName);
  const outputPath = path.join(OUTPUT_DIR, outputName);

  const maxWidth = MAX_WIDTHS[fileName];
  const outputBuffer = quality
    ? await (await applyCrop(sharp(originalBuffer), CROPS[fileName]))
        .resize({ width: maxWidth ?? 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
        .webp({ quality })
        .toBuffer()
    : originalBuffer;

  await writeFile(outputPath, outputBuffer);

  console.log(
    `${fileName} -> ${outputName}: ${formatBytes(originalBuffer.length)} -> ${formatBytes(outputBuffer.length)} (${formatSavings(
      originalBuffer.length,
      outputBuffer.length,
    )})`,
  );
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const requested = process.argv.slice(2).filter((arg) => arg !== '--');
  const files = requested.length
    ? requested.map((name) => path.basename(name))
    : [...JPEG_FILES, ...PNG_FILES, ...OTHER_FILES, ...WEBP_FILES];

  for (const fileName of files) {
    if (['logo.png', 'wordmark.png'].includes(fileName)) throw new Error(`${fileName} is built by "pnpm run brand"`);

    await processFile(fileName, qualityFor(fileName));
  }

  console.log('Done.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
