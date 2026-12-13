import Image from "next/image";

const LOGOS = {
  horizontal: { light: "/brand/logo.svg", dark: "/brand/logo-claro.svg", w: 4833, h: 1380 },
  isotipo: { light: "/brand/isotipo.svg", dark: "/brand/isotipo-claro.svg", w: 2910, h: 3667 },
};

/**
 * Logo vectorizado (scripts/build-logos.mjs).
 * `onDark` usa la versión en crema/verde claro para fondos oscuros o fotos.
 */
export function Logo({
  variant = "horizontal",
  onDark = false,
  className = "",
  eager = false,
}: {
  variant?: keyof typeof LOGOS;
  onDark?: boolean;
  className?: string;
  eager?: boolean;
}) {
  const l = LOGOS[variant];
  return (
    <Image
      src={onDark ? l.dark : l.light}
      alt="Cabañas Tierrafiel"
      width={l.w}
      height={l.h}
      loading={eager ? "eager" : "lazy"}
      unoptimized
      className={className}
    />
  );
}
