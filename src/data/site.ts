// ============================================================================
//  CONTENIDO DE LA WEB — Cabañas Tierrafiel
//  Todo lo que se ve en la página sale de este archivo.
//  Para cambiar un texto, sumar una foto o un video, editá acá: no hace falta
//  tocar los componentes. Ver README.md → "Cómo cambiar contenido".
// ============================================================================
//
//  TODO (pedirle a la dueña, no inventar):
//   - [ ] Versión en mayor resolución del video del hero / institucional (`hero.video.src`).
//   - [ ] Fotos de los baños.
//   - [ ] Cantidad de cabañas de cada tipo.
//   - [ ] Distancia a la playa / al centro (campo `location.distances`).
//   - [ ] Políticas: check-in/out, mascotas, estadía mínima, seña y formas de pago (`policies`).
//   - [ ] Otras redes (Facebook, TikTok) y dominio final (`siteUrl`).
//   - [ ] Si tiene: video de la piscina y uno de la cabaña de 1 dormitorio.
// ============================================================================

import type { Cabin, Feature, Photo, Video } from "./types";

// ---------------------------------------------------------------------------
// Marca y contacto
// ---------------------------------------------------------------------------

/** TODO: reemplazar por el dominio final cuando esté. Se usa en sitemap, OG y canonical. */
export const siteUrl = "https://cabanas-tierrafiel.vercel.app";

export const brand = {
  name: "Cabañas Tierrafiel",
  shortName: "Tierrafiel",
  since: 2007,
  tagline: "Cabañas en el bosque de Mar del Plata",
};

export const contact = {
  whatsappNumber: "5492235958381",
  phoneDisplay: "+54 9 223 595-8381",
  phoneHref: "tel:+5492235958381",
  email: "tierrafiel2007@gmail.com",
  instagram: {
    handle: "@tierrafiel_mdq",
    url: "https://www.instagram.com/tierrafiel_mdq/",
  },
  // TODO: sumar si la dueña las pasa. Ej: { name: "Facebook", url: "https://…" }
  otherSocials: [] as { name: string; url: string }[],
};

export const whatsappMessages = {
  general: "Hola! Quería consultar disponibilidad en Cabañas Tierrafiel.",
  "cabana-1-dormitorio":
    "Hola! Quería consultar disponibilidad para la cabaña de 1 dormitorio (2/3 personas).",
  "cabana-2-dormitorios":
    "Hola! Quería consultar disponibilidad para la cabaña de 2 dormitorios (4/5 personas).",
} as const;

export const credit = {
  label: "Desarrollado por WebPmarg",
  url: "https://www.webpmarg.com.ar/",
};

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export const seo = {
  title: "Cabañas Tierrafiel | Bosque Peralta Ramos, Mar del Plata",
  description:
    "Cabañas equipadas para 2 a 5 personas en la reserva forestal Bosque Peralta Ramos, Mar del Plata. Piscina, parque de 1800 m² y parrilla propia. Desde 2007.",
  ogImage: "/og.jpg",
  themeColor: "#4C6C69",
};

// ---------------------------------------------------------------------------
// Navegación y numeración de secciones
// El número (01, 02…) se calcula solo según el orden de `numberedSections`.
// ---------------------------------------------------------------------------

