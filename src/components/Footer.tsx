import { Mail, Phone } from "lucide-react";
import { brand, contact, credit, footer, nav } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsappIcon } from "./icons";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-bosque-oscuro text-menta">
      <div className="container-site grid gap-12 py-16 sm:py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo onDark className="h-14 w-auto sm:h-16" />
          <p className="mt-6 max-w-xs font-display text-xl leading-snug text-crema italic">{footer.phrase}</p>
          <p className="mt-3 text-xs tracking-[0.22em] uppercase">Desde {brand.since}</p>
        </div>

        <nav aria-label="Pie de página" className="md:col-span-3">
          <p className="text-xs tracking-[0.22em] text-salvia uppercase">Navegación</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1.5 text-sm text-menta hover:text-crema">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="text-xs tracking-[0.22em] text-salvia uppercase">Contacto</p>
          <ul className="mt-5 space-y-1 text-sm">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-1.5 hover:text-crema">
                <WhatsappIcon className="size-4 text-salvia" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-3 py-1.5 hover:text-crema">
                <Phone className="size-4 text-salvia" strokeWidth={1.4} aria-hidden="true" /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 py-1.5 break-all hover:text-crema">
                <Mail className="size-4 shrink-0 text-salvia" strokeWidth={1.4} aria-hidden="true" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-1.5 hover:text-crema">
                <InstagramIcon className="size-4 text-salvia" /> {contact.instagram.handle}
              </a>
            </li>
            {contact.otherSocials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:text-crema">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-crema/15">
        <div className="container-site flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name} · Mar del Plata
          </p>
          <a href={credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-crema">
            {credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
