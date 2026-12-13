"use client";

import { getImageProps } from "next/image";
import type { Photo as PhotoData } from "@/data/types";
import { imageMeta } from "@/lib/images";
import { Photo } from "./Photo";

/**
 * Foto del hero. Si mobile y desktop usan la misma foto → una sola imagen.
 * Si son distintas → <picture> con art direction (se descarga solo la que corresponde).
 */
export function HeroImage({ mobile, desktop }: { mobile: PhotoData; desktop: PhotoData }) {
  if (mobile.src === desktop.src) {
    return <Photo photo={mobile} eager sizes="(min-width: 1024px) 50vw, 100vw" />;
  }

  const common = { alt: desktop.alt, fill: true, loading: "eager", fetchPriority: "high" } as const;
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: desktop.src, sizes: "100vw" });
  const { props: mobileProps } = getImageProps({
    ...common,
    alt: mobile.alt,
    src: mobile.src,
    sizes: "100vw",
    placeholder: "blur",
    blurDataURL: imageMeta(mobile.src).blurDataURL,
  });

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- el alt viene en mobileProps */}
      <img
        {...mobileProps}
        className="object-cover"
        style={{ ...mobileProps.style, objectPosition: mobile.position ?? "center" }}
      />
    </picture>
  );
}
