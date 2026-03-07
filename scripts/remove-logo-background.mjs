/**
 * Removes black background from threadsail logo PNG (makes black pixels transparent).
 * Run: node scripts/remove-logo-background.mjs
 */
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");
const srcPath = join(publicDir, "threadsail-logo-source.png");
const outPath = join(publicDir, "threadsail-logo.png");

// Threshold: pixels with R,G,B all below this become transparent
const BLACK_THRESHOLD = 45;

const image = sharp(srcPath);
const meta = await image.metadata();
const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (r <= BLACK_THRESHOLD && g <= BLACK_THRESHOLD && b <= BLACK_THRESHOLD) {
    data[i + 3] = 0; // set alpha to 0
  }
}

await sharp(data, {
  raw: {
    width,
    height,
    channels: 4,
  },
})
  .png()
  .toFile(outPath);

console.log("Logo written to public/threadsail-logo.png (background removed).");
