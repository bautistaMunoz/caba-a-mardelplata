import type { LucideProps } from "lucide-react";

/**
 * Íconos propios para lo que lucide no representa bien.
 * Mismo estilo que lucide: grilla 24×24, trazo redondeado, sin relleno.
 */
function Base({ size = 24, strokeWidth = 1.5, color = "currentColor", children, ...props }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Blanquería: pila de toallas / sábanas dobladas. */
export function Linens(props: LucideProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="15" width="17" height="5.5" rx="1.5" />
      <rect x="5" y="9.5" width="14" height="5.5" rx="1.5" />
      <rect x="6.5" y="4" width="11" height="5.5" rx="1.5" />
      <path d="M3.5 17.75h5" />
      <path d="M5 12.25h4" />
      <path d="M6.5 6.75h3.5" />
    </Base>
  );
}

/** Parrilla: rejilla con patas y humo. */
export function Grill(props: LucideProps) {
  return (
    <Base {...props}>
      <path d="M9 2.5c-.9.8-.9 1.7 0 2.5s.9 1.7 0 2.5" />
      <path d="M15 2.5c-.9.8-.9 1.7 0 2.5s.9 1.7 0 2.5" />
      <path d="M3 11h18" />
      <path d="M4.5 11l1 4.5h13l1-4.5" />
      <path d="M8 11v4.5" />
      <path d="M12 11v4.5" />
      <path d="M16 11v4.5" />
      <path d="M7 15.5 5.5 21.5" />
      <path d="M17 15.5l1.5 6" />
    </Base>
  );
}

/** Calefacción tiro balanceado: calefactor de pared con rejilla y llama visible. */
export function WallHeater(props: LucideProps) {
  return (
    <Base {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M5.5 8h13" />
      <path d="M5.5 10.5h13" />
      <path d="M12 17.6c1.2 0 2-.8 2-1.9 0-1.3-1.1-1.9-1.4-3-.8.5-1.3 1.3-1.3 2.1-.4-.3-.6-.6-.6-1.1-.5.5-.7 1.2-.7 1.9 0 1.2.8 2 2 2Z" />
    </Base>
  );
}
