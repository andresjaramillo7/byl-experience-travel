import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function AuthoritySection() {
  const { authority } = siteConfig;

  if (!authority) return null;

  return (
    <SectionWrapper id="autoridad" className=" bg-black !py-6">
      <div className="bg-black py-16 md:py-20">
        <Container>
          <div className="flex flex-col items-center gap-12">
            <h2 className="text-2xl font-semibold tracking-tight text-white lg:text-3xl text-center">
              {authority.title}
            </h2>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
              {authority.pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="relative flex flex-col p-6 md:p-8 text-left "
                >
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-white/15" />
                  <div className="absolute left-0 top-6 h-px w-8 bg-white/15" />
                  <h3 className="mb-3 mt-2 text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </SectionWrapper>
  );
}
