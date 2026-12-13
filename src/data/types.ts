// Tipos del contenido del sitio. Los datos están en ./site.ts

import type { IconName } from "@/components/icons";

/** Ruta base de una foto generada por `npm run images`, sin ancho ni extensión. Ej: "/img/exteriores/01-piscina" */
export type ImageSrc = string;

export interface Photo {
  src: ImageSrc;
  alt: string;
  /** object-position CSS para el recorte, ej. "70% 60%". Por defecto "center". */
  position?: string;
  /** Zoom para reencuadrar (ej. 1.45). Hace zoom hacia `position`. Solo en fotos de sección, no en la galería. */
  zoom?: number;
}

export interface Video {
  /** Ruta dentro de /public, ej. "/videos/reel-bosque.mp4" (`npm run videos` los copia desde assets/videos) */
  src: string;
  /** Portada: base de /img generada por `npm run images`, ej. "/img/videos/reel-bosque-poster" */
  poster: string;
  /** Los videos de celular son "vertical" (9:16). */
  format: "vertical" | "horizontal";
  /** Si trae audio se muestra el botón para activar el sonido. */
  hasAudio: boolean;
  /** Descripción para lectores de pantalla. */
  label: string;
  title?: string;
  description?: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  text?: string;
}

export type CabinId = "cabana-1-dormitorio" | "cabana-2-dormitorios";

export interface Cabin {
  id: CabinId;
  numeral: string;
  name: string;
  shortName: string;
  capacity: string;
  bedrooms: string;
  thumb: Photo;
  cover: Photo;
  description: string;
  /** Lo que distingue a esta cabaña (la lista completa está en Comodidades). */
  highlights: Feature[];
  gallery: Photo[];
  videos: Video[];
  whatsappMessage: string;
}

export type GalleryCategory = "todas" | CabinId | "exteriores";
