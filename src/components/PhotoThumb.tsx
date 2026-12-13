import { Expand } from "lucide-react";
import type { Photo as PhotoData } from "@/data/types";
import { Photo } from "./Photo";

/**
 * Foto clickeable que abre el lightbox. El contenedor define la proporción
 * (por `className`, ej. "aspect-[4/5]") y la foto la llena con object-cover.
 */
export function PhotoThumb({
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
