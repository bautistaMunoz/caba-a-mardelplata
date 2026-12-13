"use client";

import { X } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { contact, nav } from "@/data/site";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsappIcon } from "./icons";
import { Logo } from "./Logo";

/** Menú a pantalla completa para mobile. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, open, onClose);

  // Cierra el menú y recién después navega al ancla (con el menú abierto el scroll está bloqueado).
  const goTo = (e: MouseEvent, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView();
      history.replaceState(null, "", href);
    }, 30);
  };

  return (
    <div
      id="menu-mobile"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      hidden={!open}
      className="fixed inset-0 z-50 flex flex-col bg-crema lg:hidden"
    >
      <div className="container-site flex items-center justify-between py-4">
        <Logo className="h-9 w-auto" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="-mr-2 grid size-11 place-items-center rounded-sm text-tinta"
        >
          <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Menú mobile" className="container-site flex flex-1 flex-col justify-center">
        <ol className="space-y-1">
          {nav.map((item, i) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => goTo(e, item.href)}
                className="flex items-baseline gap-4 py-2.5 font-display text-[2.1rem] leading-tight text-tinta"
              >
                <span className="w-6 font-sans text-xs tracking-widest text-bisonte-texto">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="container-site flex flex-col gap-3 pb-8">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
          <WhatsappIcon className="size-4" /> Reservar por WhatsApp
        </a>
        <a
          href={contact.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary w-full"
        >
          <InstagramIcon className="size-4" /> {contact.instagram.handle}
        </a>
      </div>
    </div>
  );
}
