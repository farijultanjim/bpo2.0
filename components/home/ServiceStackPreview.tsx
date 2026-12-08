"use client";

import Image from "next/image";
import { Compass, Headset, Megaphone, Plane, Receipt, Route } from "lucide-react";
import { services, web3CommunityManagement } from "@/app/lib/services";
import { CtaButton } from "@/components/ui/CtaButton";
import GlowingFadedTextReveal from "@/components/ui/GlowingFadedTextReveal";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


const serviceIcons = [Plane, Compass, Headset];

const getTitleRevealStart = () =>
  window.matchMedia("(min-width: 1024px)").matches ? "top 70%" : "top 68%";

const titleRevealColors = [
  { initial: "#a4b8aa", accent: "#c9f36a" },
  { initial: "#654c25", accent: "#663055" },
  { initial: "#4c5576", accent: "#743079" },
  { initial: "#aebed4", accent: "#c9f36a" },
  { initial: "#ffdfd1", accent: "#fff49b" },
];

const categories = [
  {
    title: "Freight & Logistics Outsourcing",
    summary: "Dedicated teams for freight execution, shipment visibility, and key account support.",
    services: [
      "Air & Ocean Freight Operations",
      "Import & Export Support",
      "Dispatch Operations",
      "Trucking Operations",
      "Control Tower & Key Account Management (KAM)",
    ],
  },
  {
    title: "Business Process Outsourcing",
    summary: "Offshore teams for customer-facing and back-office work inside your existing systems.",
    services: [
      "Customer Service & Call Center",
      "CRM Operations",
      "Finance & Accounting",
      "HR & Talent Acquisition",
    ],
  },
  {
    title: "Specialized Back-Office Services",
    summary: "Dedicated support for property preservation and procurement workflows.",
    services: ["Property Preservation Support", "Procurement Support"],
  },
  {
    title: "Digital Product & Engineering",
    summary: "Design and development for websites, mobile apps, and games, plus community operations for Web3 projects.",
    services: [
      "UI/UX Design",
      "Web Development",
      "Mobile App Development",
      "Game Development",
      web3CommunityManagement.title,
    ],
  },
  {
    title: "Brand, Creative & Marketing",
    summary: "Build your brand, produce creative assets, and support ongoing marketing campaigns.",
    services: ["Brand Strategy & Identity", "Creative Design", "Marketing Operations"],
  },
];

