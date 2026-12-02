"use client";

import type { ReactNode } from "react";
import { clsx } from "clsx";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  pauseOnHover?: boolean;
  repeat?: number;
}

export function Marquee({
  children,
  className,
  pauseOnHover = false,
  repeat = 2,
}: MarqueeProps) {
  return (
    <div
      className={clsx(
        "group flex overflow-hidden [--duration:36s] [--gap:1.5rem] [gap:var(--gap)]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          className={clsx(
            "flex shrink-0 justify-around [gap:var(--gap)] animate-marquee",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
