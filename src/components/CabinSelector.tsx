import { ArrowRight, Users } from "lucide-react";
import { cabins } from "@/data/site";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

/** Tarjetas para elegir cabaña: miniatura + nombre + capacidad → bloque de cada una. */
export function CabinSelector() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
      {cabins.map((c, i) => (
        <Reveal as="li" key={c.id} delay={i * 120}>
          <a
            href={`#${c.id}`}
            className="group flex items-center gap-4 rounded-sm border border-salvia/60 bg-crema p-3 transition-colors duration-300 hover:border-bosque hover:bg-menta/60 sm:gap-5 sm:p-4"
          >
            <span className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-sm sm:w-32">
              <Photo photo={c.thumb} sizes="128px" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-display text-sm text-bosque italic">{c.numeral}</span>
              <span className="mt-0.5 block font-display text-2xl leading-tight text-tinta sm:text-[1.7rem]">
                {c.name}
              </span>
              <span className="mt-2 flex items-center gap-2 text-sm text-bisonte-texto">
                <Users className="size-4" strokeWidth={1.4} aria-hidden="true" />
                {c.capacity}
              </span>
            </span>
            <ArrowRight
              className="mr-1 size-5 shrink-0 text-bisonte transition-transform duration-300 group-hover:translate-x-1 group-hover:text-bosque"
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </a>
        </Reveal>
      ))}
    </ul>
  );
}
