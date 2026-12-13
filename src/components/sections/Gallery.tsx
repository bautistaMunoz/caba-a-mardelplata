import { ArrowUpRight } from "lucide-react";
import { contact, galleryPhotos, gallerySection } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { InstagramIcon } from "../icons";
import { MasonryGallery } from "../MasonryGallery";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 05 · Galería con filtros y lightbox */
export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="galeria-titulo"
          number={sectionNumber("galeria")}
          kicker={gallerySection.kicker}
          title={gallerySection.title}
        />

        <div className="mt-10">
          <MasonryGallery photos={galleryPhotos} filters={gallerySection.filters} />
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-tinta"
          >
            <InstagramIcon className="size-5 text-bosque" />
            <span>
              {gallerySection.instagramLabel} <span aria-hidden="true">→</span>{" "}
              <span className="text-bosque underline decoration-salvia underline-offset-4 group-hover:decoration-bosque">
                {contact.instagram.handle}
              </span>
            </span>
            <ArrowUpRight className="size-4 text-bisonte" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
