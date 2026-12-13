"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryCategory, Photo } from "@/data/types";
import { imageMeta } from "@/lib/images";
import { Lightbox } from "./Lightbox";
import { PhotoCarousel } from "./PhotoCarousel";

type GalleryPhoto = Photo & { category: Exclude<GalleryCategory, "todas"> };

/**
 * Galería general con filtros y lightbox sobre las fotos filtradas.
 * - Mobile (< 768 px): carrusel de una foto por vez (PhotoCarousel).
 * - Desktop (≥ 768 px): grilla tipo masonry (columnas CSS).
 */
export function MasonryGallery({
  photos,
  filters,
}: {
  photos: GalleryPhoto[];
  filters: readonly { id: GalleryCategory; label: string }[];
}) {
  const [filter, setFilter] = useState<GalleryCategory>("todas");
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  const visible = useMemo(
    () => (filter === "todas" ? photos : photos.filter((p) => p.category === filter)),
    [filter, photos],
  );
  const activeLabel = filters.find((f) => f.id === filter)?.label ?? "";

  return (
    <div>
      <FilterChips filters={filters} active={filter} onChange={setFilter} />

      <p className="sr-only" aria-live="polite">
        {visible.length} fotos
      </p>

      {/* Mobile: carrusel. La key hace que al cambiar de filtro vuelva a la primera foto. */}
      <div className="mt-8 md:hidden">
        <PhotoCarousel key={filter} photos={visible} label={activeLabel} onOpen={setIndex} />
      </div>

      {/* Desktop: masonry */}
      <ul className="mt-8 hidden columns-2 gap-4 md:block lg:columns-3">
        {visible.map((p, i) => {
          const meta = imageMeta(p.src);
          return (
            <li key={p.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ampliar foto: ${p.alt}`}
                className="group relative block w-full overflow-hidden rounded-sm bg-menta"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={meta.width}
                  height={meta.height}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  placeholder="blur"
                  blurDataURL={meta.blurDataURL}
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-crema/90 text-tinta opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox photos={visible} index={index} onClose={close} onChange={setIndex} />
    </div>
  );
}

/**
 * Chips de filtro. En mobile van en una sola fila con scroll horizontal y un fade
 * en el borde derecho (se apaga al llegar al final). Desde 640 px se acomodan en varias filas.
 */
function FilterChips({
  filters,
  active,
  onChange,
}: {
  filters: readonly { id: GalleryCategory; label: string }[];
  active: GalleryCategory;
  onChange: (id: GalleryCategory) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const check = () => setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={row}
        role="group"
        aria-label="Filtrar fotos"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters.map((f) => {
          const isActive = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(f.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-[0.82rem] whitespace-nowrap transition-colors duration-300 sm:px-5 sm:text-sm ${
                isActive
                  ? "border-bosque bg-bosque text-crema"
                  : "border-bisonte/50 text-tinta hover:border-bosque hover:bg-menta"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -right-5 w-14 bg-gradient-to-l from-crema to-transparent transition-opacity duration-300 sm:hidden ${
          atEnd ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
