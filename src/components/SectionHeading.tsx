import { rich } from "@/lib/rich-text";
import { Reveal } from "./Reveal";

/** Encabezado editorial: número + kicker, título con palabra en cursiva y bajada opcional. */
export function SectionHeading({
  number,
  kicker,
  title,
  lead,
  id,
  align = "left",
  dark = false,
}: {
  number: string;
  kicker: string;
  title: string;
  lead?: string;
  id?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`kicker flex items-center gap-3 ${center ? "justify-center" : ""} ${dark ? "text-menta" : ""}`}>
        <span className={`font-display text-base tracking-normal italic ${dark ? "text-salvia" : "text-bosque"}`}>
          {number}
        </span>
        <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-salvia/60" : "bg-bisonte/60"}`} />
        {kicker}
      </p>
      <h2 id={id} className={`section-title mt-5 ${dark ? "text-crema" : ""}`}>
        {rich(title, dark ? "font-display italic text-menta" : "font-display italic text-bosque")}
      </h2>
      {lead && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? "text-menta" : "text-bisonte-texto"}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
