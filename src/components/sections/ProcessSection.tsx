import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function ProcessSection() {
  const { process } = siteConfig;

  if (!process) return null;

  return (
    <SectionWrapper id="proceso" className="bg-black py-0">
      <Container className="py-16">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white lg:text-4xl">
              {process.title}
            </h2>
            {process.description ? (
              <p className="text-white/70 max-w-xl">{process.description}</p>
            ) : null}
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step, index) => (
              <div
                key={index}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="absolute inset-y-0 left-0 w-px bg-white/10 sm:hidden" />
                <div
                  className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black text-sm font-medium text-white/80 shadow-[0_0_0_0_rgba(255,255,255,0)] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="mt-6 flex h-full flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10">
                  <h3 className="font-medium text-white/90">{step.title}</h3>
                  <p className="leading-relaxed text-white/50">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
