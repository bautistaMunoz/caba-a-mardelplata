"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo as PhotoData } from "@/data/types";
import { PhotoThumb } from "./PhotoThumb";

/**
 * Carrusel mobile de fotos, una por vez, hecho solo con CSS scroll-snap.
 * - Cada slide ocupa ~85% del ancho, así asoma la siguiente y se entiende que se desliza.
 * - Todas las fotos en 4/5 con object-cover: el carrusel no salta entre verticales y horizontales.
 * - Contador "3 / 14" que sigue al deslizamiento, y flechas para quien no usa swipe.
 * - Tocar una foto llama a `onOpen(i)` (abre el lightbox en esa foto).
 * Para volver a la primera foto (ej. al cambiar de filtro) re-montalo con otra `key`.
 */
export function PhotoCarousel({
  photos,
  label,
  onOpen,
}: {
  photos: PhotoData[];
  /** Nombre del conjunto de fotos, para lectores de pantalla. Ej. "Cabaña 1 dormitorio". */
  label: string;
  onOpen: (index: number) => void;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const total = photos.length;

  // Foto actual = la slide cuyo centro está más cerca del centro del carrusel.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const li = child as HTMLElement;
        const dist = Math.abs(li.offsetLeft + li.offsetWidth / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setCurrent(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const li = el?.children[i] as HTMLElement | undefined;
    if (!el || !li) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  if (!total) return null;

  return (
    <div>
      <ul
        ref={track}
        aria-label={`Fotos: ${label}`}
        className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 sm:-mx-8 sm:px-8"
      >
        {photos.map((p, i) => (
          <li
            key={p.src}
            aria-label={`${i + 1} de ${total}`}
            className="w-[85vw] shrink-0 snap-center snap-always sm:w-[62vw]"
          >
            <PhotoThumb photo={p} onOpen={() => onOpen(i)} className="aspect-[4/5]" sizes="(min-width: 640px) 62vw, 85vw" />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm tracking-[0.2em] text-bisonte-texto tabular-nums" aria-live="polite" aria-atomic="true">
          <span className="text-tinta">{current + 1}</span> / {total}
        </p>
        {total > 1 && (
          <div className="flex gap-2">
            <ArrowButton dir={-1} disabled={current === 0} onClick={() => goTo(current - 1)} />
            <ArrowButton dir={1} disabled={current === total - 1} onClick={() => goTo(current + 1)} />
          </div>
        )}
      </div>
    </div>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  const Icon = dir === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 1 ? "Foto siguiente" : "Foto anterior"}
      className="grid size-11 place-items-center rounded-full border border-bisonte/50 text-tinta transition-opacity hover:bg-menta disabled:pointer-events-none disabled:opacity-35"
    >
      <Icon className="size-5" strokeWidth={1.4} aria-hidden="true" />
    </button>
  );
}
