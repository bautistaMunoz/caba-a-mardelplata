# Prompt para Claude Code — Web de Cabañas Tierrafiel (Mar del Plata)

> Copiá todo lo que está debajo de la línea y pegáselo a Claude Code, parado en la carpeta `cabaña-mardel`.

---

## Contexto

Necesito que armes la web de **Cabañas Tierrafiel**, un complejo de cabañas de alquiler turístico en la **Reserva Forestal Bosque Peralta Ramos, Mar del Plata**, funcionando **desde 2007**. Es una landing de una sola página, en español rioplatense (voseo: "consultá", "escribinos", "elegí"), pensada para que la gente vea las cabañas y termine escribiendo por WhatsApp para consultar disponibilidad.

Todos los assets están en `./assets/` (detalle más abajo). Ya hice otras webs del mismo rubro con esta misma lógica, que sirven de referencia de **estructura y tono, no para copiar**:

- https://caba-alasjuanas.vercel.app/ (cabañas en Mar del Plata, la más parecida)
- https://www.laandyna.com.ar/ (dos casas en Caviahue)
- https://www.hotelnora.com.ar/ (hotel en San Juan)

Si podés abrirlas, miralas antes de arrancar. Lo que nos gusta de esas webs y queremos mantener:

- **Una sola página con navegación por anclas** y header fijo que se achica o toma fondo al scrollear.
- **Hero a pantalla completa** con foto, *kicker* en versalitas arriba del título (lugar), H1 con el nombre, subtítulo corto y **dos CTA**: uno a WhatsApp y otro que baja a las cabañas.
- **Títulos grandes con una palabra clave en cursiva** (como "Descanso a *300 metros* del mar" en Las Juanas).
- **Secciones numeradas** (01, 02, 03…) como detalle editorial. Que sean correlativas, sin saltear números.
- **Selector de unidades con tarjetas** (como La Andyna): miniatura + nombre + capacidad, que lleva al bloque de cada cabaña. Cada bloque repite el mismo patrón: foto principal, nombre, capacidad, descripción, equipamiento, galería y CTA.
- **Ubicación con mapa de Google embebido** y datos clave al lado (como Nora y Las Juanas).
- **WhatsApp con mensaje armado de antemano** en todos los CTA, nunca un ancla muerta a #contacto.
- Footer con marca, navegación repetida, contacto, redes y crédito "Desarrollado por WebPmarg".

Lo que queremos **mejorar** respecto de esas webs:

- **Lightbox real en las galerías** (abrir foto en grande, flechas, swipe en mobile, cerrar con Esc o tocando afuera).
- **Botón flotante de WhatsApp** fijo abajo a la derecha (en ninguna de las anteriores estaba fijo).
- **Espacios preparados para videos** (ver sección Videos).
- CTA de cada cabaña con el **tipo de cabaña ya escrito en el mensaje de WhatsApp**.

## Stack

- **Next.js (App Router) + TypeScript + Tailwind CSS**, export estático, listo para deploy en **Vercel**.
- Imágenes con `next/image`, lazy loading, `sizes` correctos. Antes de usarlas, pasalas a WebP y redimensioná a un máximo de 2000 px de ancho (algunas fotos vienen pesadas).
- Todo el contenido (textos, equipamiento, fotos, videos, contacto) en **un solo archivo de datos** `src/data/site.ts`, para que cambiar un texto o sumar una foto o un video no implique tocar componentes.
- Mobile first. La mayoría de las visitas van a venir del celular, desde Instagram.
- Sin librerías pesadas: el lightbox y el carrusel, hechos a mano o con algo liviano (por ejemplo `yet-another-react-lightbox`).

## Identidad visual

### Logo

En `assets/logo/`:

- `logo-completo.jpg`: isotipo + "TIERRAFIEL CABAÑAS", fondo blanco. Va en el header (versión horizontal) y en el footer.
- `isotipo-fondo-claro.jpg`: solo el dibujo (árbol verde + cabaña con chimenea en gris), fondo blanco.
- `isotipo-fondo-oscuro.jpg`: el mismo dibujo en verde y crema sobre fondo verde grisáceo. Sirve para el footer, el favicon o el hero.

**Importante:** los logos vienen en JPG con fondo. **Vectorizalos a SVG con fondo transparente** (son trazos simples: árbol, techo, chimenea, ventana) para que se vean nítidos y se apoyen sobre cualquier color. Si no queda prolijo, recortá el fondo y exportá PNG transparente en alta. Generá también el favicon y la imagen OG (1200×630) a partir del isotipo.

### Colores

