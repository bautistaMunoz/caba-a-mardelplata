"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Video } from "@/data/types";
import { prefersSaveData } from "@/lib/video";

const DESKTOP = "(min-width: 1024px)";
const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const queries = [window.matchMedia(DESKTOP), window.matchMedia(REDUCE)];
  queries.forEach((q) => q.addEventListener("change", cb));
  return () => queries.forEach((q) => q.removeEventListener("change", cb));
}

/** Solo en desktop, sin reduced-motion y sin ahorro de datos. En el servidor: no. */
function useShouldPlay() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches && !window.matchMedia(REDUCE).matches && !prefersSaveData(),
    () => false,
  );
}

/**
 * Video de fondo del hero en desktop (muted, loop, autoplay, playsinline).
 * Debajo queda la portada como imagen, que es lo único que se ve en mobile,
 * con prefers-reduced-motion o con ahorro de datos: en esos casos el video ni se descarga.
 */
export function HeroVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const play = useShouldPlay();

  useEffect(() => {
    if (play) ref.current?.play().catch(() => {});
  }, [play]);

  if (!play) return null;

  return (
    <video
      ref={ref}
      className="absolute inset-0 hidden size-full object-cover lg:block"
      src={video.src}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
