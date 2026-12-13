"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Video } from "@/data/types";
import { imageMeta } from "@/lib/images";
import { posterUrl } from "@/lib/video";

/**
 * Video grande con portada y botón de play centrado (no autoplay).
 * Al tocar play arranca con sonido y aparecen los controles nativos.
 * Hasta que se toca play no se descarga nada del video.
 */
export function FeatureVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const meta = imageMeta(video.poster);

  const start = () => {
    setStarted(true);
    // El <video> se monta en este mismo render: se reproduce en el próximo frame.
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-sm bg-tinta shadow-[0_30px_60px_-30px_rgb(63_58_53/0.45)]">
      {started ? (
        <video
          ref={ref}
          className="absolute inset-0 size-full bg-tinta object-contain"
          src={video.src}
          poster={posterUrl(video)}
          controls
          autoPlay
          playsInline
          preload="auto"
          aria-label={video.label}
        />
      ) : (
        <button
          type="button"
          onClick={start}
          aria-label={`Reproducir video: ${video.label}`}
          className="group absolute inset-0 block"
        >
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            placeholder="blur"
            blurDataURL={meta.blurDataURL}
            className="object-cover transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[1.02]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-tinta/25 transition-colors group-hover:bg-tinta/15" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-crema/95 text-bosque shadow-lg transition-transform duration-300 group-hover:scale-105 sm:size-24"
          >
            <Play className="ml-1 size-8 sm:size-9" strokeWidth={1.4} fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
