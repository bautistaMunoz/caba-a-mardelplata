import { Fragment } from "react";

/**
 * Convierte "Texto con *palabra* destacada" en JSX con la palabra en cursiva.
 * Se usa en los títulos: la palabra clave va entre asteriscos en site.ts.
 */
export function rich(text: string, emClassName = "font-display italic") {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className={emClassName}>
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Versión en texto plano (para alt, aria-label, metadata). */
export function plain(text: string) {
  return text.replace(/\*/g, "");
}
