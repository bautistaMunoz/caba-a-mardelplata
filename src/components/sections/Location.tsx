import { MapPin, Navigation } from "lucide-react";
import { location } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 06 · Ubicación (fondo verde-bosque) con mapa de Google embebido */
export function Location() {
  const a = location.address;
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="on-dark bg-bosque py-24 text-crema sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="ubicacion-titulo"
            number={sectionNumber("ubicacion")}
            kicker={location.kicker}
            title={location.title}
            dark
          />
          <Reveal delay={100}>
            <p className="mt-7 text-base leading-relaxed text-menta sm:text-lg">{location.text}</p>

            <address className="mt-9 flex gap-4 not-italic">
              <MapPin className="mt-1 size-5 shrink-0 text-salvia" strokeWidth={1.4} aria-hidden="true" />
              <span className="leading-relaxed">
                <span className="block text-crema">{a.street}</span>
                <span className="block text-menta">
                  {a.area}, {a.city}
                </span>
              </span>
            </address>

            {location.distances.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-crema/20 pt-6">
                {location.distances.map((d) => (
                  <div key={d.label}>
                    <dt className="text-xs tracking-[0.2em] text-menta uppercase">{d.label}</dt>
                    <dd className="mt-1 font-display text-2xl">{d.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <a
              href={location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light mt-10 w-full sm:w-auto"
            >
              <Navigation className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Cómo llegar
            </a>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={150}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bosque-oscuro sm:aspect-[4/3]">
            <iframe
              src={location.mapEmbed}
              title={`Mapa: ${a.street}, ${a.area}, ${a.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[10%]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
