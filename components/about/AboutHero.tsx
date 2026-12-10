"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { HERO_INTRO, registerHeroIntroEase } from "@/app/lib/motion";

const HERO_PILLS = [
  { value: "24/7", label: "Operations support" },
  { value: "200+", label: "Domain experts in BD & SL" },
  { value: "ISO 27001", label: "Certified" },
  { value: "NYC · FL", label: "US offices" },
];

export function AboutHero() {
  const reduced = Boolean(useReducedMotion());
  const bannerRef = useRef<HTMLElement>(null);
  const leftImgRef = useRef<HTMLDivElement>(null);
  const rightImgRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });

  // Parallax: starts at 0px (dead-center) at top of page, floats smoothly as user scrolls
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useLayoutEffect(() => {
    registerHeroIntroEase();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([leftImgRef.current, rightImgRef.current], {
          scale: 1,
          autoAlpha: 1,
          rotate: (i: number) => (i === 0 ? -15 : 15),
        });
        gsap.set(
          [
            "[data-hop-line] > span",
            "[data-mask-up] > span",
            "[data-hero-meta]",
          ],
          {
            yPercent: 0,
            y: 0,
            autoAlpha: 1,
            visibility: "visible",
          },
        );
        return;
      }

      gsap.set([leftImgRef.current, rightImgRef.current], {
        scale: 0.9,
        rotate: 0,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({ delay: HERO_INTRO.delay });

      // 1. Center monumental lines hop up with signature "hop" ease
      tl.fromTo(
        "[data-hop-line] > span",
        { yPercent: HERO_INTRO.heading.offset, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: HERO_INTRO.heading.duration,
          stagger: HERO_INTRO.heading.stagger,
          ease: HERO_INTRO.ease,
        },
        0,
      );

      // 2. Left & right tilted frames rotate & scale in right after text hop begins
      tl.to(
        [leftImgRef.current, rightImgRef.current],
        {
          scale: 1,
          rotate: (i: number) => (i === 0 ? -15 : 15),
          autoAlpha: 1,
          duration: 1.5,
          ease: HERO_INTRO.ease,
        },
        HERO_INTRO.mediaAt,
      );

      // 3. Staggered MaskRevealUp subtitle lines
      tl.fromTo(
        "[data-mask-up] > span",
        { yPercent: HERO_INTRO.subtitle.offset, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: HERO_INTRO.subtitle.duration,
          stagger: HERO_INTRO.subtitle.stagger,
          ease: HERO_INTRO.ease,
        },
        HERO_INTRO.subtitle.at,
      );

      // 4. Certification pills settle cleanly
      tl.fromTo(
        "[data-hero-meta]",
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: HERO_INTRO.ease,
        },
        0.68,
      );
    }, bannerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={bannerRef}
      className="relative flex w-full max-h-[860px] flex-col items-center justify-center overflow-hidden bg-primary px-5 pt-32 pb-16 text-background sm:px-8 sm:pt-36 sm:pb-20 lg:px-12 lg:pt-40 lg:pb-24"
    >
      {/* Main Tilted-Image + Monumental Headline Stage */}
      <div className="relative flex w-full max-w-site items-center justify-center py-10 sm:py-12 lg:py-16">
        {/* Left Tilted Parallax Image (starts opacity-0 to prevent SSR reload flash) */}
        <div className="pointer-events-none absolute -left-9 top-1/2 z-[1] h-[112px] w-[84px] -translate-y-1/2 sm:-left-6 sm:h-[225px] sm:w-[175px] lg:-left-4 lg:h-[340px] lg:w-[285px]">
          <motion.div
            style={{ y: reduced ? 0 : parallaxY }}
            className="h-full w-full"
          >
            <div
              ref={leftImgRef}
              className="opacity-0 relative h-full w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 shadow-2xl"
            >
              <Image
                src="/images/about/hero-corridor.jpg"
                alt="Global freight forwarding command center"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100px, 300px"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </motion.div>
        </div>

        {/* Right Tilted Parallax Image (starts opacity-0 to prevent SSR reload flash) */}
        <div className="pointer-events-none absolute -right-9 top-1/2 z-[1] h-[112px] w-[84px] -translate-y-1/2 sm:-right-6 sm:h-[225px] sm:w-[175px] lg:-right-4 lg:h-[340px] lg:w-[285px]">
          <motion.div
            style={{ y: reduced ? 0 : parallaxY }}
            className="h-full w-full"
          >
            <div
              ref={rightImgRef}
              className="opacity-0 relative h-full w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 shadow-2xl"
            >
              <Image
                src="/images/about/pod-team.jpg"
                alt="Dedicated offshore logistics operations team"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100px, 300px"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </motion.div>
        </div>

        {/* Center Monumental Title (stays cleanly centered & 2-line on mobile) */}
        <div className="relative z-[2] mx-auto px-10 text-center sm:px-4 md:max-w-2xl lg:max-w-3xl">
          <h1 className="font-bricolage text-[clamp(1.9rem,8vw,2.75rem)] sm:text-6xl md:text-7xl lg:text-[104px] xl:text-[116px] font-black uppercase leading-[0.9] tracking-tight text-background">
            <span data-hop-line className="block overflow-hidden py-0.5">
              <span className="invisible block whitespace-nowrap">
                THE TEAM
              </span>
            </span>
            <span data-hop-line className="block overflow-hidden py-0.5">
              <span className="invisible block whitespace-nowrap text-accent">
                BEHIND YOU.
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* MaskRevealUp Subtitle + Certification Pills */}
      <div className="relative z-[2] mx-auto mt-2 flex w-full max-w-site flex-col items-center text-center">
        <div className="max-w-2xl space-y-0.5 text-xs sm:text-sm md:text-base font-medium tracking-wide text-background/75">
          <div data-mask-up className="overflow-hidden">
            <span className="invisible block">
              Grow your team without adding extra costs.
            </span>
          </div>
          <div data-mask-up className="overflow-hidden">
            <span className="invisible block">
              BPO operations expertise, combined with real freight forwarding
            </span>
          </div>
          <div data-mask-up className="overflow-hidden">
            <span className="invisible block">
              and logistics domain expertise across 24/7 global shifts.
            </span>
          </div>
        </div>

        {/* Organic Auto-Width Wrap on Mobile, Clean Single Row on Desktop */}
        <ul
          data-hero-meta
          className="invisible mt-6 flex w-full max-w-md flex-wrap items-center justify-center gap-2 sm:mt-8 sm:max-w-xl sm:gap-2.5 lg:mt-10 lg:w-auto lg:max-w-none lg:flex-nowrap lg:gap-3"
        >
          {HERO_PILLS.map((stat, index) => {
            const highlighted = index % 2 === 0;
            return (
              <li
                key={stat.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 p-0.5 pr-3 backdrop-blur-sm sm:gap-2 sm:p-1 sm:pr-3.5"
              >
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 font-bricolage text-[10px] sm:px-2.5 sm:py-1 sm:text-sm font-bold leading-none ${
                    highlighted
                      ? "bg-accent text-primary"
                      : "bg-white/15 text-background"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-wider text-background/80">
                  {stat.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
