import type { SiteConfig } from "@/types";

type OrganizationJsonLd = {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
};

type WebSiteJsonLd = {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
};

type PostalAddressJsonLd = {
  "@type": "PostalAddress";
  streetAddress: string;
  addressLocality: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry: string;
};

type OpeningHoursSpecificationJsonLd = {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string[];
  opens: string;
  closes: string;
};

type LocalBusinessJsonLd = {
  "@context": "https://schema.org";
  "@type": "LocalBusiness";
  "@id": string;
  name: string;
  url: string;
  description?: string;
  image?: string;
  logo?: string;
  telephone?: string;
  email?: string;
  address?: PostalAddressJsonLd;
  geo?: {
    "@type": "GeoCoordinates";
    latitude: number;
    longitude: number;
  };
  priceRange?: string;
  openingHoursSpecification?: OpeningHoursSpecificationJsonLd[];
  areaServed?: {
    "@type": "Country" | "AdministrativeArea";
    name: string;
  };
  sameAs?: string[];
};

type BreadcrumbItem = {
  name: string;
  url: string;
};

type BreadcrumbListJsonLd = {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item?: string;
  }>;
};

export function buildOrganizationJsonLd(config: SiteConfig): OrganizationJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.brand.name,
    url: config.baseUrl,
  };
}

export function buildWebsiteJsonLd(config: SiteConfig): WebSiteJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.brand.name,
    url: config.baseUrl,
    description: config.seo.description,
  };
}

const dayMap: Record<string, string> = {
  Lu: "Lunes",
  Ma: "Martes",
  Mi: "Miércoles",
  Ju: "Jueves",
  Vi: "Viernes",
  Sa: "Sábado",
  Do: "Domingo",
};

export function buildLocalBusinessJsonLd(
  config: SiteConfig
): LocalBusinessJsonLd | null {
  const { seo, brand, baseUrl, contact } = config;

  if (!seo.geo) {
    return null;
  }

  const sameAs: string[] = [];
  if (seo.social?.facebook) sameAs.push(seo.social.facebook);
  if (seo.social?.twitter) sameAs.push(seo.social.twitter);
  if (seo.social?.instagram) sameAs.push(seo.social.instagram);
  if (seo.social?.linkedin) sameAs.push(seo.social.linkedin);

  const schema: LocalBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#organization`,
    name: brand.name,
    url: baseUrl,
    description: seo.description,
    image: seo.openGraphImage ? new URL(seo.openGraphImage, baseUrl).toString() : undefined,
    telephone: contact?.phone,
    email: contact?.email,
    priceRange: seo.priceRange,
  };

  if (brand.logo) {
    schema.logo = new URL(brand.logo, baseUrl).toString();
  }

  if (contact?.address) {
    if (typeof contact.address === "string") {
      schema.address = {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressLocality: "Ciudad de México",
        addressCountry: "MX",
      };
    } else {
      schema.address = {
        "@type": "PostalAddress",
        streetAddress: `${contact.address.street}, ${contact.address.neighborhood}`,
        addressLocality: contact.address.city || "Ciudad de México",
        postalCode: contact.address.postalCode,
        addressCountry: "MX",
      };
    }
  }

  if (contact?.geo?.lat && contact?.geo?.lng) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    };
  }

  if (contact?.openingHours && contact.openingHours.length > 0) {
    schema.openingHoursSpecification = contact.openingHours.map((hours) => {
      const [days, timeRange] = hours.split(" ");
      const [opens, closes] = timeRange.split("-");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.split("-").map((d) => `https://schema.org/${dayMap[d] || d}`),
        opens,
        closes,
      };
    });
  }

  if (seo.geo.region) {
    schema.areaServed = {
      "@type": "AdministrativeArea",
      name: seo.geo.region,
    };
  } else {
    schema.areaServed = {
      "@type": "Country",
      name: seo.geo.country,
    };
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  baseUrl: string
): BreadcrumbListJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.url, baseUrl).toString(),
    })),
  };
}

export type FAQItem = {
  question: string;
  answer: string;
};

type FAQPageJsonLd = {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: Array<{
    "@type": "Question";
    name: string;
    acceptedAnswer: {
      "@type": "Answer";
      text: string;
    };
  }>;
};

export function buildFAQJsonLd(faqs: FAQItem[]): FAQPageJsonLd | null {
  if (!faqs || faqs.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
