import manifest from "@/data/images.generated.json";

type Meta = { width: number; height: number; blurDataURL: string };

const data = manifest as Record<string, Meta>;

/** Medidas y placeholder borroso de una foto generada por `npm run images`. */
export function imageMeta(src: string): Meta {
  const meta = data[src];
  if (!meta) {
    throw new Error(`Imagen no encontrada: ${src}. ¿Corriste "npm run images"?`);
  }
  return meta;
}

export function isPortrait(src: string): boolean {
  const { width, height } = imageMeta(src);
  return height > width;
}