La dueña pidió **verdes pastel y gris bisonte**. La web tiene que vivir en esa gama. Paleta base, sacada del logo y ajustada:

| Token | Hex | Uso |
|---|---|---|
| `crema` | `#F7F5F0` | Fondo general |
| `menta` | `#E3EDE0` | Fondos de secciones alternadas, tarjetas |
| `salvia` | `#A9C4A4` | Detalles, bordes, íconos, hover |
| `verde-bosque` | `#4C6C69` | Secciones oscuras (ubicación o contacto), footer. Es el fondo del isotipo oscuro |
| `bisonte` | `#8F867C` | Gris bisonte del logo: kickers, textos secundarios, líneas |
| `bisonte-oscuro` | `#3F3A35` | Texto principal |
| `verde-logo` | `#4CAF5A` | Solo como acento mínimo (el verde del árbol). No usarlo en botones grandes ni fondos |

- Botones principales: fondo `verde-bosque` y texto crema. Botones secundarios: borde `bisonte`.
- Botón de WhatsApp flotante: puede usar el verde de WhatsApp, pero en un tono apagado que no choque con la paleta.
- Que todo pase contraste AA.

### Tipografía

- **Títulos:** una serif elegante con buena cursiva (por ejemplo Cormorant Garamond o Fraunces). La cursiva se usa en la palabra clave de cada título.
- **Textos:** una sans limpia (Inter o DM Sans).
- **Kickers:** sans en mayúsculas con letter-spacing amplio, en color `bisonte`.
- La tipografía del logo es caligráfica y rústica. **No la imites** en los títulos: el logo va como imagen.

### Clima general

Natural, tranquilo y luminoso: bosque, madera, verde. Mucho aire entre secciones, fotos grandes y bordes suaves (radius chico, no burbujas). Animaciones sutiles: fade-up al entrar en pantalla, con `prefers-reduced-motion` respetado. Nada de efectos llamativos.

## Estructura de la página (en este orden)

### Header (fijo)
Logo a la izquierda. Menú: **Inicio · Las cabañas · Comodidades · El parque · Galería · Ubicación · Contacto**. Botón **"Reservar"** que abre WhatsApp. En mobile, menú hamburguesa a pantalla completa.

### 1. Hero (`#inicio`)
- Foto de fondo con overlay suave para que se lea el texto: **`exteriores/04-frente-cabanas-y-parque.jpg`** (frente de las cabañas con el parque y el camino de lajas).
  - Todas las fotos exteriores son **verticales**: en mobile entran perfecto como fondo del hero.
  - En desktop el fondo es **un video en loop** (`videos/hero-loop.mp4`, ver sección Videos). Con video de fondo en desktop, el hero vuelve a ser a pantalla completa y el problema de las fotos verticales queda resuelto.
- Kicker: `RESERVA FORESTAL BOSQUE PERALTA RAMOS · MAR DEL PLATA`
- H1: **Tierrafiel**
- Subtítulo: "Cabañas en el *bosque*, a minutos del mar" (ajustá la frase, pero no inventes distancias).
- Sello chico: "Desde 2007".
- CTA 1: **Consultar disponibilidad** (WhatsApp). CTA 2: **Conocé las cabañas** (ancla a `#cabanas`).

### 2. Presentación (sección 01)
- Título: "Tu lugar en el *bosque*".
- Texto base de la dueña (podés pulirlo sin cambiar el sentido): *"Nuestras cabañas están totalmente equipadas para que tu estadía sea lo más confortable posible."* Sumá contexto: reserva forestal, desde 2007, atención de los dueños.
- Tres datos destacados en fila: **Desde 2007** · **Parque de 1800 m²** · **Piscina 8×5 m**.
- Al lado del texto, el reel vertical `videos/reel-bosque.mp4` (ver sección Videos).

### 3. Las cabañas (`#cabanas`, sección 02)
- Título: "Elegí tu *cabaña*".
- **Selector de dos tarjetas** (miniatura + nombre + capacidad) que llevan a cada bloque:
  - **Cabaña 1 dormitorio**, para 2/3 personas. Miniatura: `cabana-1-dormitorio/05-dormitorio-ventanal.jpg`
  - **Cabaña 2 dormitorios**, para 4/5 personas. Miniatura: `cabana-2-dormitorios/03-living-con-escalera.jpg`
