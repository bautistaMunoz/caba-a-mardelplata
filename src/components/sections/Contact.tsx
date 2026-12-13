import { Mail } from "lucide-react";
import { contact, contactSection, policies } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { whatsappLink } from "@/lib/whatsapp";
import { ContactForm } from "../ContactForm";
import { InstagramIcon, WhatsappIcon } from "../icons";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 07 · Contacto / Reservas */
export function Contact() {
  const items = [
    { icon: <WhatsappIcon className="size-5" />, label: "WhatsApp y teléfono", value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: <Mail className="size-5" strokeWidth={1.4} aria-hidden="true" />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <InstagramIcon className="size-5" />, label: "Instagram", value: contact.instagram.handle, href: contact.instagram.url, external: true },
  ];

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            id="contacto-titulo"
            number={sectionNumber("contacto")}
            kicker={contactSection.kicker}
            title={contactSection.title}
            lead={contactSection.text}
          />

          <Reveal delay={100}>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-10 w-full px-8 py-4 text-base sm:w-auto"
            >
              <WhatsappIcon className="size-5" />
              {contactSection.cta}
            </a>

            <ul className="mt-12 divide-y divide-salvia/50 border-y border-salvia/50">
              {items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-menta text-bosque">
                      {it.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="kicker block text-[0.68rem]">{it.label}</span>
                      <span className="block truncate text-tinta group-hover:text-bosque">{it.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {policies.length > 0 && (
              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                {policies.map((p) => (
                  <div key={p.label}>
                    <dt className="kicker">{p.label}</dt>
                    <dd className="mt-1 text-tinta">{p.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={150}>
          <div className="rounded-sm bg-menta/70 p-6 sm:p-9">
            <h3 className="font-display text-3xl text-tinta">{contactSection.formTitle}</h3>
            <p className="mt-2 text-sm text-bisonte-texto">
              Completá los datos y se abre WhatsApp con el mensaje listo. No se envía nada a ningún servidor.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
