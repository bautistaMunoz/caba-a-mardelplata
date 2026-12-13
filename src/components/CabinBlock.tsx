import { BedDouble, Users } from "lucide-react";
import { amenities, cabinsSection } from "@/data/site";
import type { Cabin } from "@/data/types";
import { CabinGallery } from "./CabinGallery";
import { FeatureList } from "./FeatureList";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { VideoBlock } from "./VideoBlock";

/**
 * Bloque de una cabaña. Mismo patrón para todas:
 * foto principal + numeral, nombre, capacidad, descripción, destacados,
 * galería y video.
 */
export function CabinBlock({ cabin, reverse = false }: { cabin: Cabin; reverse?: boolean }) {
  const headingId = `${cabin.id}-titulo`;
  return (
    <article id={cabin.id} aria-labelledby={headingId} className="scroll-mt-20">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Foto principal */}
        <Reveal className={`relative lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[5/4]">
            <Photo photo={cabin.cover} sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <span
            aria-hidden="true"
            className={`absolute -top-6 font-display text-[6.5rem] leading-none text-salvia italic select-none sm:text-[8rem] ${
              reverse ? "right-3 lg:-right-4" : "left-3 lg:-left-4"
            }`}
          >
            {cabin.numeral}
          </span>
        </Reveal>

        {/* Texto */}
        <Reveal className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`} delay={120}>
          <h3 id={headingId} className="font-display text-4xl leading-tight font-medium text-tinta sm:text-5xl">
            {cabin.name}
          </h3>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-bisonte-texto">
            <span className="flex items-center gap-2">
              <Users className="size-4 text-bosque" strokeWidth={1.4} aria-hidden="true" />
              {cabin.capacity}
            </span>
            <span className="flex items-center gap-2">
              <BedDouble className="size-4 text-bosque" strokeWidth={1.4} aria-hidden="true" />
              {cabin.bedrooms}
            </span>
          </p>
          <p className="mt-6 text-base leading-relaxed text-tinta/90 sm:text-lg">{cabin.description}</p>

          <FeatureList features={cabin.highlights.slice(1)} className="mt-8" />

          {cabinsSection.showFullAmenitiesInCabin ? (
            <FeatureList features={amenities} className="mt-8 border-t border-salvia/50 pt-8" compact />
          ) : (
            <p className="mt-6 text-sm text-bisonte-texto">
              Equipada con todo lo que ves en{" "}
              <a href="#comodidades" className="text-bosque underline decoration-salvia underline-offset-4 hover:decoration-bosque">
                Comodidades
              </a>
              .
            </p>
          )}
        </Reveal>
      </div>

      <Reveal className="mt-12 lg:mt-16">
        {/* La foto principal ya se ve arriba: la galería muestra el resto */}
        <CabinGallery photos={cabin.gallery.filter((p) => p.src !== cabin.cover.src)} label={cabin.name} />
      </Reveal>

      <div className="mt-12 empty:hidden">
        <VideoBlock videos={cabin.videos} />
      </div>
    </article>
  );
}
