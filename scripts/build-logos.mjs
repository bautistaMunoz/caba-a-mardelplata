// Vectoriza los logos JPG (fondo blanco) a SVG transparentes, separando
// la capa verde (árbol / "CABAÑAS") de la capa gris (cabaña / "TIERRAFIEL").
// Genera también favicon, apple-icon e imagen OG.
//
// Uso: npm run logos
import sharp from "sharp";
import potrace from "potrace";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOGO_DIR = path.join(ROOT, "assets", "logo");
const OUT = path.join(ROOT, "public", "brand");
const APP = path.join(ROOT, "src", "app");

const COLORS = {
  light: { green: "#4CAF5A", grey: "#8F867C" }, // para fondos claros
  dark: { green: "#A9D8A0", grey: "#F1E8DA" }, // para fondo verde-bosque
};
const BOSQUE = "#4C6C69";
const SCALE = 4; // se agranda antes de trazar para suavizar curvas

/**
 * Arma una máscara continua (negro = tinta) a partir de una función que devuelve
 * la "intensidad de tinta" (0..1) de cada píxel. Al ser continua, potrace
 * ubica los bordes con precisión subpíxel y las curvas salen lisas.
 */
async function mask(file, strength, crop) {
  let img = sharp(path.join(LOGO_DIR, file));
  if (crop) img = img.extract(crop);
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = strength(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    out[i] = Math.round(255 * (1 - Math.max(0, Math.min(1, v))));
  }
  const png = await sharp(out, { raw: { width: info.width, height: info.height, channels: 1 } })
    .resize({ width: info.width * SCALE, kernel: "cubic" })
    .blur(SCALE * 0.6)
    .png()
    .toBuffer();
  return { png, width: info.width * SCALE, height: info.height * SCALE };
}

function trace(png) {
  return new Promise((resolve, reject) => {
    const p = new potrace.Potrace();
    p.setParameters({ threshold: 128, turdSize: 200, optTolerance: 0.6, alphaMax: 1 });
    p.loadImage(png, (err) => {
      if (err) return reject(err);
      // getPathTag devuelve <path d="..." ...>; nos quedamos con el atributo d
      const tag = p.getPathTag("#000");
      resolve(tag.match(/ d="([^"]+)"/)[1]);
    });
  });
}

const clamp = (v) => Math.max(0, Math.min(1, v));
// Logo sobre fondo blanco
const isGreen = (r, g, b) => clamp((g - Math.max(r, b) + 2) / 45);
const isGrey = (r, g, b) => clamp((238 - (r + g + b) / 3) / 85) * (1 - isGreen(r, g, b));

async function build(file, name, crop, pickGreen = isGreen, pickGrey = isGrey) {
  const green = await mask(file, pickGreen, crop);
  const grey = await mask(file, pickGrey, crop);
  const dGreen = await trace(green.png);
  const dGrey = await trace(grey.png);
  const { width, height } = green;

  // viewBox ajustado al contenido real (bounding box de las dos capas)
  const bbox = await contentBox([green.png, grey.png], width, height);
  const pad = 4 * SCALE;
  const vb = [bbox.x - pad, bbox.y - pad, bbox.w + pad * 2, bbox.h + pad * 2].join(" ");

  for (const [variant, c] of Object.entries(COLORS)) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Cabañas Tierrafiel">` +
      `<path fill="${c.grey}" d="${dGrey}"/>` +
      `<path fill="${c.green}" d="${dGreen}"/>` +
      `</svg>\n`;
    const suffix = variant === "light" ? "" : "-claro";
    await fs.writeFile(path.join(OUT, `${name}${suffix}.svg`), svg);
  }
  console.log("✓", name, vb);
  return { vb: vb.split(" ").map(Number) };
}

async function contentBox(pngs, width, height) {
  let x0 = width, y0 = height, x1 = 0, y1 = 0;
  for (const png of pngs) {
    const { data } = await sharp(png).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++)
        if (data[y * width + x] < 128) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

await fs.mkdir(OUT, { recursive: true });

// logo-completo.jpg trae un borde gris de captura arriba y a la izquierda: se recorta.
await build("logo-completo.jpg", "logo", { left: 20, top: 12, width: 1250, height: 560 });
// El isotipo se toma de la versión oscura (más resolución): verde brillante + trazos crema.
// Isotipo sobre fondo verde grisáceo (#4C6C69 aprox.)
const isBrightGreen = (r, g, b) => clamp((g - Math.max(r, b) - 15) / 110);
const isCream = (r, g, b) => clamp((r - 95) / 130) * (1 - isBrightGreen(r, g, b));
await build("isotipo-fondo-oscuro.jpg", "isotipo", undefined, isBrightGreen, isCream);

// ---- Favicon / apple-icon: isotipo claro sobre verde-bosque ----
const iso = await fs.readFile(path.join(OUT, "isotipo-claro.svg"));
async function icon(size, radius, file) {
  const inner = Math.round(size * 0.72);
  const glyph = await sharp(iso, { density: 150 }).resize({ height: inner, width: inner, fit: "contain", background: "#0000" }).png().toBuffer();
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" rx="${radius}" fill="${BOSQUE}"/></svg>`,
  );
  await sharp(bg).composite([{ input: glyph, gravity: "center" }]).png().toFile(file);
}
await icon(512, 96, path.join(APP, "icon.png"));
await icon(180, 0, path.join(APP, "apple-icon.png"));
console.log("✓ icon.png / apple-icon.png");

// ---- Imagen OG 1200×630: foto de la pileta a la izquierda, logo a la derecha ----
const photo = await sharp(path.join(ROOT, "assets", "exteriores", "01-piscina-deck-reposeras.jpg"))
  .resize({ width: 520, height: 630, fit: "cover", position: "right" })
  .toBuffer();
const logo = await sharp(await fs.readFile(path.join(OUT, "logo-claro.svg")), { density: 80 })
  .resize({ width: 580 })
  .png()
  .toBuffer();
const ogBg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${BOSQUE}"/></svg>`,
);
await sharp(ogBg)
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: logo, left: 560, top: 315 - Math.round((await sharp(logo).metadata()).height / 2) },
  ])
  .jpeg({ quality: 84 })
  .toFile(path.join(ROOT, "public", "og.jpg"));
console.log("✓ og.jpg");
