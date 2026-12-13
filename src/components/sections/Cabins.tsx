import { cabins, cabinsSection } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { CabinBlock } from "../CabinBlock";
import { CabinSelector } from "../CabinSelector";
import { SectionHeading } from "../SectionHeading";

/** 02 · Las cabañas: selector + un bloque por cabaña */
export function Cabins() {
  return (
    <section id="cabanas" aria-labelledby="cabanas-titulo" className="bg-menta/50 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="cabanas-titulo"
          number={sectionNumber("cabanas")}
          kicker={cabinsSection.kicker}
          title={cabinsSection.title}
          lead={cabinsSection.lead}
        />
        <div className="mt-12">
          <CabinSelector />
        </div>

        <div className="mt-24 space-y-28 sm:mt-32 sm:space-y-36">
          {cabins.map((c, i) => (
            <CabinBlock key={c.id} cabin={c} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