- **Bloque por cabaña** (`#cabana-1-dormitorio` y `#cabana-2-dormitorios`), mismo patrón para las dos:
  - Foto principal grande + numeral ("I" / "II").
  - Nombre, capacidad con ícono de personas, cantidad de dormitorios.
  - Descripción breve: escribí una de 2 o 3 líneas a partir de lo que se ve en las fotos (planta baja con living, cocina y comedor; dormitorios arriba; ventanales al verde; parrilla propia). No inventes metros cuadrados, cantidad de baños ni nada que no esté acá.
  - Equipamiento con íconos (la lista está más abajo).
  - **Galería** de la cabaña: grilla en desktop, carrusel deslizable en mobile, con lightbox.
  - **Video** de la cabaña, si tiene (ver sección Videos).
  - CTA **"Consultar por esta cabaña"**, que abre WhatsApp con el tipo de cabaña en el mensaje.

### 4. Comodidades (`#comodidades`, sección 03)
- Título: "Todo lo que necesitás para tu *estadía*".
- Aclaración arriba de la grilla: "Ambas cabañas están equipadas con:"
- Grilla de tarjetas con ícono (Lucide o similar, trazo fino) + título + una línea:
  1. **Calefacción tiro balanceado**
  2. **Heladera con freezer**
  3. **Cocina completa**
  4. **Parrilla individual con mesa exterior**
  5. **WiFi**
  6. **TV** (la dueña dijo "TV plasma"; en la web poné solo "TV")
  7. **Alarma**
  8. **Cama sommier**
  9. **Blanquería completa**

### 5. El parque y la piscina (`#parque`, sección 04)
- Título: "Un parque para *disfrutar*".
- Destacados: **Parque de 1800 m², muy soleado** · **Piscina de 8×5 m con deck y reposeras** · **Parrilla propia con mesa exterior en cada cabaña**.
- Fotos, en un layout editorial (no una grilla pareja):
  - **Protagonista:** `exteriores/01-piscina-deck-reposeras.jpg`, la piscina con el deck y las reposeras al atardecer. Es la foto más vendedora del sitio. La parte izquierda la ocupa una escultura en primer plano, así que recortá con `object-position` hacia la derecha para que se vean la pileta y las reposeras.
  - `exteriores/03-cabana-parrilla-y-jardin.jpg`: la cabaña de piedra con la parrilla y la mesa en el jardín.
  - `exteriores/02-jardin-buda.jpg`: detalle del jardín (escultura entre agapantos). Sirve como foto de clima, más chica.
  - Las parrillas de cada cabaña (`cabana-1-dormitorio/07-parrilla.jpg` y `cabana-2-dormitorios/07-parrilla.jpg`) pueden ir acá también o quedar solo en cada cabaña. Que no se repitan muy cerca.
- **Reel de la mesa exterior** (ver sección Videos).

### 6. Video (`#video`, sección 05)
- Título: "Conocé Tierrafiel en *un minuto*".
- `videos/video-general.mp4` grande, 16:9, con poster y botón de play (detalle en la sección Videos).
- Debajo, un CTA chico: "¿Te imaginás acá? **Consultá disponibilidad**" (WhatsApp).

### 7. Galería (`#galeria`, sección 06)
- Título: "Conocé *Tierrafiel*".
- Grilla tipo masonry con todas las fotos, más **filtros: Todas · Cabaña 1 dormitorio · Cabaña 2 dormitorios · Exteriores**.
- Lightbox con flechas, contador ("3 / 14"), swipe y Esc.
- Link: "Más fotos en Instagram → @tierrafiel_mdq".

### 8. Ubicación (`#ubicacion`, sección 07, fondo `verde-bosque`)
- Título: "En la reserva forestal *Bosque Peralta Ramos*".
- Dirección: **Calchaquíes esquina Don Arturo, Reserva Forestal Bosque Peralta Ramos, Mar del Plata**.
- Texto corto sobre el entorno (bosque, tranquilidad, naturaleza). **No inventes distancias** a la playa ni al centro: dejá un campo opcional en `site.ts` por si la dueña las pasa.
- Mapa de Google embebido centrado en `-38.08098220825195, -57.572288513183594`. Ejemplo: `https://www.google.com/maps?q=-38.08098220825195,-57.572288513183594&z=16&output=embed`. Carga lazy.
- Botón **"Cómo llegar"**: https://www.google.com/maps/search/Caba%C3%B1as%20Tierrafiel/@-38.08098220825195,-57.572288513183594,17z

### 9. Contacto / Reservas (`#contacto`, sección 08)
- Título: "Tu escapada al bosque *empieza acá*".
- Texto: "Escribinos con tus fechas y cantidad de personas, y te pasamos disponibilidad y tarifas."
- CTA grande: **Escribinos por WhatsApp**.
- Datos:
  - WhatsApp y teléfono: **+54 9 223 595-8381** (`tel:+5492235958381`)
  - Email: **tierrafiel2007@gmail.com** (`mailto:`)
  - Instagram: **@tierrafiel_mdq**, https://www.instagram.com/tierrafiel_mdq/
