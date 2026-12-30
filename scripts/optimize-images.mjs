import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('assets-raw');
const OUT_DIR = path.resolve('public/images');

const TARGET_WIDTHS = {
  'hero-spread': [480, 640, 840, 1080, 1600],
  'cafe-interior': [480, 640, 840, 1080, 1600],
  default: [480, 840],
};

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = await fs.readdir(RAW_DIR);
  const imageFiles = files.filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

  if (!imageFiles.length) {
    console.log('No raw images found in assets-raw/');
    return;
  }

  for (const file of imageFiles) {
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    const inputPath = path.join(RAW_DIR, file);
    const widths = TARGET_WIDTHS[base] || TARGET_WIDTHS.default;
    const meta = await sharp(inputPath).metadata();

    const srcStat = await fs.stat(inputPath);

    for (const width of widths) {
      const targetWidth = Math.min(width, meta.width || width);
      const outPath = path.join(OUT_DIR, `${base}-${width}.webp`);
      try {
        const outStat = await fs.stat(outPath);
        if (outStat.mtimeMs >= srcStat.mtimeMs) continue;
      } catch {
        // File does not exist yet
      }
      const info = await sharp(inputPath)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: width >= 1200 ? 80 : 78, effort: 5 })
        .toFile(outPath);
      console.log(
        `Generated ${path.basename(outPath)} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`
      );
    }

    // Also create a default fallback webp at the largest target width
    const mainWidth = widths[widths.length - 1];
    const mainOut = path.join(OUT_DIR, `${base}.webp`);
    try {
      const mainStat = await fs.stat(mainOut);
      if (mainStat.mtimeMs >= srcStat.mtimeMs) continue;
    } catch {
      // File does not exist yet
    }
    const mainInfo = await sharp(inputPath)
      .resize({ width: Math.min(mainWidth, meta.width || mainWidth), withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(mainOut);
    console.log(
      `Generated ${path.basename(mainOut)} (${mainInfo.width}x${mainInfo.height}, ${(mainInfo.size / 1024).toFixed(1)} KB)`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
