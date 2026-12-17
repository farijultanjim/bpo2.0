import { RollText } from "@/components/ui/Roll";
import Image from "next/image";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroIntro } from "@/components/ui/HeroIntro";

export function ReferralHero() {
  return (
    <section
      aria-labelledby="referral-title"
      className="relative isolate flex flex-col justify-end overflow-hidden bg-primary px-5 pb-8 [--photo-height:clamp(9rem,min(44svh,100svh_-_23rem),24rem)] pt-(--photo-height) text-background sm:min-h-svh sm:px-8 sm:pb-10 sm:pt-36 lg:px-16 lg:pb-14"
    >
      <div className="absolute inset-x-0 top-12 -z-20 h-(--photo-height) mask-[linear-gradient(to_bottom,transparent,black_12%,black_75%,transparent)] sm:inset-y-0 sm:h-auto sm:mask-none lg:left-[24%] lg:mask-[linear-gradient(to_right,transparent,black_24%)]">
        <Image
          src="/images/referral-partners-office.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 639px) max(100vw, min(79svh, 43rem)), max(100vw, 178svh)"
          className="object-cover object-[78%_center] sm:object-[68%_center]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,24,21,0.65)_0%,rgba(7,24,21,0.06)_22%,rgba(7,24,21,0.24)_40%,rgba(7,24,21,0.84)_73%,#091e19_100%)]"
      />

      <HeroIntro>
        <div data-skip-text-reveal className="mx-auto w-full max-w-site">
          <h1 id="referral-title" className="font-bricolage text-[clamp(2.25rem,11vw,2.75rem)] font-semibold leading-[0.95] tracking-[-0.06em] sm:text-[clamp(2.75rem,10vw,10rem)]">
            <span className="block overflow-hidden py-0.5">
              <span className="block"><RollText text="Partner referral" /></span>
            </span>
            <span className="block overflow-hidden py-0.5 pl-[0.62em]">
              <span className="flex items-center gap-[0.24em] text-accent">
                <RollText text="program" />
                <svg aria-hidden="true" viewBox="0 0 116 48" fill="none" className="h-[0.42em] w-auto shrink-0">
                  <circle cx="5" cy="39" r="3.5" fill="currentColor" />
                  <path d="M12 38C30 37 34 12 53 13C70 14 65 39 51 32C35 22 65 2 86 10C96 14 102 15 110 9M100 8L111 8L108 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-8 border-t border-background/35 pt-6 sm:mt-9 sm:gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p data-hero-subtitle className="max-w-lg text-base leading-relaxed text-background/90 motion-safe:invisible sm:text-lg">
              Know a freight forwarder adding a night shift or a business expanding its support desk? One introduction to NexG can earn you recurring rewards on qualifying positions.
            </p>
            <div data-hero-meta className="invisible flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6">
              <CtaButton
                href="#partner-application"
                className="max-sm:min-h-11 max-sm:gap-2.5 max-sm:py-1.5 max-sm:pr-1.5 max-sm:pl-4 max-sm:[&>span.rounded-full]:size-8"
              >
                Become a partner
              </CtaButton>
              <a href="#referral-process" className="inline-flex items-center py-2 text-sm font-bold underline decoration-background/50 underline-offset-4 hover:text-accent max-sm:min-h-11 max-sm:text-[0.9375rem]">
                See how it works
              </a>
            </div>
          </div>
        </div>
      </HeroIntro>
    </section>
  );
}