export function ServiceStackPreview() {
  const stackRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference) and (min-height: 680px)", () => {
      const faces = stack.querySelectorAll<HTMLElement>("[data-service-face]");
      const markers = stack.querySelectorAll<HTMLElement>("[data-service-marker]");

      faces.forEach((face, index) => {
        const nextMarker = markers[index + 1];
        if (!nextMarker) return;

        gsap.to(face, {
          scale: 0.76,
          rotationX: 14,
          rotationY: index % 2 === 0 ? -9 : 9,
          yPercent: 6,
          ease: "power1.in",
          scrollTrigger: {
            trigger: nextMarker,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={stackRef} aria-label="Spectra services" className="isolate bg-background">
      {categories.map((category, index) => {
        const service = services[index];
        const Icon = serviceIcons[index];

        return (
          <div key={service.number} className="contents">
            <div data-service-marker aria-hidden="true" />
            <article className="perspective-[1100px] motion-safe:[@media(min-height:680px)]:sticky motion-safe:[@media(min-height:680px)]:top-0">
              <div
                data-service-face
                className="flex min-h-svh origin-center flex-col overflow-hidden"
                style={{ backgroundColor: service.background, color: service.foreground }}
              >
                <div className="mx-auto flex min-h-[27svh] w-[calc(100%-2.5rem)] max-w-site items-center justify-between gap-4 py-8 sm:w-[calc(100%-4rem)] lg:w-[calc(100%-16rem)]">
                  <div className="min-w-0">
                    <GlowingFadedTextReveal
                      variant="service-card"
                      start={getTitleRevealStart}
                      end="top 20%"
                      colorInitial={titleRevealColors[index].initial}
                      colorAccent={titleRevealColors[index].accent}
                      colorFinal={service.foreground}
                    >
                      <h2 className="font-bricolage text-[clamp(1.875rem,5.5vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.05em]">
                        {category.title}
                      </h2>
                    </GlowingFadedTextReveal>
                  </div>
                  <span className="shrink-0 font-bricolage text-[clamp(1.875rem,5.5vw,3.5rem)] font-medium leading-none tabular-nums">
                    /{service.number}
                  </span>
                </div>
                <div className="mx-[1%] flex flex-1 flex-col overflow-hidden rounded-t-[clamp(1.75rem,4vw,5rem)] bg-white/15 max-xl:justify-evenly max-xl:gap-5 max-xl:py-6 md:max-xl:gap-9">
                <div className="max-md:contents mx-auto grid w-[86%] grid-cols-2 items-start gap-x-10 gap-y-5 text-left md:max-xl:gap-y-10 xl:w-[76%] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-x-[clamp(8rem,4vw,5rem)] xl:pt-[7svh]">
                  <p className="max-w-[34ch] text-sm leading-relaxed sm:text-base md:max-xl:text-lg max-md:order-1 max-md:mx-auto max-md:w-[86%] max-md:text-center xl:flex xl:max-w-[28ch] xl:items-start xl:justify-self-end xl:gap-2">
                    {category.summary}
                  </p>
                  <ul aria-label="Included services" className="grid w-full max-w-md gap-x-3 gap-y-2 text-left text-sm leading-snug md:max-xl:gap-y-3 md:max-xl:text-base max-md:order-2 max-md:mx-auto max-md:w-[86%] xl:col-start-3 xl:row-start-1 xl:justify-self-start xl:gap-y-1">
                    {category.services.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-[0.45em] size-1 shrink-0 rounded-full bg-current" />
                        {name}
                      </li>
                    ))}
                  </ul>
                  <CtaButton
                    href="/services"
                    className="w-fit max-md:order-4 max-md:self-center md:max-xl:order-last md:max-xl:col-span-2 md:max-xl:justify-self-center xl:col-start-2 xl:row-start-1"
                    onFocus={(event) => {
                      const link = event.currentTarget;
                      const card = link.closest("article");
                      const marker = card?.previousElementSibling;
                      if (card && marker && link.matches(":focus-visible") &&
                        getComputedStyle(card).position === "sticky" &&
                        marker.getBoundingClientRect().top < -1) {
                        marker.scrollIntoView({ block: "start", behavior: "instant" });
                      }
                    }}
                  >
                    Explore our service lineup
                  </CtaButton>
                </div>

                {index < 3 ? (
                  <div aria-hidden="true" className={`mx-auto grid w-[92%] gap-1.5 max-md:order-3 md:w-[86%] md:gap-2 xl:w-[76%] ${index === 0 ? "h-[clamp(4rem,19vw,9rem)] grid-cols-5 xl:mt-auto xl:h-[30svh] xl:pt-4" : index === 1 ? "h-[clamp(4rem,17vw,8.5rem)] xl:my-auto xl:h-[27svh] grid-cols-[1.7fr_1fr_1fr_1fr]" : "h-[clamp(4rem,17vw,8.5rem)] xl:my-auto xl:h-[27svh] grid-cols-[1fr_1fr_1fr_1.7fr]"}`}>
                    {Array.from({ length: index === 0 ? 5 : 4 }, (_, tile) => {
                      const TileIcon = [Compass, Route, Receipt][tile - 1] ?? Icon;
                      const image = index === 1
                        ? tile === 0 ? service.image : null
                        : index === 0
                          ? [service.image, services[1].image, services[3].image, services[4].image, services[5].image][tile]
                          : [services[1].image, services[3].image, services[6].image, service.image][tile];

                      return (
                        <div key={tile} className="relative grid min-w-0 place-items-center overflow-hidden rounded-md bg-white/15 md:rounded-[clamp(1rem,1.65vw,2rem)]">
                          {image ? (
                            <Image src={image} alt="" fill sizes="(min-width: 768px) 28vw, 40vw" className="object-cover" />
                          ) : (
                            <TileIcon className="size-5 sm:size-8" strokeWidth={1.5} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className={`mx-auto grid w-[92%] items-center gap-1.5 max-md:order-3 md:w-[86%] md:gap-2 xl:my-auto xl:w-[76%] xl:py-4 ${index === 3 ? "grid-cols-[0.7fr_1fr_1.55fr_1fr_0.7fr]" : "grid-cols-2 md:grid-cols-[1fr_1fr_0.9fr_1.25fr]"}`}>
                    {(index === 3
                      ? [null, services[4].image, service.image, services[0].image, null]
                      : [null, service.image, null, services[3].image]
                    ).map((image, tile) => {
                      const featured = index === 3 && tile === 2;
                      const TileIcon = tile === 0 ? (index === 3 ? Route : Megaphone) : Receipt;

                      return (
                        <div key={tile} className={`relative flex flex-col justify-between overflow-hidden rounded-md bg-white/10 md:rounded-[clamp(1rem,1.65vw,2rem)] ${featured ? "h-[clamp(4rem,19vw,9rem)] xl:h-[26svh]" : index === 3 ? "h-[clamp(3rem,15vw,7.5rem)] xl:h-[21svh]" : "h-[clamp(5rem,22vw,9rem)] xl:h-[26svh]"}`}>
                          {image ? (
                            <Image src={image} alt="" fill sizes="(min-width: 768px) 26vw, 40vw" className="object-cover" />
                          ) : index === 3 ? (
                            <div className="grid h-full place-items-center">
                              <TileIcon aria-hidden="true" className="size-4 sm:size-7" strokeWidth={1.5} />
                            </div>
                          ) : (
                            <div className="flex h-full flex-col justify-between p-2 sm:p-[clamp(0.75rem,1.5vw,2.5rem)]">
                              <TileIcon aria-hidden="true" className="size-5 sm:size-8" strokeWidth={1.5} />
                              <div>
                                <p className="font-bricolage text-sm font-semibold leading-none md:max-xl:text-[clamp(1rem,2.4vw,1.5rem)] xl:text-[clamp(1.5rem,3vw,3.75rem)]">{tile === 0 ? "Brand" : "Campaigns"}</p>
                                <p className="mt-1 text-[10px] leading-tight sm:text-sm">{tile === 0 ? "Strategy & identity" : "Marketing operations"}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                </div>
              </div>
            </article>
          </div>
        );
      })}
    </section>
  );
}