- Opcional, si es simple: un mini formulario (nombre, fechas de entrada y salida, personas, tipo de cabaña) que **no envía nada a un servidor**: arma el texto y abre WhatsApp con todo completo.

### Footer
Logo (versión para fondo oscuro), frase corta y "Desde 2007". Navegación repetida, contacto, Instagram y WhatsApp. "© {año actual} Cabañas Tierrafiel · Mar del Plata". Crédito "Desarrollado por WebPmarg" con link.

### Botón flotante de WhatsApp
Fijo abajo a la derecha en todas las pantallas, con un tooltip "¿Consultás disponibilidad?" que aparece una sola vez a los pocos segundos. No tiene que tapar el CTA del hero en mobile.

## WhatsApp: mensajes armados

Número para los links: `5492235958381`. Usar `https://wa.me/5492235958381?text=` con el texto URL-encoded.

- General: "Hola! Quería consultar disponibilidad en Cabañas Tierrafiel."
- Cabaña 1 dormitorio: "Hola! Quería consultar disponibilidad para la cabaña de 1 dormitorio (2/3 personas)."
- Cabaña 2 dormitorios: "Hola! Quería consultar disponibilidad para la cabaña de 2 dormitorios (4/5 personas)."

Centralizalo en un helper `whatsappLink(tipo?)`.

## Videos

Los videos ya están en `assets/videos/`, comprimidos y con su imagen de portada (`-poster.jpg`). Pasalos a `public/videos/`. Hacé un componente `VideoBlock` que:

- Lea los videos desde `site.ts` (`hero.video`, `presentacion.video`, `cabanas[i].videos[]`, `parque.videos[]`), así se pueden cambiar o sumar sin tocar componentes.
- Soporte **verticales 9:16** y **horizontales 16:9**. El formato se indica en los datos. Los verticales van en un marco tipo "reel" (bordes redondeados chicos, ancho máximo ~360 px) al lado del texto, nunca estirados.
- Use `<video>` nativo con `poster`, `preload="none"`, `playsinline`. Arranca **en silencio** cuando entra en pantalla (IntersectionObserver) y se pausa al salir. Botón propio para activar el sonido y controles para pausar.
- Si un array está vacío, el bloque no se renderiza.

**Qué video va en cada lugar:**

| Archivo | Formato | Dónde va |
|---|---|---|
| `hero-loop.mp4` (24 s, sin audio) | Horizontal | **Fondo del hero en desktop**: loop, muted, autoplay. Arranca con el frente de la cabaña y sigue con la toma de dron, el parque, la piscina y los dormitorios. Poster: `hero-loop-poster.jpg`. **En mobile no lo cargues**: el hero muestra la foto `exteriores/04-frente-cabanas-y-parque.jpg` (vertical). Respetá `prefers-reduced-motion` y `saveData` mostrando solo el poster |
| `video-general.mp4` (48 s, con música) | Horizontal | Sección propia **"Conocé Tierrafiel en un minuto"** entre "El parque" y "Galería": video grande 16:9 con poster y botón de play centrado (no autoplay). Es el video institucional, con dron, cabañas, piscina y desayuno, y cierra con el logo |
| `reel-bosque.mp4` (16 s) | Vertical | En **Presentación (sección 01)**, al lado del texto. Trae quemado el texto "¿Y si vamos a pasar unos días al bosque?" y cierra con el logo y "Bosque Peralta Ramos, Mar del Plata". El título de la sección no tiene que repetir esa frase |
| `cabana-2-dormitorios-recorrido.mp4` (45 s) | Vertical | En el bloque de la **Cabaña 2 dormitorios**: recorrido desde adentro (living, escalera, comedor) hasta la mesa exterior y el parque |
| `reel-vacaciones-mesa.mp4` (12 s) | Vertical | En **"El parque"**: mesa exterior puesta con vino, al lado de la parrilla. Trae quemado "Vacaciones · Bosque y Playa" y cierra con el logo |

- La **Cabaña 1 dormitorio** no tiene video por ahora: su bloque queda solo con fotos.
- El hero-loop es de 1024 px de ancho, así que a pantalla completa en monitores grandes se ve algo blando. Poné un overlay un poco más marcado (degradado oscuro abajo y a la izquierda, donde va el texto) para que no se note, y dejá preparado en `site.ts` reemplazarlo por una versión en mayor resolución si la dueña la consigue.
- Agregá en el README cómo comprimir videos nuevos con ffmpeg (H.264, CRF ~28, máximo 1080 px, `-movflags +faststart`, sin audio si es un loop de fondo).

