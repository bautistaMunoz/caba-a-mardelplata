import { videoSection } from "@/data/site";
import { sectionNumber } from "@/lib/sections";
import { whatsappLink } from "@/lib/whatsapp";
import { FeatureVideo } from "../FeatureVideo";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

/** 05 · Video institucional: grande, 16:9, con portada y play (sin autoplay). */
export function VideoFeature() {
  return (
    <section id="video" aria-labelledby="video-titulo" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="video-titulo"
          number={sectionNumber("video")}
          kicker={videoSection.kicker}
          title={videoSection.title}
          align="center"
        />

        <Reveal className="mx-auto mt-12 max-w-5xl lg:mt-16">
          <FeatureVideo video={videoSection.video} />
        </Reveal>

        <Reveal as="p" className="mt-8 text-center text-tinta/90" delay={100}>
          {videoSection.ctaLead}{" "}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-bosque underline decoration-salvia underline-offset-4 hover:decoration-bosque"
          >
            {videoSection.ctaText}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
