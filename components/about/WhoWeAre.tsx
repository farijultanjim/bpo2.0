"use client";

import GlowingFadedTextReveal from "@/components/ui/GlowingFadedTextReveal";

const STATEMENT =
  "At NexG, our roots are in freight forwarding and business process outsourcing. We know what it takes to run a shipment desk, from the first booking to the final invoice. That experience shapes how our engineers build customer portals and how our creative teams bring brands to market.";

const HUB_BADGES = [
  "New York • Americas HQ",
  "Dubai • EMEA Hub",
  "Dhaka • 24/7 Ops Center",
  // "ISO 27001 Certified",
];

export function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      className="relative w-full overflow-hidden bg-background py-24 sm:py-32 lg:py-40 text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-site px-5 sm:px-8 lg:px-12">
        {/* Clean Eyebrow Label */}
        <p className="mb-10 text-center text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted sm:mb-14">
          Who We Are • Our Global Foundation
        </p>

        {/* GSAP SplitText character-by-character glowing reveal */}
        <div className="mx-auto max-w-4xl text-center">
          <GlowingFadedTextReveal>
            <p className="font-bricolage text-2xl sm:text-4xl lg:text-[42px] font-medium leading-[1.18] tracking-tight">
              {STATEMENT}
            </p>
          </GlowingFadedTextReveal>

          {/* Quiet Hub & Certification Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:mt-12">
            {HUB_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-line bg-surface px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
