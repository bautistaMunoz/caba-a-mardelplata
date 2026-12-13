"use client";

import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import type { Photo as PhotoData } from "@/data/types";
import { Lightbox } from "./Lightbox";
import { Photo } from "./Photo";

/**
 * Galería de una cabaña: carrusel deslizable (scroll-snap) en mobile y grilla en desktop.
 * Cada foto abre el lightbox.
 */
export function CabinGallery({ photos, label }: { photos: PhotoData[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const track = useRef<HTMLUListElement>(null);

  // Grilla de 4 columnas: la 1ª foto ocupa 2×2. Si la última fila queda incompleta,
  // las últimas fotos se ensanchan (2 columnas) para cerrarla sin huecos.
  const n = photos.length;
  const extra = (4 - ((n + 3) % 4)) % 4;
  const isWide = (i: number) => i > 0 && i >= n - extra;

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      {/* Mobile: carrusel */}
      <div className="relative md:hidden">
        <ul
          ref={track}
          aria-label={`Fotos de la ${label}`}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8"
        >
          {photos.map((p, i) => (
            <li key={p.src} className="w-[78%] shrink-0 snap-center sm:w-[60%]">
              <Thumb photo={p} onOpen={() => setIndex(i)} className="aspect-[4/5]" sizes="80vw" />
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs tracking-widest text-bisonte-texto uppercase">Deslizá para ver más</p>
          <div className="flex gap-2">
            <ArrowButton dir={-1} onClick={() => scrollBy(-1)} />
            <ArrowButton dir={1} onClick={() => scrollBy(1)} />
          </div>
        </div>
      </div>

      {/* Desktop: grilla editorial (la primera foto ocupa dos filas) */}
      <ul aria-label={`Fotos de la ${label}`} className="hidden grid-cols-4 gap-3 md:grid lg:gap-4">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : isWide(i) ? "col-span-2" : ""}>
            <Thumb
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

export function Thumb({
  photo,
  onOpen,
  className,
  sizes,
}: {
  photo: PhotoData;
  onOpen: () => void;
  className: string;
  sizes: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block w-full overflow-hidden rounded-sm bg-menta ${className}`}
      aria-label={`Ampliar foto: ${photo.alt}`}
    >
      <Photo
        photo={photo}
        sizes={sizes}
        className="transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-crema/90 text-tinta opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Expand className="size-4" strokeWidth={1.5} />
      </span>
    </button>
  );
}

function ArrowButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  const Icon = dir === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Fotos siguientes" : "Fotos anteriores"}
      className="grid size-11 place-items-center rounded-full border border-bisonte/50 text-tinta hover:bg-menta"
    >
      <Icon className="size-5" strokeWidth={1.4} aria-hidden="true" />
    </button>
  );
}
