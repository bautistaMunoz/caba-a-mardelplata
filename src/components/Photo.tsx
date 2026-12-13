import Image from "next/image";
import type { Photo as PhotoData } from "@/data/types";
import { imageMeta } from "@/lib/images";

/**
 * Foto que llena su contenedor (el contenedor define el tamaño y la proporción).
 * Usa los WebP pre-generados y el placeholder borroso del manifest.
 */
export function Photo({
  photo,
  sizes,
  eager = false,
  className = "",
  position,
}: {
  photo: PhotoData;
  sizes: string;
  /** Para la foto principal arriba de todo (no lazy). */
  eager?: boolean;
  className?: string;
  position?: string;
}) {
  const meta = imageMeta(photo.src);
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      placeholder="blur"
      blurDataURL={meta.blurDataURL}
      className={`object-cover ${className}`}
      style={{
        objectPosition: position ?? photo.position ?? "center",
        ...(photo.zoom ? { transform: `scale(${photo.zoom})`, transformOrigin: position ?? photo.position } : {}),
      }}
    />
  );
}
