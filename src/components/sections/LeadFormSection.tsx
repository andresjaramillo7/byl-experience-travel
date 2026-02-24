import type { SectionConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { LeadForm } from "@/components/forms/LeadForm";

function getTitle(props: Record<string, unknown> | undefined): string | undefined {
  if (!props || typeof props.title !== "string") return undefined;
  return props.title;
}

export function LeadFormSection(config: SectionConfig) {
  const title = getTitle(config.props);
  return (
    <SectionWrapper id={config.id} className="bg-gradient-to-b from-white to-neutral-50 !py-8">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Persianas y cortinas Hunter Douglas en CDMX
            </h2>
            <p className="text-lg text-muted-foreground">
              Asesoría a la medida para residencias y corporativos. Cotización rápida y sin compromiso.
            </p>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Medición y propuesta personalizada
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Instalación profesional
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Opciones de motorización y control
              </li>
            </ul>
            <p className="text-sm text-muted-foreground pt-2">
              Atención personal • Respuesta en el mismo día hábil
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
            {title && (
              <h3 className="mb-6 text-lg font-medium text-foreground">
                Solicita tu cotización
              </h3>
            )}
            <LeadForm />
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
