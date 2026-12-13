"use client";

// Loader de next/image para el export estático.
// Las fotos se generan con `npm run images` como /img/<carpeta>/<nombre>-<ancho>.webp
// para cada uno de estos anchos (deben coincidir con next.config.ts).
const WIDTHS = [240, 360, 480, 800, 1200, 1600, 2000];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  // Archivos comunes (svg, jpg en /public, etc.) se sirven tal cual.
  if (!src.startsWith("/img/") || /\.\w+$/.test(src)) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${src}-${w}.webp`;
}
