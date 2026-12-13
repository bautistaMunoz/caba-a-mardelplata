import type { Video } from "@/data/types";
import { InlineVideo } from "./InlineVideo";
import { Reveal } from "./Reveal";

/**
 * Bloque de videos de una sección (lee un array `videos` de site.ts).
 * - Array vacío → no se renderiza nada.
 * - Verticales (9:16): marco tipo "reel" (máx. ~360 px) al lado del texto, nunca estirados.
 * - Horizontales (16:9): ancho completo con el texto abajo.
 */
export function VideoBlock({ videos, dark = false }: { videos: Video[]; dark?: boolean }) {
  if (!videos.length) return null;

  return (
    <div className="space-y-14">
      {videos.map((v, i) =>
        v.format === "vertical" ? (
          <Reveal key={v.src} className="grid items-center gap-8 sm:grid-cols-[minmax(0,360px)_1fr] sm:gap-14">
            <div className={`mx-auto w-full max-w-[360px] sm:mx-0 ${i % 2 ? "sm:order-2" : ""}`}>
              <InlineVideo video={v} className="aspect-[9/16]" />
            </div>
            <VideoText video={v} dark={dark} />
          </Reveal>
        ) : (
          <Reveal key={v.src} className="space-y-5">
            <InlineVideo video={v} className="aspect-video" />
            <VideoText video={v} dark={dark} />
          </Reveal>
        ),
      )}
    </div>
  );
}

function VideoText({ video, dark }: { video: Video; dark: boolean }) {
  if (!video.title && !video.description) return null;
  return (
    <div className="max-w-md">
      {video.title && (
        <p className={`font-display text-3xl leading-tight ${dark ? "text-crema" : "text-tinta"}`}>{video.title}</p>
      )}
      {video.description && (
        <p className={`mt-3 leading-relaxed ${dark ? "text-menta" : "text-bisonte-texto"}`}>{video.description}</p>
      )}
    </div>
  );
}
