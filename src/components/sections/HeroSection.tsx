import { siteConfig } from "@/config/site";

export function HeroSection() {
  const { hero } = siteConfig;

  if (!hero) return null;

  const titleLines = hero.title.split("\n");
  const firstLine = titleLines[0] || "";
  const secondLine = titleLines[1] || "";

  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
      <div className="relative z-10 w-full max-w-3xl px-4 sm:px-6 md:px-8" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-light tracking-tight text-white leading-[1.1]">
          {firstLine}
          {secondLine && (
            <>
              <br />
              <span className="font-semibold">{secondLine}</span>
            </>
          )}
        </h1>
        <a href="#lead-form" className="inline-block mt-8 sm:mt-12">
          <span className="
  inline-flex items-center justify-center
  px-8 sm:px-10 py-3 min-h-11
  bg-white
  text-black
  text-sm tracking-wide
  rounded-lg
  transition-all duration-400 ease-in-out
  hover:bg-white/80
">
            {hero.primaryCta}
          </span>
        </a>
      </div>
    </section>
  );
}
