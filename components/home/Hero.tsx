"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_INTRO,
  MOTION,
  createHeroIntroTimeline,
  prefersReducedMotion,
  registerHeroIntroEase,
  registerMotionEasings,
} from "@/app/lib/motion";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/Roll";
import rollStyles from "@/components/ui/Roll.module.css";
import type { CSSProperties } from "react";

const storyMoments = [
  {
    number: "01",
    kicker: "Inside your systems, on your schedule",
    title: "The team behind the next shift",
    copy: "When a vessel misses its berth, our team updates the shipment file, alerts your customer, and leaves your morning crew a clear record of what changed.",
    position: "items-center text-center",
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    registerMotionEasings();
    registerHeroIntroEase();

    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    if (!section || !video || !content) return;

    const isReduced = prefersReducedMotion();
    setReduced(isReduced);

    let videoReady = video.readyState >= 3 && !video.paused;
    let introComplete = false;
    let videoReveal: gsap.core.Tween | undefined;
    const onVideoPlaying = () => {
      videoReady = true;
      if (introComplete) videoReveal?.play();
    };

    const scope = gsap.context(() => {
      if (isReduced) {
        video.pause();
        return;
      }

      videoReveal = gsap.to(video, {
        paused: true,
        opacity: 1,
        duration: 1.5,
        ease: HERO_INTRO.ease,
      });

      createHeroIntroTimeline(
        {
          meta: "[data-hero-scroll-cue]",
        },
        () => {
          introComplete = true;
          if (videoReady) videoReveal?.play();
        },
      ).call(() => {
        if (videoReady) videoReveal?.play();
      }, undefined, HERO_INTRO.mediaAt);

      gsap.to(content, {
        yPercent: -18,
        opacity: 0,
        ease: MOTION.exit.gsap,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "26% top",
          scrub: true,
        },
      });

      const storyTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "32% top",
          end: "92% top",
          scrub: 0.8,
        },
      });

      gsap.utils
        .toArray<HTMLElement>("[data-story-moment]")
        .forEach((moment) => {
          storyTimeline
            .fromTo(
              moment,
              { y: 60, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.45, ease: MOTION.signature.gsap },
            )
            .to(
              moment,
              { y: -40, opacity: 0, duration: 0.35, ease: MOTION.exit.gsap },
              "+=0.35",
            );
        });
    }, section);

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const preferPoster = isReduced || connection?.saveData ||
      ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
    let visible = false;
    const updatePlayback = () => {
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) {
        video.src = window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches
          ? "/intro-mobile.mp4" : "/intro.mp4";
      }
      void video.play().catch(() => { /* The poster stays visible if autoplay is blocked. */ });
    };
    let observer: IntersectionObserver | undefined;
    if (!preferPoster) {
      video.addEventListener("playing", onVideoPlaying, { once: true });
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      });
      observer.observe(section);
      document.addEventListener("visibilitychange", updatePlayback);
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      video.removeEventListener("playing", onVideoPlaying);
      video.pause();
      scope.revert();
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className={`relative bg-primary ${reduced ? "h-svh" : "h-[235svh]"}`}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <Image src="/intro-poster.webp" alt="" fill unoptimized preload className="scale-105 object-cover" />
          <video
            ref={videoRef}
            preload="none"
            loop
            muted
            playsInline
            className="absolute inset-0 block h-full w-full object-cover scale-105 opacity-0 motion-reduce:hidden"
            aria-hidden="true"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/55 via-primary/30 to-primary/90" />

          <div className="absolute inset-0 flex flex-col px-5 py-5 text-background sm:px-8 sm:py-7 lg:px-12 lg:py-9">
            <div
              ref={contentRef}
              style={{
                "--roll-enter-delay": `${HERO_INTRO.delay}s`,
                "--roll-enter-duration": `${HERO_INTRO.heading.duration}s`,
                "--roll-enter-ease": `cubic-bezier(${HERO_INTRO.bezier})`,
              } as CSSProperties}
              className="mx-auto mt-auto grid w-full max-w-site items-end gap-7 pb-3 lg:grid-cols-3 lg:gap-16 lg:pb-5"
            >
              <h1 className="lg:col-span-2 font-bricolage text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold uppercase leading-none tracking-tighter">
                <span data-hero-line className="block overflow-hidden py-1">
                  <RollText text="Outsourcing" delay={HERO_INTRO.delay * 1000} />{" "}
                  <RollText text="with" delay={HERO_INTRO.delay * 1000 + 120} />
                </span>
                <span data-hero-line className="block overflow-hidden py-1 text-accent">
                  <RollText text="savings" delay={(HERO_INTRO.delay + HERO_INTRO.heading.stagger) * 1000} />
                </span>
              </h1>

              <div className="overflow-hidden rounded-2xl lg:col-span-1 lg:mb-7">
                <div
                  data-hero-detail
                  className={`${rollStyles.enterPanel} flex flex-col items-start gap-5 rounded-2xl bg-primary/40 p-5 backdrop-blur-sm lg:p-6`}
                >
                  <p className="max-w-md text-sm font-medium leading-relaxed text-background/90 sm:text-base">
                    Our 200+ specialists support freight forwarding, logistics,
                    and BPO operations around the clock across the US, UK, Canada,
                    Australia, and the UAE. Save up to 71% per role, with
                    engineering and creative teams on hand as you grow.
                  </p>
                  <CtaButton href="#services" className="pointer-events-auto">
                    Explore services
                  </CtaButton>
                </div>
              </div>
            </div>
          </div>

          {!reduced && (
            <div className="pointer-events-none absolute inset-0 z-10 px-5 sm:px-8 lg:px-12">
              {storyMoments.map((moment) => (
                <div
                  data-story-moment
                  key={moment.number}
                  className={`absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-col opacity-0 sm:inset-x-8 lg:inset-x-12 ${moment.position}`}
                >
                  <span className="mb-5 text-xs font-extrabold uppercase tracking-widest text-accent">
                    {moment.kicker}
                  </span>
                  <h2 className="max-w-4xl font-bricolage text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase leading-tight tracking-tighter text-background drop-shadow-2xl">
                    {moment.title}
                  </h2>
                  <p className="mt-6 max-w-lg text-sm font-semibold leading-relaxed text-background/80 drop-shadow-lg sm:text-base">
                    {moment.copy}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div
            data-hero-detail
            data-hero-scroll-cue
            className="invisible absolute right-8 top-1/2 hidden origin-right -translate-y-1/2 rotate-90 items-center gap-3 text-background xl:flex motion-reduce:visible"
          >
            <span className="h-px w-12 bg-background/50" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      {reduced && (
        <section className="bg-primary px-5 py-24 text-background sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            {storyMoments.map((moment) => (
              <div key={moment.number} className="flex flex-col items-center">
                <span className="mb-5 text-xs font-extrabold uppercase tracking-widest text-accent">
                  {moment.kicker}
                </span>
                <h2 className="font-bricolage text-3xl font-semibold uppercase leading-tight tracking-tight">
                  {moment.title}
                </h2>
                <p className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-background/70">
                  {moment.copy}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default Hero;
export { Hero as HeroSection };
