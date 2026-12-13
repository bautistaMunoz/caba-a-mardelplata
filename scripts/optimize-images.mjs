// Convierte las fotos de ./assets a WebP en varios anchos dentro de ./public/img
// y genera src/data/images.generated.json (medidas + placeholder borroso).
//
// Uso: npm run images
// Para sumar una foto: copiala en assets/<carpeta>/, corré `npm run images`
// y agregala en src/data/site.ts.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets");
const OUT = path.join(ROOT, "public", "img");
const MANIFEST = path.join(ROOT, "src", "data", "images.generated.json");

// Tienen que coincidir con deviceSizes + imageSizes de next.config.ts
const WIDTHS = [240, 360, 480, 800, 1200, 1600, 2000];
const MAX = 2000;
const FOLDERS = ["cabana-1-dormitorio", "cabana-2-dormitorios", "exteriores", "videos"];
// En assets/videos solo se procesan las portadas (*-poster.jpg); los mp4 los copia scripts/copy-videos.mjs
const accept = (folder, f) =>
  /\.(jpe?g|png|webp)$/i.test(f) && (folder !== "videos" || /-poster\.(jpe?g|png|webp)$/i.test(f));

const manifest = {};

for (const folder of FOLDERS) {
  const dir = path.join(SRC, folder);
  let files = [];
  try {
    files = (await fs.readdir(dir)).filter((f) => accept(folder, f));
  } catch {
    continue;
  }
  await fs.mkdir(path.join(OUT, folder), { recursive: true });

  for (const file of files) {
    const name = file.replace(/\.[^.]+$/, "");
    const input = sharp(path.join(dir, file)).rotate(); // respeta EXIF
    const meta = await input.metadata();
    const portrait = (meta.orientation ?? 1) >= 5;
    const origW = Math.min(portrait ? meta.height : meta.width, MAX);
    const origH = Math.round(((portrait ? meta.width : meta.height) * origW) / (portrait ? meta.height : meta.width));

    for (const w of WIDTHS) {
      // Si la foto es más chica que el ancho pedido, se guarda en su tamaño original
      // con el nombre del ancho pedido (así el loader siempre encuentra un archivo).
      const target = Math.min(w, origW);
      await input
        .clone()
        .resize({ width: target, withoutEnlargement: true })
        .webp({ quality: 74, effort: 5 })
        .toFile(path.join(OUT, folder, `${name}-${w}.webp`));
    }

    const blur = await input.clone().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    const key = `/img/${folder}/${name}`;
    manifest[key] = {
      width: origW,
      height: origH,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    console.log("✓", key, `${origW}×${origH}`);
  }
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${Object.keys(manifest).length} imágenes → ${path.relative(ROOT, MANIFEST)}`);
