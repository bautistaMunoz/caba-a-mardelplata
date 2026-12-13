"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import type { Photo } from "@/data/types";
import { useFocusTrap } from "@/lib/use-focus-trap";

/**
 * Lightbox liviano: flechas, contador "3 / 14", swipe en mobile,
 * teclado (← → Esc), cierre tocando afuera y focus trap.
 */
export function Lightbox({
  photos,
  index,
  onClose,
  onChange,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;
  useFocusTrap(ref, open, onClose);

  const total = photos.length;
  const prev = useCallback(() => index !== null && onChange((index - 1 + total) % total), [index, total, onChange]);
  const next = useCallback(() => index !== null && onChange((index + 1) % total), [index, total, onChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  // Swipe horizontal
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false); // evita que el click posterior a un swipe cierre el lightbox
  const onPointerDown = (e: PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    dragged.current = Math.abs(dx) > 10 || Math.abs(dy) > 10;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx > 0 ? prev : next)();
  };

  if (!open) return null;
  const photo = photos[index];

  // Precarga de la siguiente y la anterior
  const neighbours = [photos[(index + 1) % total], photos[(index - 1 + total) % total]];

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${index + 1} de ${total}`}
      className="fixed inset-0 z-[60] flex flex-col bg-tinta/95 text-crema backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm tracking-widest tabular-nums" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="grid size-11 place-items-center rounded-full hover:bg-crema/10"
        >
          <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(e) => {
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="pointer-events-none absolute inset-2 sm:inset-x-20 sm:inset-y-4">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            className="object-contain"
            draggable={false}
          />
        </div>
        <div className="hidden" aria-hidden="true">
          {neighbours.map((p) => (
            <Image key={p.src} src={p.src} alt="" width={10} height={10} sizes="100vw" loading="eager" />
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-tinta/40 hover:bg-crema/15 sm:left-4"
            >
              <ChevronLeft className="size-7" strokeWidth={1.3} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-tinta/40 hover:bg-crema/15 sm:right-4"
            >
              <ChevronRight className="size-7" strokeWidth={1.3} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="px-6 pt-2 pb-5 text-center text-sm text-crema/80">{photo.alt}</p>
    </div>
  );
}
