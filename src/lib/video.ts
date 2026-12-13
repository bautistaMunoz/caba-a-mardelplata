import type { Video } from "@/data/types";

/** URL de la portada (WebP generado por `npm run images`) en un ancho razonable para cada formato. */
export function posterUrl(video: Pick<Video, "poster" | "format">) {
  const { poster, format } = video;
  if (!poster.startsWith("/img/") || /\.\w+$/.test(poster)) return poster;
  return `${poster}-${format === "vertical" ? 800 : 1200}.webp`;
}

/** true si el navegador pidió ahorro de datos (Chrome/Android). */
export function prefersSaveData() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData);
}
