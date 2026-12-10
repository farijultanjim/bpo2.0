"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { createHeroIntroTimeline } from "@/app/lib/motion";

export function HeroIntro({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    gsap.registerPlugin(SplitText);
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const heading = root.querySelectorAll("[data-hop-line] > span");
      const subtitle = root.querySelector<HTMLElement>("[data-hero-subtitle]");
      const actions = root.querySelectorAll("[data-hero-meta]");

      if (!conditions?.motion) {
        gsap.set([heading, actions], { autoAlpha: 1 });
        return;
      }

      if (subtitle) {
        gsap.set(subtitle, { visibility: "visible" });
        SplitText.create(subtitle, {
          type: "lines",
          mask: "lines",
          tag: "span",
          linesClass: "hero-subtitle-line",
          autoSplit: true,
          onSplit: ({ lines }) => createHeroIntroTimeline({ heading, subtitle: lines, meta: actions }),
        });
      } else {
        createHeroIntroTimeline({ heading, subtitle: root.querySelectorAll("[data-mask-up] > span"), meta: actions });
      }
    }, root);

    return () => media.revert();
  }, []);

  return (
    <div ref={scope} className="contents [&_.hero-subtitle-line]:block [&_.hero-subtitle-line-mask]:block">
      {children}
    </div>
  );
}
