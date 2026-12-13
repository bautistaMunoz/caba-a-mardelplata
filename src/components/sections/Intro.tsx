import { presentacion } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { InlineVideo } from "../InlineVideo";
import { Photo } from "../Photo";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 01 · Presentación: texto + reel vertical (o foto, si no hay video) */
export function Intro() {
  const { video, photo } = presentacion;
  return (
    <section id="presentacion" aria-labelledby="presentacion-titulo" className="py-24 sm:py-32">
      <div className="container-site grid gap-14 md:grid-cols-[1fr_minmax(0,320px)] md:items-center md:gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 lg:col-start-1">
          <SectionHeading
            id="presentacion-titulo"
            number={sectionNumber("presentacion")}
            kicker={presentacion.kicker}
            title={presentacion.title}
          />
          <Reveal className="mt-7 space-y-5 text-base leading-relaxed text-tinta/90 sm:text-lg" delay={100}>
            {presentacion.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <Reveal className="relative mx-auto w-full max-w-[360px] lg:col-span-4 lg:col-start-9" delay={150}>
          {video ? (
            <InlineVideo video={video} className="aspect-[9/16]" />
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Photo photo={photo} sizes="(min-width: 1024px) 360px, 100vw" />
            </div>
          )}
          <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 h-2/3 w-2/3 rounded-sm bg-menta" />
        </Reveal>
      </div>
    </section>
  );
}
