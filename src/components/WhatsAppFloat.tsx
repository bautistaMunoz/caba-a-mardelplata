"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { floatingWhatsapp } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsappIcon } from "./icons";

const SEEN_KEY = "tf-wa-tooltip";

/**
 * Botón flotante de WhatsApp (abajo a la derecha).
 * - En mobile aparece recién al pasar el hero, para no tapar sus CTA.
 * - Tooltip "¿Consultás disponibilidad?" una sola vez por visita, a los pocos segundos.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onScroll = () => setVisible(desktop.matches || window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!visible || sessionStorage.getItem(SEEN_KEY)) return;
    const show = setTimeout(() => {
      setTooltip(true);
      sessionStorage.setItem(SEEN_KEY, "1");
    }, floatingWhatsapp.tooltipDelay * 1000);
    return () => clearTimeout(show);
  }, [visible]);

  useEffect(() => {
    if (!tooltip) return;
    const hide = setTimeout(() => setTooltip(false), 7000);
    return () => clearTimeout(hide);
  }, [tooltip]);

  return (
    <div
      className={`fixed right-4 bottom-4 z-30 flex items-center gap-3 transition-[opacity,translate] duration-500 sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {tooltip && (
        <div role="status" className="relative flex items-center gap-1 rounded-sm bg-crema py-2 pr-1 pl-4 text-sm text-tinta shadow-lg">
          {floatingWhatsapp.tooltip}
          <button
            type="button"
            onClick={() => setTooltip(false)}
            aria-label="Cerrar mensaje"
            className="grid size-8 place-items-center rounded-full text-bisonte-texto hover:bg-menta"
          >
            <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <span aria-hidden="true" className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 bg-crema" />
        </div>
      )}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar disponibilidad por WhatsApp"
        tabIndex={visible ? 0 : -1}
        className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgb(47_125_83/0.35)] transition-transform duration-300 hover:scale-105"
      >
        <WhatsappIcon className="size-7" />
      </a>
    </div>
  );
}
