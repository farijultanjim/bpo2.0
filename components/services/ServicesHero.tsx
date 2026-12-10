import { HeroIntro } from "@/components/ui/HeroIntro";
import { ServicesGallery } from "./ServicesGallery";

export function ServicesHero() {
  return (
    <section
      aria-labelledby="services-title"
      className="overflow-hidden bg-primary px-5 pt-28 pb-7 text-background sm:px-8 sm:pt-32 lg:px-16 lg:pt-40 lg:pb-12"
    >
      <HeroIntro>
        <div data-skip-text-reveal className="mx-auto max-w-site">
          <div className="grid gap-5 pb-7 sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.44fr)] md:items-end lg:pb-9">
            <h1
              id="services-title"
              className="font-bricolage text-[clamp(4.25rem,17vw,12.75rem)] leading-[0.86] font-semibold tracking-[-0.085em] md:text-[clamp(6rem,12vw,12.75rem)]"
            >
              <span data-hop-line className="block overflow-hidden py-[0.05em]">
                <span className="invisible block">
                  Services<span aria-hidden="true" className="text-accent">.</span>
                </span>
              </span>
            </h1>
            <p
              data-hero-subtitle
              className="max-w-[34ch] text-base leading-relaxed text-background/85 motion-safe:invisible md:mb-2 lg:text-lg"
            >
              Build a dedicated team for freight operations, back-office support, digital products, or creative work.
            </p>
          </div>

          <ServicesGallery />
        </div>
      </HeroIntro>
    </section>
  );
}
