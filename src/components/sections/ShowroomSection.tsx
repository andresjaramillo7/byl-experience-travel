import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export function ShowroomSection() {
  const { showroom, contact } = siteConfig;

  if (!showroom) return null;

  const address = showroom.address ?? contact?.address;
  const hours = showroom.hours ?? contact?.openingHours;

  const formatAddress = (addr: typeof address) => {
    if (!addr) return null;
    if (typeof addr === "string") return addr;
    return `${addr.street}, ${addr.neighborhood}${addr.postalCode ? `, C.P. ${addr.postalCode}` : ""}`;
  };

  return (
    <SectionWrapper id="showroom">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-[320px] sm:min-h-[360px] lg:min-h-0 lg:h-full w-full overflow-hidden rounded-2xl border border-border/50 bg-muted/20" role="img" aria-label={siteConfig.images?.showroomAlt || "Showroom"}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span className="text-sm">{siteConfig.images?.showroomAlt || "Showroom"}</span>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:h-full lg:justify-center">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold text-foreground lg:text-3xl">
                {showroom.title}
              </h2>
              <p className="text-muted leading-relaxed">{showroom.description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={showroom.ctaHref ?? "#lead-form"} className="inline-flex">
                <Button variant="primary">{showroom.ctaLabel}</Button>
              </a>
              <a
                href={showroom.ctaMapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="secondary" className="gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {showroom.ctaMapsLabel}
                </Button>
              </a>
            </div>

            {address && (
              <div className="mt-4 rounded-xl border border-border/50 bg-muted/10 p-5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 shrink-0 text-accent"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="text-foreground">{formatAddress(address)}</span>
                  </div>

                  {hours && hours.length > 0 && (
                    <div className="flex items-start gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 shrink-0 text-accent"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <div className="flex flex-col text-sm text-muted">
                        {hours.map((h, i) => (
                          <span key={i}>{h}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
