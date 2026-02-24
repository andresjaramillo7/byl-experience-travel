/**
 * Form field visibility and options. All copy/labels can be extended later.
 */
export type FormConfig = {
  fields: {
    name: boolean;
    email: boolean;
    phone: boolean;
    message: boolean;
  };
  labels?: {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
    submit?: string;
  };
  messages?: {
    success?: string;
    error?: string;
    loading?: string;
  };
};

export type ContactAddressConfig = {
  street: string;
  neighborhood: string;
  postalCode: string;
  city?: string;
} | string;

export type ContactGeoConfig = {
  lat: number;
  lng: number;
};

export type ContactConfig = {
  phone: string;
  email: string;
  address: ContactAddressConfig;
  openingHours: string[];
  geo?: ContactGeoConfig;
  website?: string;
};

export type SocialConfig = {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  whatsapp?: string;
};

/**
 * Hero section content.
 */
export type HeroConfig = {
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
};

/**
 * Pillar content for authority section.
 */
export type PillarConfig = {
  title: string;
  description: string;
};

/**
 * Authority section content.
 */
export type AuthorityConfig = {
  title: string;
  pillars: PillarConfig[];
};

/**
 * Products section content.
 */
export type ProductMark = "r" | "tm";

export type ProductVariant = {
  id: string;
  name: string;
  description: string;
  image?: string;
};

export type ProductLayout = "hero" | "wide" | "tall" | "standard";

export type ProductConfig = {
  title: string;
  description: string;
  image?: string;
  mark?: ProductMark;
  variants?: ProductVariant[];
  layout?: ProductLayout;
};

export type ProductsConfig = {
  title: string;
  description: string;
  products: ProductConfig[];
  showcase?: {
    autoRotate?: boolean;
    intervalMs?: number;
    pauseOnHover?: boolean;
  };
};

/**
 * Process section content.
 */
export type ProcessStepConfig = {
  title: string;
  description: string;
};

export type ProcessConfig = {
  title: string;
  description?: string;
  steps: ProcessStepConfig[];
};

/**
 * Showroom section content.
 */
export type ShowroomConfig = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaMapsLabel: string;
  ctaMapsHref: string;
  address?: {
    street: string;
    neighborhood: string;
    postalCode: string;
    city?: string;
  };
  hours?: string[];
};

/**
 * FAQ section content.
 */
export type FaqItemConfig = {
  question: string;
  answer: string;
};

export type FaqCtaConfig = {
  label: string;
  href: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type FaqConfig = {
  title: string;
  eyebrow?: string;
  description?: string;
  cta?: FaqCtaConfig;
  faqs: FaqItemConfig[];
};

/**
 * About section content.
 */
export type AboutConfig = {
  title: string;
  content: string[];
  contactTitle: string;
};

/**
 * Section entry for page composition. Type maps to registry; props passed to section component.
 */
export type SectionConfig = {
  id: string;
  type: string;
  props?: Record<string, unknown>;
  label: string;
  headerBg?: "black" | "white" | "hero";
};

/**
 * Payload persisted by storage. Honeypot is stripped before this.
 */
export type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  timestamp: string;
  source?: string;
};

/**
 * Storage backend selection and options. Credentials stay in env.
 */
export type StorageConfig =
  | { type: "google-sheets"; sheetId?: string; range?: string }
  | { type: string }; // allow future: "postgres" | "notion" etc.

/**
 * Legal/company info for footer, privacy policy, terms, etc.
 */
export type FooterLink = { label: string; href: string; external?: boolean };

export type FooterColumn = { title: string; links: FooterLink[] };

export type FooterAbout = { title: string; description: string; serviceArea?: string };

export type FooterContact = {
  phone?: string;
  email?: string;
  whatsappHref?: string;
  addressLines?: string[];
};

export type FooterMap = {
  title: string;
  embedUrl?: string;
  openUrl?: string;
  note?: string;
};

export type FooterSocial = { label: string; href: string };

export type FooterConfig = {
  about: FooterAbout;
  columns: FooterColumn[];
  contact?: FooterContact;
  social?: FooterSocial[];
  map?: FooterMap;
  legal: FooterLink[];
  copyright?: string;
};

export type LegalConfig = {
  companyName: string;
  contactEmail: string;
  contactPhone?: string;
  address?: string;
};

/**
 * Default SEO fields. Used for metadata, OpenGraph, JSON-LD.
 */
export type SEOConfig = {
  title: string;
  description: string;
  openGraphImage?: string;
  locale?: string;
  keywords?: string[];
  author?: string;
  twitterCreator?: string;
  geo?: {
    country: string;
    region?: string;
  };
  priceRange?: string;
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
};

/**
 * Single source of truth for brand, SEO, sections, form, storage, and legal.
 */
export type SiteConfig = {
  brand: {
    name: string;
    logo?: string;
  };
  baseUrl: string;
  seo: SEOConfig;
  hero?: HeroConfig;
  authority?: AuthorityConfig;
  products?: ProductsConfig;
  process?: ProcessConfig;
  showroom?: ShowroomConfig;
  faq?: FaqConfig;
  about?: AboutConfig;
  sections: SectionConfig[];
  form: FormConfig;
  storage: StorageConfig;
  legal: LegalConfig;
  contact?: ContactConfig;
  navigation?: {
    labels: Record<string, string>;
    whatsappLabel?: string;
    legal?: {
      privacy?: string;
      terms?: string;
    };
  };
  images?: {
    heroAlt?: string;
    showroomAlt?: string;
  };
  footer?: FooterConfig;
};
