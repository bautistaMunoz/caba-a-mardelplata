import type { Feature } from "@/data/types";
import { Icon } from "./icons";

/** Lista de ítems con ícono de trazo fino + título + línea opcional. */
export function FeatureList({
  features,
  className = "",
  compact = false,
  dark = false,
}: {
  features: Feature[];
  className?: string;
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <ul className={`grid gap-x-6 ${compact ? "gap-y-3 sm:grid-cols-2" : "gap-y-5"} ${className}`}>
      {features.map((f) => (
        <li key={f.title} className="flex gap-4">
          <span
            className={`grid shrink-0 place-items-center rounded-full ${compact ? "size-8" : "size-10"} ${
              dark ? "bg-crema/10 text-menta" : "bg-menta text-bosque"
            }`}
          >
            <Icon name={f.icon} className={compact ? "size-4" : "size-5"} />
          </span>
          <span className="pt-1.5">
            <span className={`block leading-snug ${dark ? "text-crema" : "text-tinta"} ${compact ? "text-sm" : ""}`}>
              {f.title}
            </span>
            {f.text && !compact && (
              <span className={`mt-0.5 block text-sm ${dark ? "text-menta" : "text-bisonte-texto"}`}>{f.text}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
