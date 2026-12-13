// Copia los videos de ./assets/videos a ./public/videos.
// Las portadas (*-poster.jpg) las procesa `npm run images` (WebP en varios anchos).
//
// Uso: npm run videos
// Los videos tienen que llegar ya comprimidos: ver README → "Videos".
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets", "videos");
const OUT = path.join(ROOT, "public", "videos");
const WARN_MB = 12;

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => /\.(mp4|webm)$/i.test(f));

for (const f of files) {
  const from = path.join(SRC, f);
  const { size } = await fs.stat(from);
  await fs.copyFile(from, path.join(OUT, f));
  const mb = size / 1e6;
  console.log(`✓ ${f} (${mb.toFixed(1)} MB)${mb > WARN_MB ? "  ⚠ pesado: conviene comprimirlo" : ""}`);
}
console.log(`\n${files.length} videos → public/videos`);
