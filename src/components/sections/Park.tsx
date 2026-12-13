import { park } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { FeatureList } from "../FeatureList";
import { Photo } from "../Photo";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { VideoBlock } from "../VideoBlock";

/**
 * 04 · El parque y la piscina.
 * Texto + destacados arriba; abajo una fila de fotos a la misma altura,
 * con la piscina (protagonista) más ancha. En mobile: piscina grande y dos fotos al lado.
 * Las parrillas de cada cabaña quedan en sus bloques para no repetir fotos cerca.
 */
export function Park() {
  return (
    <section id="parque" aria-labelledby="parque-titulo" className="bg-menta/50 py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="parque-titulo"
              number={sectionNumber("parque")}
              kicker={park.kicker}
              title={park.title}
              lead={park.lead}
            />
          </div>
          <Reveal className="lg:col-span-5" delay={120}>
            <FeatureList features={park.highlights} />
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:h-[620px] lg:grid-cols-[1.5fr_1fr_1fr]">
          <Reveal className="relative col-span-2 aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[4/3] lg:col-span-1 lg:aspect-auto lg:h-full">
            <Photo photo={park.photoMain} sizes="(min-width: 1024px) 65vw, 150vw" />
          </Reveal>
          <Reveal className="relative aspect-[3/4] overflow-hidden rounded-sm lg:aspect-auto lg:h-full" delay={100}>
            <Photo photo={park.photoSecondary} sizes="(min-width: 1024px) 28vw, 50vw" />
          </Reveal>
          <Reveal className="relative aspect-[3/4] overflow-hidden rounded-sm lg:aspect-auto lg:h-full" delay={180}>
            <Photo photo={park.photoDetail} sizes="(min-width: 1024px) 28vw, 50vw" />
          </Reveal>
        </div>

        <div className="mt-16 empty:hidden">
          <VideoBlock videos={park.videos} />
        </div>
      </div>
    </section>
  );
}
