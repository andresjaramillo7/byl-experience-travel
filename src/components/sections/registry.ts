import type { SectionConfig } from "@/types";
import type { ComponentType } from "react";
import { HeroSection } from "./HeroSection";
import { AuthoritySection } from "./AuthoritySection";
import { ProductsSection } from "./ProductsSection";
import { ProcessSection } from "./ProcessSection";
import { ShowroomSection } from "./ShowroomSection";
import { FaqSection } from "./FaqSection";
import { LeadFormSection } from "./LeadFormSection";
import { PlaceholderSection } from "./PlaceholderSection";

export const sectionsRegistry: Record<string, ComponentType<SectionConfig>> = {
  hero: HeroSection,
  authority: AuthoritySection,
  products: ProductsSection,
  process: ProcessSection,
  showroom: ShowroomSection,
  faq: FaqSection,
  "lead-form": LeadFormSection,
  placeholder: PlaceholderSection,
};
