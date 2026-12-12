"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";
import { MOTION, prefersReducedMotion, registerMotionEasings } from "@/app/lib/motion";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  project: string;
  initials: string;
  image?: string;
  fan: {
    /** Multiplier relative to card width/height so fanned deck scales with screen size */
    xFactor: number;
    yFactor: number;
    rotate: number;
    zIndex: number;
  };
};

const testimonials: Testimonial[] = [
  {
    id: "payglobal",
    quote:
      "NexG transitioned our entire night-shift tracking team in less than three weeks. Accuracy is up 18% and FTE cost dropped by over 60%.",
    name: "Elena Rostova",
    project: "VP of Operations, PayGlobal",
    initials: "ER",
    image: "/images/people/elena-reed.webp",
    fan: { xFactor: -0.62, yFactor: -0.06, rotate: -7.5, zIndex: 2 },
  },
  {
    id: "strata",
    quote:
      "Our local dispatchers were burning out handling overnight carrier calls. NexG stepped in seamlessly and integrated directly with our McLeod TMS.",
    name: "Marcus Vance",
    project: "Director of Logistics, Strata",
    initials: "MV",
    image: "/images/people/daniel-cho.webp",
    fan: { xFactor: 0, yFactor: -0.15, rotate: -1.5, zIndex: 1 },
  },
  {
    id: "carepulse",
    quote:
      "The data security protocols and ISO-compliant offshore setup gave our compliance board total confidence. Their documentation standards are immaculate.",
    name: "Dr. Aris Thorne",
    project: "COO, CarePulse Logistics",
    initials: "AT",
    image: "/images/people/maya-thompson.webp",
    fan: { xFactor: 0.62, yFactor: -0.08, rotate: 6.5, zIndex: 2 },
  },
  {
    id: "livespot",
    quote:
      "We scaled from 4 to 28 dedicated ocean import specialists during peak shipping season without any hiring lag or internal overhead.",
    name: "Sarah Jenkins",
    project: "Head of Freight, LiveSpot",
    initials: "SJ",
    image: "/images/people/grace-lim.webp",
    fan: { xFactor: -0.3, yFactor: 0.22, rotate: 3.5, zIndex: 4 },
  },
  {
    id: "omnicorp",
    quote:
      "Aligned to our local time zone with zero communication friction. They operate directly in our tools and feel like our own core team sitting next to us.",
    name: "David Chen",
    project: "Managing Director, OmniCorp",
    initials: "DC",
    image: "/images/people/tom-brennan.webp",
    fan: { xFactor: 0.3, yFactor: 0.25, rotate: -4, zIndex: 5 },
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    registerMotionEasings();

    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-testimonial-intro]", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: MOTION.signature.gsap,
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
        },
      });

      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Pinned fanned-deck -> 3+2 grid unstacking scaled to exact viewport
      mm.add("(min-width: 1024px) and (min-height: 650px)", () => {
        const panel = panelRef.current!;
        const stage = stageRef.current!;
        const travel = 550;
        const edge = 64;
        gsap.set(section, { height: `calc(100svh + ${travel}px)` });
        gsap.set(panel, { position: "sticky", top: 0 });
        gsap.set(stage, { "--deck-spread": 0 });
        // Round the change in vertical velocity as the native sticky panel catches and releases.
        const soften = (distance: number) =>
          Math.max(0, edge - Math.abs(distance)) ** 2 / (4 * edge);
        const update = (trigger: ScrollTrigger) => {
          const distance = trigger.progress * (travel + 2 * edge) - edge;
          panel.style.translate = `0 ${soften(distance) - soften(distance - travel)}px`;
          stage.style.setProperty("--deck-spread", String(Math.min(1, (distance + edge) / (travel + edge))));
        };
        ScrollTrigger.create({
          trigger: section,
          start: `top ${edge}px`,
          end: `+=${travel + 2 * edge}`,
          onRefresh: update,
          onUpdate: update,
        });
        return () => panel.style.removeProperty("translate");
      });

      // Mobile / Tablet (< 1024px): Smooth staggered card entrance
      mm.add("(max-width: 1023px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-deck-card-mobile]");
        if (!cards.length) return;

        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION.signature.gsap,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="relative overflow-clip bg-primary text-background"
    >
      <div ref={panelRef}>
      {/* Large Flat Logistics Blueprint SVG: Global Network & Flight Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 540"
        fill="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-background opacity-[0.08]"
      >
        <circle cx="1160" cy="180" r="210" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="1160" cy="180" rx="210" ry="75" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="1160" cy="180" rx="85" ry="210" stroke="currentColor" strokeWidth="1.4" />
        <path d="M-40 460 Q 340 240, 740 360 T 1480 200" stroke="currentColor" strokeWidth="1.8" strokeDasharray="10 8" />
        <path d="M120 520 Q 520 320, 960 410 T 1480 310" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Desktop View: Exact 100svh Pinned Stage — fits 14" laptops to 30" monitors cleanly */}
      <div className="hidden lg:flex h-svh min-h-[650px] flex-col justify-between px-8 xl:px-12 pb-5 pt-16 xl:pt-20">
        <div data-skip-text-reveal className="relative mx-auto flex w-full max-w-site shrink-0 items-end justify-between gap-8 pb-2">
          <div>
            <div data-testimonial-intro className="mb-2 flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <p className="text-xs font-bold uppercase tracking-widest">
                Client stories
              </p>
            </div>
            <h2
              data-testimonial-intro
              className="font-bricolage text-4xl xl:text-5xl 2xl:text-6xl font-semibold uppercase leading-[0.88] tracking-tighter"
            >
              Confidence,
              <br />
              in their words
            </h2>
          </div>

          <div
            data-testimonial-intro
            className="flex items-center gap-3 pb-1"
          >
            <span className="h-px w-16 bg-background/40" />
            <p className="text-xs font-extrabold uppercase tracking-widest">
              Scroll to spread
            </p>
          </div>
        </div>

        {/* Central Responsive Card Stage */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-2 flex min-h-0 w-full max-w-site flex-1 items-center justify-center select-none"
        >
          {testimonials.map((testimonial, index) => {
            // Positions are relative to the live card dimensions, including after font load or resize.
            const gridX = index < 3 ? (index - 1) * 106 : (index - 3.5) * 106;
            const gridY = index < 3 ? -53 : 53;
            const fanX = testimonial.fan.xFactor * 100;
            const fanY = testimonial.fan.yFactor * 100;
            const isHovered = activeCardId === testimonial.id;

            return (
              <div
                key={testimonial.id}
                data-deck-card-desktop
                onMouseEnter={() => setActiveCardId(testimonial.id)}
                onMouseLeave={() => setActiveCardId(null)}
                style={{
                  transform: `translate(calc(${fanX}% + ${gridX - fanX}% * var(--deck-spread, 1)), calc(${fanY}% + ${gridY - fanY}% * var(--deck-spread, 1))) rotate(calc(${testimonial.fan.rotate}deg * (1 - var(--deck-spread, 1))))`,
                  zIndex: isHovered ? 50 : testimonial.fan.zIndex,
                }}
                className="absolute h-[min(44%,295px)] w-[min(30%,370px)] cursor-pointer"
              >
                <article
                  className={`flex h-full w-full flex-col justify-between rounded-3xl bg-background p-4 xl:p-5 text-primary shadow-2xl ring-1 ring-white/10 transition-[translate] duration-700 ease-[cubic-bezier(0.22,0.68,0,1)] motion-reduce:transition-none ${
                    isHovered ? "motion-safe:-translate-y-1" : ""
                  }`}
                >
                  <div className="flex items-center justify-between shrink-0">
                    <Quote className="text-primary/25" size={20} strokeWidth={1.6} />
                    <div
                      className="flex gap-1 text-primary"
                      aria-label="Five-star review"
                    >
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star
                          key={star}
                          size={11}
                          fill="currentColor"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="font-bricolage text-[12.5px] xl:text-[13.5px] 2xl:text-[15px] font-medium leading-snug tracking-tight text-primary line-clamp-4 xl:line-clamp-5">
                    “{testimonial.quote}”
                  </blockquote>

                  <div className="flex items-center gap-2.5 border-t border-primary/15 pt-2.5 shrink-0">
                    <span className="relative grid size-9 xl:size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-accent text-[11px] font-extrabold text-primary ring-1 ring-primary/10">
                      {testimonial.image ? (
                        <Image
                          src={testimonial.image}
                          alt=""
                          fill
                          sizes="40px"
                          loading="eager"
                          className="object-cover"
                        />
                      ) : (
                        testimonial.initials
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-primary">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] font-semibold uppercase tracking-wider text-primary/60">
                        {testimonial.project}
                      </p>
                    </div>
                    <p className="ml-auto shrink-0 text-[11px] font-bold tracking-wider text-primary/50">
                      0{index + 1}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet (< 1024px): Clean Horizontal Snap Carousel */}
      <div className="lg:hidden px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto w-full max-w-site">
          <div data-skip-text-reveal className="mb-10">
            <div data-testimonial-intro className="mb-4 flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <p className="text-xs font-bold uppercase tracking-widest">
                Client stories
              </p>
            </div>
            <h2 data-testimonial-intro className="section-heading">
              Confidence,
              <br />
              in their words.
            </h2>
          </div>

          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
            {testimonials.map((testimonial, index) => (
              <article
                key={testimonial.id}
                data-deck-card-mobile
                className="flex w-[84vw] max-w-sm shrink-0 snap-center flex-col justify-between rounded-3xl bg-background p-6 text-primary shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <Quote className="text-primary/25" size={28} strokeWidth={1.5} />
                  <div
                    className="flex gap-1 text-primary"
                    aria-label="Five-star review"
                  >
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star
                        key={star}
                        size={12}
                        fill="currentColor"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="my-5 font-bricolage text-lg font-medium leading-snug tracking-tight">
                  “{testimonial.quote}”
                </blockquote>

                <div className="flex items-center gap-3 border-t border-primary/15 pt-4">
                  <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-accent text-xs font-extrabold text-primary ring-1 ring-primary/10">
                    {testimonial.image ? (
                      <Image
                        src={testimonial.image}
                        alt=""
                        fill
                        sizes="44px"
                        loading="eager"
                        className="object-cover"
                      />
                    ) : (
                      testimonial.initials
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{testimonial.name}</p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold uppercase tracking-wider text-primary/60">
                      {testimonial.project}
                    </p>
                  </div>
                  <p className="ml-auto shrink-0 text-xs font-bold tracking-wider text-primary/55">
                    0{index + 1}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 text-center text-xs font-mono uppercase tracking-wider text-background/60">
            ← Swipe to explore client stories →
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Testimonials;
export { Testimonials as TestimonialsSection };
