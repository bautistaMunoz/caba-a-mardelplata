import { amenities, amenitiesSection } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { Icon } from "../icons";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 03 · Comodidades */
export function Amenities() {
  return (
    <section id="comodidades" aria-labelledby="comodidades-titulo" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="comodidades-titulo"
          number={sectionNumber("comodidades")}
          kicker={amenitiesSection.kicker}
          title={amenitiesSection.title}
        />
        <Reveal as="p" className="mt-10 text-sm tracking-wide text-bisonte-texto">
          {amenitiesSection.lead}
        </Reveal>

        <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-salvia/50 bg-salvia/50 lg:grid-cols-3">
          {amenities.map((a, i) => (
            <Reveal as="li" key={a.title} delay={(i % 3) * 80} className="bg-crema p-4 max-lg:last:col-span-2 sm:p-8">
              <span className="grid size-10 place-items-center rounded-full bg-menta text-bosque sm:size-12">
                <Icon name={a.icon} className="size-5 sm:size-6" />
              </span>
              <h3 className="mt-4 font-display text-xl leading-tight text-tinta sm:mt-5 sm:text-2xl">{a.title}</h3>
              {a.text && <p className="mt-2 hidden text-sm leading-relaxed text-bisonte-texto sm:block">{a.text}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
