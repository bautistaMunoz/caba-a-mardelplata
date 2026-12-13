"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import type { GalleryCategory, Photo } from "@/data/types";
import { imageMeta } from "@/lib/images";
import { Lightbox } from "./Lightbox";

type GalleryPhoto = Photo & { category: Exclude<GalleryCategory, "todas"> };

/** Grilla tipo masonry (columnas CSS) con filtros y lightbox sobre las fotos filtradas. */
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

  return (
    <div>
      <div role="group" aria-label="Filtrar fotos" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm whitespace-nowrap transition-colors duration-300 ${
                active
                  ? "border-bosque bg-bosque text-crema"
                  : "border-bisonte/50 text-tinta hover:border-bosque hover:bg-menta"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} fotos
      </p>

      <ul className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3">
        {visible.map((p, i) => {
          const meta = imageMeta(p.src);
          return (
            <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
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
