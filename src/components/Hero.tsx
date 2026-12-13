import { ArrowDown } from "lucide-react";
import { hero } from "@/data/site";
import { rich } from "@/lib/rich-text";
import { HeroImage } from "./HeroImage";
import { HeroVideo } from "./HeroVideo";

/**
 * Hero.
 * - Mobile: foto vertical a pantalla completa con overlay y el texto abajo.
 * - Desktop "split": texto a la izquierda, foto vertical enmarcada a la derecha.
 * - Desktop "full": video en loop a pantalla completa (con su portada de fondo).
 *   En mobile el video no se carga.
 * La foto, el video y el layout se configuran en site.ts → hero.
 */
export function Hero() {
  const split = hero.desktopLayout === "split";

  return (
    <section
      id="inicio"
      aria-label="Inicio"
      className={`relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden lg:justify-center ${
        split ? "lg:bg-crema" : ""
      }`}
    >
      {/* Fondo decorativo menta detrás de la foto (solo split desktop) */}
      {split && (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-20 hidden w-[38%] bg-menta lg:block" />
      )}

      <div className={`container-site w-full ${split ? "lg:relative lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : ""}`}>
        {/* ---- Foto (fondo en mobile, columna derecha en desktop split) ---- */}
        <div
          className={`absolute inset-0 -z-10 ${
            split
              ? "lg:relative lg:inset-auto lg:z-0 lg:order-2 lg:col-span-5 lg:col-start-8 lg:mt-20 lg:h-[min(78svh,820px)] lg:overflow-hidden lg:rounded-sm"
              : ""
          }`}
        >
          <div className="absolute inset-0">
            <HeroImage mobile={hero.imageMobile} desktop={hero.imageDesktop} />
            {hero.video && <HeroVideo video={hero.video} />}
          </div>
          {/* Overlay para leer el texto (en split desktop se apaga).
              En "full" es más marcado abajo y a la izquierda, donde va el texto: además
              disimula que el video es de 1024 px. */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-t from-tinta/85 via-tinta/35 to-tinta/30 ${split ? "lg:hidden" : "lg:from-tinta/80 lg:via-tinta/30 lg:to-tinta/35"}`}
          />
          {!split && (
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-r from-tinta/60 via-tinta/20 to-transparent lg:block"
            />
          )}

          {/* Sello "Desde 2007" sobre la foto en desktop */}
          {split && (
            <div className="absolute bottom-6 left-6 hidden size-28 place-items-center rounded-full bg-crema/95 text-center shadow-sm lg:grid">
              <span className="font-display text-lg leading-tight text-bosque italic">
                Desde
                <br />
                <span className="text-3xl not-italic">2007</span>
              </span>
            </div>
          )}
        </div>

        {/* ---- Texto ---- */}
        <div
          className={`relative pt-32 pb-14 text-crema sm:pb-20 ${
            split ? "lg:order-1 lg:col-span-7 lg:py-0 lg:pt-20 lg:text-tinta" : "lg:max-w-3xl lg:pt-40 lg:pb-28"
          }`}
        >
          <p className={`kicker max-w-2xl leading-relaxed text-crema/90 ${split ? "lg:text-bisonte-texto" : ""}`}>
            {hero.kicker}
          </p>

          <h1 className="mt-5 font-display text-[clamp(4rem,17vw,9.5rem)] leading-[0.9] font-medium tracking-tight">
            {hero.title}
          </h1>

          <p className="mt-5 max-w-xl font-display text-2xl leading-snug sm:text-3xl lg:text-[2.1rem]">
            {rich(hero.subtitle, `italic ${split ? "lg:text-bosque" : ""}`)}
          </p>

          <p
            className={`mt-6 inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase ${split ? "lg:hidden" : ""}`}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
            {hero.badge}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#cabanas" className={`btn-outline-light ${split ? "lg:border-bisonte lg:text-tinta lg:hover:border-bosque lg:hover:bg-menta" : ""}`}>
              {hero.ctaSecondary}
              <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
