import { siteConfig } from "@/config/site";
import { sectionsRegistry } from "@/components/sections/registry";

export default function Home() {
  return (
    <main>
      {siteConfig.sections.map((section) => {
        const SectionComponent = sectionsRegistry[section.type];
        if (!SectionComponent) return null;
        return <SectionComponent key={section.id} {...section} />;
      })}
    </main>
  );
}