## Assets disponibles

```
assets/
  logo/
    logo-completo.jpg            → isotipo + "TIERRAFIEL CABAÑAS" (fondo blanco)
    isotipo-fondo-claro.jpg      → dibujo solo (fondo blanco)
    isotipo-fondo-oscuro.jpg     → dibujo en verde/crema sobre #4C6C69
  cabana-1-dormitorio/           → 2/3 personas
    01-living-principal.jpg      → living luminoso, sillón azul, TV (candidata a hero provisorio)
    02-living-sillon.jpg         → sillón y cuadro, vertical
    03-cocina-y-escalera.jpg     → cocina completa, comedor y escalera a planta alta
    04-comedor-y-tv.jpg          → comedor con salida al jardín
    05-dormitorio-ventanal.jpg   → dormitorio con ventanal al verde
    06-dormitorio-cama.jpg       → dormitorio, cama sommier, puerta-ventana al balcón
    07-parrilla.jpg              → parrilla individual con mesa exterior, vertical
  cabana-2-dormitorios/          → 4/5 personas
    01-comedor-salida-al-jardin.jpg
    02-comedor-rincon.jpg        → vertical
    03-living-con-escalera.jpg
    04-living-hacia-comedor.jpg  → vertical
    05-dormitorio-principal.jpg  → cama sommier, cortinas rojas, vertical
    06-dormitorio-camas-simples.jpg → vertical
    07-parrilla.jpg              → parrilla con mesa exterior y jardín
  exteriores/                    → todas verticales
    01-piscina-deck-reposeras.jpg   → piscina, deck y reposeras al atardecer (escultura en primer plano a la izquierda)
    02-jardin-buda.jpg              → escultura de Buda entre agapantos y enredaderas
    03-cabana-parrilla-y-jardin.jpg → cabaña de piedra, parrilla, mesa y parque
    04-frente-cabanas-y-parque.jpg  → frente de las cabañas, parque y camino de lajas (hero)
  videos/
    hero-loop.mp4 (+ poster)                      → horizontal, 24 s, sin audio
    video-general.mp4 (+ poster)                  → horizontal, 48 s, video institucional
    reel-bosque.mp4 (+ poster)                    → vertical, 16 s
    reel-vacaciones-mesa.mp4 (+ poster)           → vertical, 12 s
    cabana-2-dormitorios-recorrido.mp4 (+ poster) → vertical, 45 s
```

Pasá todo a `public/` con la misma estructura y en WebP. Escribí `alt` descriptivos en español para cada foto.

## SEO y detalles técnicos

- `<title>`: "Cabañas Tierrafiel | Bosque Peralta Ramos, Mar del Plata".
- Meta description: cabañas equipadas para 2 a 5 personas en la reserva forestal Bosque Peralta Ramos, con piscina y parque, desde 2007.
- Open Graph y Twitter card con la imagen OG. `theme-color` `#4C6C69`.
- JSON-LD `LodgingBusiness` con nombre, dirección, geo, teléfono, email, Instagram y amenities.
- `lang="es-AR"`, `sitemap.xml`, `robots.txt`.
- Lighthouse: 90 o más en todas las categorías, sobre todo Performance en mobile.
- Accesibilidad: navegación con teclado, foco visible, lightbox con focus trap, `aria-label` en los botones de íconos.

## Lo que falta pedirle a la dueña (dejalo como TODO en `site.ts`, no lo inventes)

- Una versión en mayor resolución del video institucional, si existe (para el hero en desktop).
- Fotos de los **baños**.
- Cantidad de cabañas de cada tipo.
- Distancia a la playa o al centro, si quiere mostrarla.
- Políticas: check-in y check-out, mascotas, estadía mínima, seña y formas de pago.
- Otras redes (Facebook, TikTok) y dominio final.
- Si tiene, el video de la piscina y uno de la cabaña de 1 dormitorio.

## Entregables

1. Proyecto Next.js funcionando (`npm run dev`) y con build estático sin errores.
2. `src/data/site.ts` con todo el contenido y los TODOs marcados.
3. Logo en SVG o PNG transparente, favicon e imagen OG.
4. `README.md` con: cómo correrlo, cómo cambiar textos, cómo sumar fotos y videos (incluido el comando de ffmpeg) y cómo deployar en Vercel.

Antes de dar por terminado: revisá la página en 375 px, 768 px y 1440 px, probá todos los links de WhatsApp, el lightbox, el mapa y que no haya scroll horizontal en mobile.
