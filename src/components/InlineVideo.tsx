"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/types";
import { posterUrl } from "@/lib/video";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * <video> nativo con portada, preload="none" y playsinline.
 * - Arranca en silencio cuando entra en pantalla y se pausa al salir
 *   (con prefers-reduced-motion no arranca solo).
 * - Botones propios: pausar/reproducir y activar el sonido (si el video tiene audio).
 * - Si el usuario lo pausa, no se vuelve a reproducir solo.
 */
export function InlineVideo({ video, className = "" }: { video: Video; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && !reducedMotion()) el.play().catch(() => {});
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted && el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    }
  };

  const btn =
    "grid size-10 place-items-center rounded-full bg-crema/90 text-tinta shadow-sm backdrop-blur-sm transition-colors hover:bg-crema";

  return (
    <div className={`relative overflow-hidden rounded-sm bg-tinta ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        src={video.src}
        poster={posterUrl(video)}
        preload="none"
        playsInline
        muted
        loop
        aria-label={video.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
      />

      {/* Botón grande de play mientras está pausado */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Reproducir video: ${video.label}`}
          className="absolute inset-0 grid place-items-center bg-tinta/10"
        >
          <span className="grid size-16 place-items-center rounded-full bg-crema/90 text-bosque shadow-md">
            <Play className="ml-1 size-7" strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="absolute bottom-3 left-3 flex gap-2">
        {playing && (
          <button type="button" onClick={togglePlay} aria-label="Pausar video" className={btn}>
            <Pause className="size-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
        {video.hasAudio && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Activar sonido" : "Silenciar"}
            aria-pressed={!muted}
            className={btn}
          >
            {muted ? (
              <VolumeX className="size-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Volume2 className="size-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
