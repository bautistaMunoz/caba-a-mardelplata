import { amenityNamesForSeo, brand, contact, location, seo, siteUrl } from "@/data/site";

/** Datos estructurados LodgingBusiness para Google. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: brand.name,
    description: seo.description,
    url: siteUrl,
    image: `${siteUrl}${seo.ogImage}`,
    logo: `${siteUrl}/brand/logo.svg`,
    telephone: `+${contact.whatsappNumber}`,
    email: contact.email,
    foundingDate: String(brand.since),
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address.street,
      addressLocality: location.address.city,
      addressRegion: location.address.region,
      addressCountry: location.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: location.geo.lat, longitude: location.geo.lng },
    hasMap: location.directionsUrl,
    sameAs: [contact.instagram.url, ...contact.otherSocials.map((s) => s.url)],
    amenityFeature: amenityNamesForSeo.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
