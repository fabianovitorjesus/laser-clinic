import { facialServices, manualServices, type Service } from "@/lib/content";
import { site } from "@/lib/site";

const businessId = `${site.url}/#clinica`;

function offer({ name, description }: Service) {
  return { "@type": "Offer", itemOffered: { "@type": "Service", name, description, provider: { "@id": businessId } } };
}

const laser: Service = {
  name: "Depilação a laser",
  description: "Depilação a laser com avaliação gratuita de pele, pelo e região do corpo.",
};

// Só entra dado que aparece na página. Nota, preço e coordenadas ficam fora até a clínica confirmar.
// Sem FAQPage: o Google não mostra mais esse resultado desde maio de 2026.
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      name: site.name,
      url: `${site.url}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": businessId },
    },
    {
      "@type": "BeautySalon",
      "@id": businessId,
      name: site.name,
      description: site.description,
      url: `${site.url}/`,
      image: `${site.url}/opengraph-image.png`,
      logo: `${site.url}/icon.svg`,
      telephone: site.phone.e164,
      sameAs: [site.instagram.url],
      hasMap: site.address.mapsUrl,
      areaServed: { "@type": "City", name: site.address.city },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.address.street}, ${site.address.district}`,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.zip,
        addressCountry: "BR",
      },
      openingHoursSpecification: site.hours.map(({ days, opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days,
        opens,
        closes,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Procedimentos",
        itemListElement: [laser, ...facialServices, ...manualServices].map(offer),
      },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