export const nav = [
  { href: "#inicio", label: "Inicio" },
  { href: "#cabanas", label: "Las cabañas" },
  { href: "#comodidades", label: "Comodidades" },
  { href: "#parque", label: "El parque" },
  { href: "#galeria", label: "Galería" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

export const numberedSections = [
  "presentacion",
  "cabanas",
  "comodidades",
  "parque",
  "video",
  "galeria",
  "ubicacion",
  "contacto",
] as const;

// ---------------------------------------------------------------------------
// Fotos (todas las rutas salen de `npm run images`)
// ---------------------------------------------------------------------------

const img = {
  c1: (n: string) => `/img/cabana-1-dormitorio/${n}`,
  c2: (n: string) => `/img/cabana-2-dormitorios/${n}`,
  ext: (n: string) => `/img/exteriores/${n}`,
};

export const photos = {
  c1: {
    living: { src: img.c1("01-living-principal"), alt: "Living luminoso de la cabaña de 1 dormitorio, con sillón azul y TV" },
    sillon: { src: img.c1("02-living-sillon"), alt: "Rincón del living con sillón y cuadro" },
    cocina: { src: img.c1("03-cocina-y-escalera"), alt: "Cocina completa y comedor, con la escalera a la planta alta" },
    comedor: { src: img.c1("04-comedor-y-tv"), alt: "Comedor con salida al jardín" },
    dormitorio: { src: img.c1("05-dormitorio-ventanal"), alt: "Dormitorio con ventanal que da al verde" },
    cama: { src: img.c1("06-dormitorio-cama"), alt: "Dormitorio con cama sommier y puerta-ventana al balcón" },
    parrilla: { src: img.c1("07-parrilla"), alt: "Parrilla individual con mesa exterior de la cabaña de 1 dormitorio" },
  },
  c2: {
    mesaJardin: { src: img.c2("08-comedor-mesa-al-jardin"), alt: "Mesa del comedor junto al ventanal abierto al jardín" },
    comedor: { src: img.c2("01-comedor-salida-al-jardin"), alt: "Comedor de la cabaña de 2 dormitorios con salida al jardín" },
    rincon: { src: img.c2("02-comedor-rincon"), alt: "Rincón del comedor" },
    living: { src: img.c2("03-living-con-escalera"), alt: "Living con escalera a la planta alta" },
    livingComedor: { src: img.c2("04-living-hacia-comedor"), alt: "Vista del living hacia el comedor" },
    dormitorio: { src: img.c2("05-dormitorio-principal"), alt: "Dormitorio principal con cama sommier y cortinas rojas" },
    simples: { src: img.c2("06-dormitorio-camas-simples"), alt: "Segundo dormitorio con camas simples" },
    parrilla: { src: img.c2("07-parrilla"), alt: "Parrilla con mesa exterior y jardín de la cabaña de 2 dormitorios" },
  },
  ext: {
    piscina: { src: img.ext("01-piscina-deck-reposeras"), alt: "Piscina con deck de madera y reposeras al atardecer, rodeada de árboles", position: "100% 62%", zoom: 1.5 },
    piscinaBuda: { src: img.ext("05-piscina-y-buda"), alt: "Piscina rodeada de jardín, con la escultura de Buda entre las plantas" },
    buda: { src: img.ext("02-jardin-buda"), alt: "Escultura de Buda entre agapantos y enredaderas en el jardín" },
    parrillaJardin: { src: img.ext("03-cabana-parrilla-y-jardin"), alt: "Cabaña de piedra con la parrilla, la mesa y el parque", position: "55% 65%" },
    frente: { src: img.ext("04-frente-cabanas-y-parque"), alt: "Frente de las cabañas con el parque, flores y el camino de lajas", position: "50% 32%" },
  },
} satisfies Record<string, Record<string, Photo>>;

// ---------------------------------------------------------------------------
// Videos (los mp4 van en assets/videos → `npm run videos`; las portadas → `npm run images`)
// ---------------------------------------------------------------------------

export const videos = {
  heroLoop: {
    // TODO: es de 1024 px; si la dueña consigue una versión en mayor resolución, reemplazar acá.
    src: "/videos/hero-loop.mp4",
    poster: "/img/videos/hero-loop-poster",
    format: "horizontal",
    hasAudio: false,
    label: "Recorrido por Tierrafiel: el frente de la cabaña, vista de dron, el parque, la piscina y los dormitorios",
  },
  general: {
    src: "/videos/video-general.mp4",
    poster: "/img/videos/video-general-poster",
    format: "horizontal",
    hasAudio: true,
    label: "Video institucional de Cabañas Tierrafiel: dron, cabañas, piscina y desayuno",
  },
  reelBosque: {
    src: "/videos/reel-bosque.mp4",
    poster: "/img/videos/reel-bosque-poster",
    format: "vertical",
    hasAudio: true,
    label: "Reel: ¿Y si vamos a pasar unos días al bosque? Las cabañas entre los árboles del Bosque Peralta Ramos",
  },
  reelMesa: {
    src: "/videos/reel-vacaciones-mesa.mp4",
    poster: "/img/videos/reel-vacaciones-mesa-poster",
    format: "vertical",
    hasAudio: true,
    label: "Reel: mesa exterior puesta con vino al lado de la parrilla. Vacaciones, bosque y playa",
  },
  recorridoCabana2: {
    src: "/videos/cabana-2-dormitorios-recorrido.mp4",
    poster: "/img/videos/cabana-2-dormitorios-recorrido-poster",
    format: "vertical",
    hasAudio: true,
    label: "Recorrido por la cabaña de 2 dormitorios: living, escalera, comedor, mesa exterior y parque",
  },
} satisfies Record<string, Video>;

// ---------------------------------------------------------------------------
// 0. Hero
// ---------------------------------------------------------------------------

export const hero = {
  kicker: "Reserva Forestal Bosque Peralta Ramos · Mar del Plata",
  title: "Tierrafiel",
  // El texto entre *asteriscos* va en cursiva.
  subtitle: "Cabañas en el *bosque*, a minutos del mar",
  badge: "Desde 2007",
  ctaSecondary: "Conocé las cabañas",
  /** Foto de fondo en mobile (vertical). En mobile el video NO se carga. */
  imageMobile: photos.ext.frente,
  /**
   * Fondo en desktop:
   * - "full": pantalla completa con `video` en loop (y su portada mientras carga,
   *   o fija si el usuario pide menos movimiento o ahorro de datos).
   * - "split": texto a la izquierda y `imageDesktop` (vertical) a la derecha, sin video.
   */
  desktopLayout: "full" as "split" | "full",
  imageDesktop: { src: videos.heroLoop.poster, alt: "Frente de una de las cabañas con la mesa en el jardín" } as Photo,
  video: videos.heroLoop as Video | null,
};

// ---------------------------------------------------------------------------
// 01. Presentación
// ---------------------------------------------------------------------------

export const presentacion = {
  kicker: "Bienvenidos",
  title: "Tu lugar en el *bosque*",
  paragraphs: [
    "Nuestras cabañas están totalmente equipadas para que tu estadía sea lo más confortable posible.",
    "Ubicación inmejorable. A solo 2 minutos del Faro y rodeado de las mejores playas de la ciudad. Hacia el sur te espera Chapadmalal, y hacia el norte, los paseos de compras de Puerto, Alem y Güemes.",
  ],
  /** Reel vertical al lado del texto. Si es null, se muestra `photo`. */
  video: videos.reelBosque as Video | null,
  photo: photos.ext.buda,
};

// ---------------------------------------------------------------------------
// 02. Las cabañas
// ---------------------------------------------------------------------------

export const cabinsSection = {
  kicker: "Las cabañas",
  title: "Elegí tu *cabaña*",
  lead: "Dos tipos de cabaña, mismo cuidado. Las dos tienen planta baja con living, cocina y comedor, dormitorios arriba y parrilla propia.",
  /** Si es true, cada cabaña muestra también la lista completa de equipamiento (además de Comodidades). */
  showFullAmenitiesInCabin: false,
};

export const cabins: Cabin[] = [
  {
    id: "cabana-1-dormitorio",
    numeral: "I",
    name: "Cabaña 1 dormitorio",
    shortName: "1 dormitorio",
    capacity: "2/3 personas",
    bedrooms: "1 dormitorio",
    thumb: photos.c1.dormitorio,
    cover: photos.c1.living,
    description:
      "En planta baja, un living luminoso, cocina completa y comedor con salida al jardín. Arriba, el dormitorio con cama sommier y ventanal al verde. Afuera, tu parrilla con mesa para comer al aire libre.",
    highlights: [
      { icon: "users", title: "Para 2/3 personas" },
      { icon: "bedDouble", title: "1 dormitorio en planta alta", text: "Cama sommier y ventanal al verde" },
      { icon: "sofa", title: "Living, cocina y comedor", text: "Con salida al jardín" },
      { icon: "grill", title: "Parrilla propia", text: "Con mesa exterior" },
    ],
    gallery: [
      photos.c1.living,
      photos.c1.cocina,
      photos.c1.comedor,
      photos.c1.sillon,
      photos.c1.dormitorio,
      photos.c1.cama,
      photos.c1.parrilla,
    ],
    // Ej: { src: "/videos/cabana-1-dormitorio.mp4", poster: photos.c1.cama.src, format: "vertical", title: "El dormitorio" }
    videos: [], // TODO: si la dueña tiene, video de esta cabaña
    whatsappMessage: whatsappMessages["cabana-1-dormitorio"],
  },
  {
    id: "cabana-2-dormitorios",
    numeral: "II",
    name: "Cabaña 2 dormitorios",
    shortName: "2 dormitorios",
    capacity: "4/5 personas",
    bedrooms: "2 dormitorios",
    thumb: photos.c2.living,
    cover: photos.c2.mesaJardin,
    description:
      "Living y comedor en planta baja, con salida directa al jardín. En la planta alta, dos dormitorios: uno con cama sommier y otro con camas simples. Parrilla propia con mesa exterior para las comidas en el parque.",
    highlights: [
      { icon: "users", title: "Para 4/5 personas" },
      { icon: "bedDouble", title: "2 dormitorios en planta alta", text: "Uno con cama sommier y otro con camas simples" },
      { icon: "sofa", title: "Living, cocina y comedor", text: "Con salida al jardín" },
      { icon: "grill", title: "Parrilla propia", text: "Con mesa exterior" },
    ],
    gallery: [
      photos.c2.mesaJardin,
      photos.c2.comedor,
      photos.c2.living,
      photos.c2.livingComedor,
      photos.c2.rincon,
      photos.c2.dormitorio,
      photos.c2.simples,
      photos.c2.parrilla,
    ],
    // Sacado a pedido. Para volver a mostrarlo: videos: [videos.recorridoCabana2]
    videos: [],
    whatsappMessage: whatsappMessages["cabana-2-dormitorios"],
  },
];

// ---------------------------------------------------------------------------
// 03. Comodidades
// ---------------------------------------------------------------------------

export const amenitiesSection = {
  kicker: "Comodidades",
  title: "Todo lo que necesitás para tu *estadía*",
  lead: "Ambas cabañas están equipadas con:",
};

export const amenities: Feature[] = [
  { icon: "heater", title: "Calefacción tiro balanceado", text: "Para estar cómodos cualquier época del año." },
  { icon: "fridge", title: "Heladera con freezer", text: "Para las compras de toda la estadía." },
  { icon: "cooking", title: "Cocina completa", text: "Para cocinar como en casa." },
  { icon: "grill", title: "Parrilla individual con mesa exterior", text: "Cada cabaña tiene la suya, en el jardín." },
  { icon: "wifi", title: "WiFi", text: "Conexión en la cabaña." },
  { icon: "tv", title: "TV", text: "Para las noches tranquilas." },
  { icon: "alarm", title: "Alarma", text: "Para que disfrutes sin preocuparte." },
  { icon: "bedDouble", title: "Cama sommier", text: "Para descansar de verdad." },
  { icon: "linens", title: "Blanquería completa", text: "Llegás y está todo listo." },
];

// ---------------------------------------------------------------------------
// 04. El parque y la piscina
// ---------------------------------------------------------------------------

export const park = {
  kicker: "El parque",
  title: "Un parque para *disfrutar*",
  lead: "Mucho verde, sol y espacio. El parque es parte de la estadía: para leer bajo los árboles, tirarse al sol o terminar el día en la pileta.",
  highlights: [
    { icon: "sun", title: "Parque de 1800 m²", text: "Muy soleado" },
    { icon: "waves", title: "Piscina de 8×5 m", text: "Con deck y reposeras" },
    { icon: "grill", title: "Parrilla propia", text: "Con mesa exterior en cada cabaña" },
  ] satisfies Feature[],
  photoMain: photos.ext.piscinaBuda,
  photoSecondary: photos.ext.parrillaJardin,
  photoDetail: photos.ext.buda,
  // Ej: { src: "/videos/parque.mp4", poster: photos.ext.piscina.src, format: "vertical", title: "La pileta" }
  // TODO: si la dueña tiene, sumar el video de la piscina
  videos: [
    {
      ...videos.reelMesa,
      title: "La mesa, afuera",
      description: "Cada cabaña tiene su parrilla con mesa exterior: para comer en el jardín, entre los árboles.",
    },
  ] as Video[],
};

// ---------------------------------------------------------------------------
// 05. Video institucional
// ---------------------------------------------------------------------------

export const videoSection = {
  kicker: "Video",
  title: "Conocé Tierrafiel en *un minuto*",
  video: videos.general as Video,
  ctaLead: "¿Te imaginás acá?",
  ctaText: "Consultá disponibilidad",
};

// ---------------------------------------------------------------------------
// 06. Galería
// ---------------------------------------------------------------------------

export const gallerySection = {
  kicker: "Galería",
  title: "Conocé *Tierrafiel*",
  filters: [
    { id: "todas", label: "Todas" },
    { id: "cabana-1-dormitorio", label: "Cabaña 1 dormitorio" },
    { id: "cabana-2-dormitorios", label: "Cabaña 2 dormitorios" },
    { id: "exteriores", label: "Exteriores" },
  ] as const,
  instagramLabel: "Más fotos en Instagram",
};

/** Fotos de la galería general, con su categoría para los filtros. */
export const galleryPhotos: (Photo & { category: "cabana-1-dormitorio" | "cabana-2-dormitorios" | "exteriores" })[] = [
  { ...photos.ext.piscinaBuda, category: "exteriores" },
  { ...photos.ext.piscina, position: undefined, zoom: undefined, category: "exteriores" },
  ...Object.values(photos.c1).map((p) => ({ ...p, category: "cabana-1-dormitorio" as const })),
  { ...photos.ext.frente, position: undefined, category: "exteriores" },
  ...Object.values(photos.c2).map((p) => ({ ...p, category: "cabana-2-dormitorios" as const })),
  { ...photos.ext.parrillaJardin, position: undefined, category: "exteriores" },
  { ...photos.ext.buda, category: "exteriores" },
];

// ---------------------------------------------------------------------------
// 07. Ubicación
// ---------------------------------------------------------------------------

export const location = {
  kicker: "Ubicación",
  title: "En la reserva forestal *Bosque Peralta Ramos*",
  address: {
    street: "Calchaquíes esquina Don Arturo",
    area: "Reserva Forestal Bosque Peralta Ramos",
    city: "Mar del Plata",
    region: "Buenos Aires",
    country: "AR",
  },
  text: "Un barrio de calles arboladas, pinos y eucaliptos, donde el ruido de la ciudad queda lejos. Ideal para descansar, caminar por el bosque y despertarse con los pájaros.",
  /** TODO: completar solo si la dueña pasa los datos. Ej: [{ label: "Playa", value: "X km" }] */
  distances: [] as { label: string; value: string }[],
  geo: { lat: -38.08098220825195, lng: -57.572288513183594 },
  mapEmbed: "https://www.google.com/maps?q=-38.08098220825195,-57.572288513183594&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/search/Caba%C3%B1as%20Tierrafiel/@-38.08098220825195,-57.572288513183594,17z",
};

// ---------------------------------------------------------------------------
// 08. Contacto
// ---------------------------------------------------------------------------

export const contactSection = {
  kicker: "Reservas",
  title: "Tu escapada al bosque *empieza acá*",
  text: "Escribinos con tus fechas y cantidad de personas, y te pasamos disponibilidad y tarifas.",
  cta: "Escribinos por WhatsApp",
  formTitle: "O armá tu consulta",
};

/** TODO: completar con la dueña. Si queda vacío, no se muestra. */
export const policies: { label: string; value: string }[] = [
  // { label: "Check-in", value: "…" },
  // { label: "Check-out", value: "…" },
  // { label: "Mascotas", value: "…" },
  // { label: "Estadía mínima", value: "…" },
  // { label: "Seña y formas de pago", value: "…" },
];

// ---------------------------------------------------------------------------
// Footer y botón flotante
// ---------------------------------------------------------------------------

export const footer = {
  phrase: "Cabañas en el bosque, a minutos del mar.",
};

export const floatingWhatsapp = {
  tooltip: "¿Consultás disponibilidad?",
  /** Segundos hasta que aparece el tooltip (una sola vez por visita). */
  tooltipDelay: 6,
};

/** Equipamiento para el JSON-LD (SEO). */
export const amenityNamesForSeo = [
  ...amenities.map((a) => a.title),
  "Piscina",
  "Parque",
];
