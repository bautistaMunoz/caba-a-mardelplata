"use client";

import { useCallback, useState } from "react";
import type { Photo as PhotoData } from "@/data/types";
import { Lightbox } from "./Lightbox";
import { PhotoCarousel } from "./PhotoCarousel";
import { PhotoThumb } from "./PhotoThumb";

/**
 * Galería de una cabaña: carrusel (PhotoCarousel) en mobile y grilla en desktop (≥ 768 px).
 * Cada foto abre el lightbox.
 */
export function CabinGallery({ photos, label }: { photos: PhotoData[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  // Grilla de 4 columnas: la 1ª foto ocupa 2×2. Si la última fila queda incompleta,
  // las últimas fotos se ensanchan (2 columnas) para cerrarla sin huecos.
  const n = photos.length;
  const extra = (4 - ((n + 3) % 4)) % 4;
  const isWide = (i: number) => i > 0 && i >= n - extra;

  return (
    <div>
      {/* Mobile: carrusel */}
      <div className="md:hidden">
        <PhotoCarousel photos={photos} label={label} onOpen={setIndex} />
      </div>

      {/* Desktop: grilla editorial (la primera foto ocupa dos filas) */}
      <ul aria-label={`Fotos: ${label}`} className="hidden grid-cols-4 gap-3 md:grid lg:gap-4">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : isWide(i) ? "col-span-2" : ""}>
            <PhotoThumb
              photo={p}
              onOpen={() => setIndex(i)}
              className={i === 0 ? "h-full min-h-80" : isWide(i) ? "aspect-[2/1]" : "aspect-square"}
              sizes={i === 0 || isWide(i) ? "(min-width: 1280px) 640px, 50vw" : "(min-width: 1280px) 320px, 25vw"}
            />
          </li>
        ))}
      </ul>

      <Lightbox photos={photos} index={index} onClose={close} onChange={setIndex} />
    </div>
  );
}
