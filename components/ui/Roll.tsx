"use client";

import { Fragment, type CSSProperties } from "react";
import { HERO_INTRO } from "@/app/lib/motion";
import styles from "./Roll.module.css";

const headingMotion = {
  "--roll-enter-duration": `${HERO_INTRO.heading.duration}s`,
  "--roll-enter-ease": `cubic-bezier(${HERO_INTRO.bezier})`,
} as CSSProperties;

/** Each word keeps its place in the line while only the letters move. */
export function RollText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span data-roll-text style={headingMotion}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className={styles.word}>
              {[...word].map((letter, i) => (
                <span key={i} className={styles.enter} style={{ animationDelay: `${delay + Math.min(index * 40, 200) + i * 10}ms` }}>
                  {letter}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
