# Cabañas Tierrafiel · Web

Landing de una sola página para **Cabañas Tierrafiel** (Reserva Forestal Bosque Peralta Ramos, Mar del Plata).
Next.js (App Router) + TypeScript + Tailwind CSS, con export estático listo para Vercel.

## Cómo correrlo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera el sitio estático en ./out
npm start          # sirve ./out para probar el build
```

Necesita Node 20 o más nuevo.

## Cómo cambiar textos

**Todo el contenido está en [`src/data/site.ts`](src/data/site.ts)**: textos, equipamiento, fotos, videos, contacto y mensajes de WhatsApp. No hace falta tocar componentes.

- En los títulos, la palabra entre `*asteriscos*` va en cursiva. Ej: `"Elegí tu *cabaña*"`.
- Los números de sección (01, 02…) salen solos del orden de `numberedSections`.
- Los mensajes de WhatsApp están en `whatsappMessages`, y el helper `whatsappLink()` está en [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts).
- Los íconos de equipamiento se eligen por nombre (`icon: "wifi"`). La lista está en [`src/components/icons.tsx`](src/components/icons.tsx).
- Arriba de `site.ts` hay una lista de **TODO** con lo que falta pedirle a la dueña.

## Cómo sumar fotos

1. Copiá la foto (JPG) en la carpeta que corresponda de `assets/` (`cabana-1-dormitorio`, `cabana-2-dormitorios` o `exteriores`).
2. Corré `npm run images`. Pasa todas las fotos a WebP en varios anchos (máx. 2000 px) dentro de `public/img/` y actualiza `src/data/images.generated.json`.
3. Agregala en `site.ts`, dentro de `photos`, con un `alt` descriptivo en español, y sumala a la galería que quieras (`cabins[i].gallery`, `galleryPhotos`…).

Opcional en cada foto: `position` (recorte, ej. `"70% 50%"`) y `zoom` (reencuadre, ej. `1.4`).

## Cómo sumar videos

1. Comprimí el video (ver abajo) y copialo en `assets/videos/`, junto con una portada `nombre-poster.jpg`.
2. Corré `npm run assets`, que hace `npm run images` (portadas) y después `npm run videos` (copia los mp4 a `public/videos/`).
3. Agregalo en `site.ts`, dentro de `videos`, y usalo donde corresponda:
   - `hero.video`: fondo del hero en desktop (loop, sin audio). En mobile no se carga.
   - `presentacion.video`: reel vertical al lado del texto de la presentación.
   - `cabins[i].videos[]`: videos de cada cabaña.
   - `park.videos[]`: videos de "El parque".
   - `videoSection.video`: video institucional de la sección 05.

Cada video lleva `format: "vertical"` (9:16) o `"horizontal"` (16:9), y `hasAudio`, que muestra el botón de sonido. Si un array queda vacío, ese bloque no se muestra.

### Comprimir con ffmpeg

Video con sonido (reels, recorridos, institucional):

```bash
ffmpeg -i original.mov -vf "scale='min(1080,iw)':-2" -c:v libx264 -crf 28 -preset slow \
  -c:a aac -b:a 128k -movflags +faststart nombre.mp4
```

Loop de fondo **sin audio** (hero):

```bash
ffmpeg -i original.mov -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 28 -preset slow \
  -an -movflags +faststart hero-loop.mp4
```

Para los verticales, `scale` limita el ancho a 1080 px. Si querés limitar el alto, usá `scale=-2:'min(1080,ih)'`.

Portada (un cuadro del segundo 1):

```bash
ffmpeg -ss 1 -i nombre.mp4 -frames:v 1 -q:v 3 nombre-poster.jpg
```

Apuntá a menos de ~10 MB por video. `-movflags +faststart` hace que empiece a reproducirse antes de terminar de bajar.

## Logos, favicon e imagen OG

`npm run logos` vectoriza los logos de `assets/logo/` a SVG transparentes (`public/brand/`) y genera `src/app/icon.png`, `src/app/apple-icon.png` y `public/og.jpg`.

## Estructura

```
assets/                 originales (fotos, logos, videos)
scripts/                optimize-images · copy-videos · build-logos
public/img|videos|brand archivos generados para la web
src/data/site.ts        TODO el contenido
src/lib/                helpers (whatsapp, imágenes, videos, focus trap…)
src/components/         un componente por archivo
src/components/sections secciones de la página (01 a 08)
src/app/                layout (SEO, fuentes, JSON-LD), página, sitemap y robots
```

## Deploy en Vercel

1. Subí el proyecto a GitHub.
2. En Vercel: **Add New → Project**, elegí el repo. Detecta Next.js solo, no hace falta configurar nada.
3. Cuando esté el dominio final, cargalo en Vercel (**Settings → Domains**) y actualizá `siteUrl` en `site.ts`, que se usa en el sitemap, OG y canonical.

Los archivos de `public/` (fotos y videos ya procesados) se suben con el repo, así que Vercel no necesita correr los scripts.
