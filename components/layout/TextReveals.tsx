"use client";

import { useEffect } from "react";
import { MOTION } from "@/app/lib/motion";

const TEXT = "h1, h2, h3, h4, p, blockquote, [data-service-face] li";
const EXISTING_MASK = "[data-roll-text], [data-hero-line], [data-hop-line], [data-mask-up]";

export function TextReveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)");
    const seen = new WeakSet<Element>();
    let stop: (() => void) | undefined;

    const setup = () => {
      stop?.();
      stop = undefined;
      if (preference.matches) return;

      const running = new Set<Animation>();
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          seen.add(target);
          const animation = target.animate(
            [
              { translate: "0 100%", clipPath: "inset(0 -0.2em 100%)" },
              { translate: "0 0%", clipPath: "inset(0 -0.2em 0%)" },
            ],
            {
              duration: target.matches("h1, h2") ? MOTION.duration.reveal * 1000 : 560,
              easing: MOTION.signature.css,
            },
          );
          running.add(animation);
          animation.onfinish = animation.oncancel = () => running.delete(animation);
        }
      }, { threshold: 0.08 });

      const observe = (element: Element) => {
        if (
          seen.has(element) ||
          !element.closest("main, footer") ||
          element.closest("dialog, [role='dialog'], button, [data-hero-detail], [data-skip-text-reveal]") ||
          (element.closest("a, [data-card]") && !(touch.matches && element.matches("[data-project-summary]"))) ||
          element.querySelector(EXISTING_MASK) ||
          element.parentElement?.closest(TEXT)
        ) return;
        observer.observe(element);
      };

      document.querySelectorAll(TEXT).forEach(observe);
      const mutations = new MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(TEXT)) observe(node);
            node.querySelectorAll(TEXT).forEach(observe);
          }
          for (const node of record.removedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(TEXT)) observer.unobserve(node);
            node.querySelectorAll(TEXT).forEach((element) => observer.unobserve(element));
          }
        }
      });
      mutations.observe(document.body, { childList: true, subtree: true });

      stop = () => {
        mutations.disconnect();
        observer.disconnect();
        running.forEach((animation) => animation.cancel());
      };
    };

    setup();
    preference.addEventListener("change", setup);
    touch.addEventListener("change", setup);
    return () => {
      preference.removeEventListener("change", setup);
      touch.removeEventListener("change", setup);
      stop?.();
    };
  }, []);

  return null;
}
