import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const BASE_URL = 'https://raw.githubusercontent.com/bitbybitcoding/web/main/.github/assets/';
const OUTPUT_DIR = path.resolve('public/assets');

const JPEG_FILES = [
  'MCCY.jpeg',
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
  'logo.png',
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

async function downloadFile(fileName) {
  const response = await fetch(`${BASE_URL}${encodeURIComponent(fileName)}`);
  if (!response.ok) {
    throw new Error(`Failed to download ${fileName}: ${response.status} ${response.statusText}`);
  }
  return Buffer.from(await response.arrayBuffer());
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

function formatSavings(originalSize, outputSize) {
  const savings = ((1 - outputSize / originalSize) * 100).toFixed(1);
  return `${savings}%`;
}

async function processFile(fileName, quality) {
  const originalBuffer = await downloadFile(fileName);
  const outputName = toWebpName(fileName);
  const outputPath = path.join(OUTPUT_DIR, outputName);

  const maxWidth = MAX_WIDTHS[fileName];
  const outputBuffer = quality
    ? await (await applyCrop(sharp(originalBuffer), CROPS[fileName]))
        .resize(maxWidth ? { width: maxWidth, withoutEnlargement: true } : undefined)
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

  // Optional: pass source file names as arguments to convert only those,
  // e.g. `node scripts/convert-images.mjs "HWAH.png" jace_profile.jpeg`.
  const only = new Set(process.argv.slice(2));
  const selected = (files) => (only.size ? files.filter((f) => only.has(f)) : files);

  for (const fileName of selected(JPEG_FILES)) {
    await processFile(fileName, 82);
  }

  for (const fileName of selected([...PNG_FILES, ...OTHER_FILES])) {
    await processFile(fileName, 90);
  }

  for (const fileName of selected(WEBP_FILES)) {
    await processFile(fileName);
  }

  console.log('Done.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
