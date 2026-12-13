"use client";

import { Menu } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { hero, nav } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Header fijo. Arriba de todo es transparente y va sobre la foto/video del hero,
 * por eso usa el logo y los textos claros (en desktop solo si el hero es "full");
 * al scrollear toma fondo crema y se achica.
 */
const lightOnDesktop = hero.desktopLayout === "full";
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-500 ${
          scrolled ? "bg-crema/95 py-2 shadow-[0_1px_0_rgb(143_134_124/0.25)] backdrop-blur-md" : "py-4 lg:py-6"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <a href="#inicio" className="shrink-0" aria-label="Cabañas Tierrafiel, ir al inicio">
            {/* Arriba de todo va sobre la foto/video → logo claro */}
            <span className={scrolled ? "hidden" : lightOnDesktop ? "block" : "lg:hidden"}>
              <Logo onDark eager className="h-9 w-auto sm:h-10 lg:h-11" />
            </span>
            <span className={scrolled ? "block" : lightOnDesktop ? "hidden" : "hidden lg:block"}>
              <Logo eager className={`w-auto transition-[height] duration-500 ${scrolled ? "h-9" : "h-11"}`} />
            </span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative py-2 text-[0.82rem] tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      !scrolled && lightOnDesktop
                        ? "text-crema after:bg-crema hover:text-white"
                        : "text-tinta after:bg-bosque hover:text-bosque"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-primary hidden min-h-10 px-5 py-2 sm:inline-flex ${
                scrolled
                  ? ""
                  : lightOnDesktop
                    ? "bg-crema/15 backdrop-blur-sm hover:bg-crema/25"
                    : "max-lg:bg-crema/15 max-lg:backdrop-blur-sm max-lg:hover:bg-crema/25"
              }`}
            >
              Reservar
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className={`-mr-2 grid size-11 place-items-center rounded-sm lg:hidden ${scrolled ? "text-tinta" : "text-crema"}`}
            >
              <Menu className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} />
    </>
  );
}
