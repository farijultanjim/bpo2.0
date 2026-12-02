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
}: {
  children: ReactElement;
  colorInitial?: string;
  colorAccent?: string;
  colorFinal?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        if (!ref.current) return;
        const split = new SplitText(ref.current.children, {
          type: "words,chars",
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: "top 90%",
              end: "top 20%",
              scrub: 0.5,
            },
          })
          .fromTo(
            split.chars,
            { color: colorInitial },
            { color: colorAccent, duration: 0.15, stagger: 0.025 },
          )
          .to(
            split.chars,
            { color: colorFinal, duration: 0.15, stagger: 0.025 },
            0.15,
          );

        return () => split.revert();
      },
      ref,
    );

    return () => media.revert();
  }, [colorInitial, colorAccent, colorFinal]);

  return <div ref={ref}>{children}</div>;
}
