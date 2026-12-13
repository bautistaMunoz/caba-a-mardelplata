import { numberedSections } from "@/data/site";

/** Número editorial de una sección ("01", "02"…) según el orden definido en site.ts. */
export function sectionNumber(id: (typeof numberedSections)[number]): string {
  return String(numberedSections.indexOf(id) + 1).padStart(2, "0");
}
