"use client";

import { type ReactElement, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export default function GlowingFadedTextReveal({
  children,
  colorInitial = "#c7d0c8",
  colorAccent = "#72b82a",
  colorFinal = "#183c31",
  variant = "default",
  start,
  end,
}: {
  children: ReactElement;
  colorInitial?: string;
  colorAccent?: string;
  colorFinal?: string;
  variant?: "default" | "service-card";
  start?: string | (() => string);
  end?: string | (() => string);
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();

    media.add(
      { motion: "(prefers-reduced-motion: no-preference)", touch: "(pointer: coarse)" },
      ({ conditions }) => {
        if (!ref.current || !conditions?.motion) return;
        const isServiceCard = variant === "service-card";
        const wordReveal = isServiceCard && conditions.touch;
        const split = new SplitText(ref.current.children, {
          type: wordReveal ? "words" : "words,chars",
        });
        const targets = wordReveal ? split.words : split.chars;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: start ?? "top 90%",
              end: end ?? "top 20%",
              scrub: isServiceCard ? 0.2 : 0.5,
            },
          })
          .fromTo(
            targets,
            { color: colorInitial, ...(isServiceCard && { opacity: 0.35 }) },
            {
              color: colorAccent,
              ...(isServiceCard && { opacity: 1 }),
              duration: 0.15,
              stagger: isServiceCard ? { amount: 0.42 } : 0.025,
            },
          )
          .to(
            targets,
            { color: colorFinal, duration: 0.15, stagger: isServiceCard ? { amount: 0.42 } : 0.025 },
            isServiceCard ? 0.4 : 0.15,
          );

        return () => split.revert();
      },
      ref,
    );

    return () => media.revert();
  }, [colorInitial, colorAccent, colorFinal, variant, start, end]);

  return <div ref={ref}>{children}</div>;
}
