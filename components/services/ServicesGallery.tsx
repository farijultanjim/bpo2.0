"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { serviceCategories } from "@/app/lib/services";
import { HERO_INTRO } from "@/app/lib/motion";
import { categoryMedia } from "./directory-data";
import styles from "./ServicesHero.module.css";

const entranceStyle = {
  "--gallery-start": `${HERO_INTRO.mediaAt}s`,
  "--gallery-duration": `${HERO_INTRO.heading.duration}s`,
  "--gallery-ease": `cubic-bezier(${HERO_INTRO.bezier})`,
} as CSSProperties;

export function ServicesGallery() {
  const [active, setActive] = useState(0);
  const total = serviceCategories.length;

  function selectAdjacent(step: number) {
    setActive((current) => (current + step + total) % total);
  }

  return (
    <nav aria-label="Explore service categories">
      <div className={styles.gallery} style={entranceStyle}>
        {serviceCategories.map(({ id, title }, index) => (
          <a
            className={styles.panel}
            style={{ "--panel-index": index } as CSSProperties}
            key={id}
            href={`#${id}`}
            aria-label={title}
            data-active={index === active}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onFocus={() => setActive(index)}
          >
            <Image
              src={id === "freight-logistics" ? "/images/about/port-aerial.jpg" : categoryMedia[id].image}
              alt=""
              fill
              preload={index === 0}
              sizes="(min-width: 1728px) 960px, (min-width: 1024px) 60vw, 100vw"
              className={styles.photo}
            />
            <span aria-hidden="true" className={styles.shade} />
            <span aria-hidden="true" className={styles.railLabel}>{categoryMedia[id].label}</span>
            <span className={styles.title}>{title}</span>
            <span aria-hidden="true" className={styles.openIcon}><ArrowUpRight size={22} /></span>
          </a>
        ))}
      </div>

      <div data-hero-meta className="invisible mt-3 flex flex-wrap items-center justify-between gap-x-3 sm:mt-5">
        <a href="#service-directory" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-background/40 underline-offset-4 hover:text-accent">
          View full directory <ArrowDown size={16} aria-hidden="true" />
        </a>
        <div className="flex items-center gap-1.5 lg:hidden">
          <span aria-live="polite" className="sr-only">{serviceCategories[active].title}, {active + 1} of {total}</span>
          <span aria-hidden="true" className="mr-1 text-xs tabular-nums text-background/75">{active + 1} / {total}</span>
          <button type="button" aria-label="Previous category" onClick={() => selectAdjacent(-1)} className={styles.step}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next category" onClick={() => selectAdjacent(1)} className={styles.step}><ArrowRight size={18} /></button>
        </div>
      </div>
    </nav>
  );
}
