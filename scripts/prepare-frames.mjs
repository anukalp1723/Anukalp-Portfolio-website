import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const INPUT_DIR = path.join(ROOT, 'Man_turning_head_smiling_2a5298df_1080p-jpg-frames');
const OUTPUT_DIR = path.join(ROOT, 'public', 'hero-frames');

const TARGET_WIDTH = 1600;
const TARGET_HEIGHT = 900;
const WEBP_QUALITY = 84;

async function main() {
  if (!fs.existsSync(INPUT_DIR)) {
    console.error(`Source frames directory not found: ${INPUT_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const files = fs
    .readdirSync(INPUT_DIR)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  if (files.length === 0) {
    console.error('No source image frames found.');
    process.exit(1);
  }

  // Sample surrounding dark studio backdrop color and create a 1600x900 feathered patch
  const sampleStats = await sharp(path.join(INPUT_DIR, files[0]))
    .extract({ left: 1820, top: 960, width: 60, height: 60 })
    .stats();
  const r = Math.round(sampleStats.channels[0].mean);
  const g = Math.round(sampleStats.channels[1].mean);
  const b = Math.round(sampleStats.channels[2].mean);
  const bgHex = `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;

  const maskSvg = Buffer.from(`
    <svg width="${TARGET_WIDTH}" height="${TARGET_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cornerFade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${bgHex}" stop-opacity="1" />
          <stop offset="60%" stop-color="${bgHex}" stop-opacity="0.98" />
          <stop offset="100%" stop-color="${bgHex}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="1450" cy="746" rx="115" ry="110" fill="url(#cornerFade)" />
    </svg>
  `);

  console.log(`Converting ${files.length} frames to ${TARGET_WIDTH}x${TARGET_HEIGHT} WebP (mask fill ${bgHex})...`);

  let totalBytes = 0;
  for (let i = 0; i < files.length; i++) {
    const srcPath = path.join(INPUT_DIR, files[i]);
    const indexStr = String(i + 1).padStart(4, '0');
    const outPath = path.join(OUTPUT_DIR, `frame_${indexStr}.webp`);

    const info = await sharp(srcPath)
      .resize(TARGET_WIDTH, TARGET_HEIGHT, { fit: 'cover' })
      .composite([{ input: maskSvg, blend: 'over' }])
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toFile(outPath);

    totalBytes += info.size;
  }

  console.log(
    `Done! Generated ${files.length} WebP frames in public/hero-frames (${(totalBytes / (1024 * 1024)).toFixed(2)} MB total).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
