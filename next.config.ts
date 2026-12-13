import type { NextConfig } from "next";

// Export estático para Vercel (o cualquier hosting de archivos).
// Nota: cacheComponents y partialPrefetching no son compatibles con output: "export".
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Las imágenes se pre-generan en WebP con `npm run images` (scripts/optimize-images.mjs).
    // El loader elige el ancho generado más cercano.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 800, 1200, 1600, 2000],
    imageSizes: [240, 360],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
