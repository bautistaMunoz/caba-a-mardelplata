import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Amenities } from "@/components/sections/Amenities";
import { Cabins } from "@/components/sections/Cabins";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Intro } from "@/components/sections/Intro";
import { Location } from "@/components/sections/Location";
import { Park } from "@/components/sections/Park";
import { VideoFeature } from "@/components/sections/VideoFeature";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main id="contenido">
        <Hero />
        <Intro />
        <Cabins />
        <Amenities />
        <Park />
        <VideoFeature />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
