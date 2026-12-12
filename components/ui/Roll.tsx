"use client";

import { useEffect, useRef } from "react";
import styles from "./Roll.module.css";

const EASE = "cubic-bezier(0.19, 1, 0.22, 1)";
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The title, in letters behind a mask: they roll out upward while the page scrolls and roll back up from below,
 *  one after another, once it settles. */
export function Roll({ text, shown, delay = 0 }: { text: string; shown?: boolean; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown === undefined) return;
    const spans = [...el.children] as HTMLSpanElement[];
    // Already set on the first render, and always with reduced motion.
    if (first.current || reducedMotion()) {
      first.current = false;
      spans.forEach((s) =>
        Object.assign(s.style, {
          transition: "none",
          transform: shown || reducedMotion() ? "none" : "translateY(-110%)",
        }),
      );
      return;
    }
    if (!shown) {
      spans.forEach((s, i) =>
        Object.assign(s.style, {
          transition: `transform 420ms cubic-bezier(0.55, 0, 0.75, 0) ${i * 10}ms`,
          transform: "translateY(-110%)",
        }),
      );
      return;
    }
    spans.forEach((s) =>
      Object.assign(s.style, {
        transition: "none",
        transform: "translateY(110%)",
      }),
    );
    void el.offsetWidth;
    const raf = requestAnimationFrame(() =>
      spans.forEach((s, i) =>
        Object.assign(s.style, {
          transition: `transform 520ms ${EASE} ${i * 10}ms`,
          transform: "none",
        }),
      ),
    );
    return () => cancelAnimationFrame(raf);
  }, [shown, text]);
  return (
    <span
      className="relative inline-block overflow-hidden pb-[0.14em] align-top"
      style={{ marginBottom: "-0.14em" }}
    >
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {[...text].map((ch, i) => (
          <span
            key={i}
            className={shown === undefined ? styles.enter : "inline-block whitespace-pre"}
            style={shown === undefined ? { animationDelay: `${delay + i * 10}ms` } : undefined}
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
