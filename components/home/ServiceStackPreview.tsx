"use client";

import Image from "next/image";
import { Compass, Headset, Megaphone, Plane, Receipt, Route, Truck, Users } from "lucide-react";
import { services } from "@/app/lib/services";
import { CtaButton } from "@/components/ui/CtaButton";
import GlowingFadedTextReveal from "@/components/ui/GlowingFadedTextReveal";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


const serviceIcons = [Plane, Compass, Headset, Route, Truck];

const getTitleRevealStart = () =>
  window.matchMedia("(min-width: 1024px)").matches ? "top 70%" : "top 48%";

const titleRevealColors = [
  { initial: "#a4b8aa", accent: "#c9f36a" },
  { initial: "#654c25", accent: "#663055" },
  { initial: "#4c5576", accent: "#743079" },
  { initial: "#aebed4", accent: "#c9f36a" },
  { initial: "#ffdfd1", accent: "#fff49b" },
  { initial: "#53613d", accent: "#53418c" },
  { initial: "#624765", accent: "#86245c" },
  { initial: "#b8acc6", accent: "#c9f36a" },
];

const closingGalleries = [
  {
    columns: "md:grid-cols-[1fr_1.5fr_1fr_1.2fr]",
    tiles: [
      { icon: Receipt, label: "AP / AR", caption: "Invoice processing" },
      { image: services[5].image, label: "Finance operations" },
      { icon: Compass, label: "Audit", caption: "Freight bill review" },
      { image: services[0].image, label: "Freight operations" },
    ],
  },
  {
    columns: "md:grid-cols-[1.5fr_1fr_1fr_1fr]",
    tiles: [
      { image: services[6].image, label: "Talent operations" },
      { icon: Users, label: "Source", caption: "Talent sourcing" },
      { icon: Headset, label: "Screen", caption: "Domain interviews" },
      { icon: Receipt, label: "Payroll", caption: "Onboarding and reviews" },
    ],
  },
  {
    columns: "md:grid-cols-[0.85fr_1.55fr_1fr_0.85fr]",
    tiles: [
      { icon: Megaphone, label: "Create", caption: "Content and social" },
      { image: services[7].image, label: "Creative operations" },
      { image: services[1].image, label: "Global operations" },
      { icon: Compass, label: "Measure", caption: "Campaign reporting" },
    ],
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
    <section ref={stackRef} aria-label="Spectra services" className="isolate bg-[#121b17]">
      {services.map((service, index) => {
        const Icon = serviceIcons[index];
        const gallery = closingGalleries[index - 5];

        return (
          <div key={service.number} className="contents">
            <div data-service-marker aria-hidden="true" />
            <article className="perspective-[1100px] motion-safe:[@media(min-height:680px)]:sticky motion-safe:[@media(min-height:680px)]:top-0">
              <div
                data-service-face
                className="flex min-h-svh origin-center flex-col overflow-hidden"
                style={{ backgroundColor: service.background, color: service.foreground }}
              >
                <div className="mx-auto flex w-[90%] min-h-[27svh] items-center justify-between gap-4 pb-4 pt-16 md:pt-24 sm:w-[82%] lg:w-[74%]">
                  <div className="min-w-0">
                    <GlowingFadedTextReveal
                      variant="service-card"
                      start={getTitleRevealStart}
                      end="top 20%"
                      colorInitial={titleRevealColors[index].initial}
                      colorAccent={titleRevealColors[index].accent}
                      colorFinal={service.foreground}
                    >
                      <h2 className="max-w-[19ch] font-bricolage text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.94] tracking-[-0.06em] lg:text-[4rem]">
                        {service.title}
                      </h2>
                    </GlowingFadedTextReveal>
                  </div>
                  <span className="shrink-0 font-bricolage text-[clamp(2rem,6vw,4rem)] font-medium leading-none tabular-nums lg:text-[4rem]">
                    /{service.number}
                  </span>
                </div>
                <div className="mx-[1%] flex flex-1 flex-col overflow-hidden rounded-t-[clamp(1.75rem,4vw,5rem)] bg-white/15">
                <div className="mx-auto grid w-[92%] items-start justify-items-center gap-3 pb-0 pt-[clamp(1.75rem,7svh,3.5rem)] text-center md:justify-items-stretch md:text-left md:w-[76%] md:grid-cols-[1fr_auto_1fr] md:gap-8 md:pb-0 md:pt-[7svh]">
                  <p className="max-w-[32ch] text-sm sm:text-base md:flex md:max-w-[24ch] md:items-start md:gap-2">
                    <span aria-hidden="true" className="mt-[0.55em] hidden size-1.5 shrink-0 rounded-full bg-current md:block" />
                    {service.tagline}
                  </p>
                  <CtaButton
                    href="/services"
                    className="order-last mt-2 w-fit md:order-0 md:mt-0"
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
                  <p className="max-w-[38ch] text-sm leading-relaxed md:justify-self-end sm:text-base">{service.description}</p>
                </div>

                {index < 3 ? (
                  <div aria-hidden="true" className={`mx-auto grid w-[92%] gap-1.5 md:w-[76%] md:gap-2 ${index === 0 ? "my-auto h-[clamp(3.5rem,19vw,5.5rem)] grid-cols-5 md:mt-auto md:mb-0 md:h-[30svh] md:pt-4" : index === 1 ? "my-auto h-[clamp(3.5rem,17vw,5rem)] md:h-[27svh] grid-cols-[1.7fr_1fr_1fr_1fr]" : "my-auto h-[clamp(3.5rem,17vw,5rem)] md:h-[27svh] grid-cols-[1fr_1fr_1fr_1.7fr]"}`}>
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
                ) : index === 3 || index === 4 ? (
                  <div className={`mx-auto my-auto grid w-[92%] items-center gap-1.5 py-4 md:w-[76%] md:gap-2 ${index === 3 ? "grid-cols-[0.7fr_1fr_1.55fr_1fr_0.7fr]" : "grid-cols-2 md:grid-cols-[1fr_1fr_0.9fr_1.25fr]"}`}>
                    {(index === 3
                      ? [null, services[4].image, service.image, services[0].image, null]
                      : [null, service.image, null, services[3].image]
                    ).map((image, tile) => {
                      const featured = index === 3 && tile === 2;
                      const TileIcon = tile === 0 ? Route : Receipt;

                      return (
                        <div key={tile} className={`relative flex flex-col justify-between overflow-hidden rounded-md bg-white/10 md:rounded-[clamp(1rem,1.65vw,2rem)] ${featured ? "h-[clamp(3.5rem,18vw,5rem)] md:h-[26svh]" : index === 3 ? "h-[clamp(2.75rem,15vw,4rem)] md:h-[21svh]" : "h-[clamp(5rem,24vw,7rem)] md:h-[26svh]"}`}>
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
                                <p className="font-bricolage text-sm font-semibold leading-none sm:text-[clamp(1.5rem,3vw,3.75rem)]">{tile === 0 ? "ETA" : "POD"}</p>
                                <p className="mt-1 text-[10px] leading-tight sm:text-sm">{tile === 0 ? "Dispatch & tracking" : "Signed delivery records"}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className={`mx-auto my-auto grid w-[92%] grid-cols-2 items-center gap-2 py-4 md:w-[76%] ${gallery.columns}`}>
                    {gallery.tiles.map((tile) => {
                      const TileIcon = tile.icon;
                      return (
                        <div key={tile.label} className="relative flex h-[clamp(5rem,24vw,7rem)] min-w-0 flex-col justify-between overflow-hidden rounded-xl bg-white/15 md:h-[26svh] md:rounded-[clamp(1rem,1.65vw,2rem)]">
                          {tile.image ? (
                            <Image src={tile.image} alt="" fill sizes="(min-width: 768px) 30vw, 46vw" className="object-cover" />
                          ) : TileIcon && (
                            <div className="flex h-full flex-col justify-between p-3 sm:p-[clamp(0.75rem,1.5vw,2.5rem)]">
                              <TileIcon aria-hidden="true" className="size-5 sm:size-8" strokeWidth={1.5} />
                              <div>
                                <p className="font-bricolage text-base font-semibold leading-none sm:text-[clamp(1.25rem,2.4vw,2.75rem)]">{tile.label}</p>
                                <p className="mt-1 text-xs leading-tight sm:text-sm">{tile.caption}</p>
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
