"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useState } from "react";
import { serviceCategories } from "@/app/lib/services";
import { categoryMedia } from "./directory-data";

export function CatalogIndex() {
  const [active, setActive] = useState<string>(serviceCategories[0].id);

  useEffect(() => {
    const sections = serviceCategories
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    let observer: IntersectionObserver;
    const observeReadingPosition = () => {
      observer?.disconnect();
      const marker = Math.round(window.innerHeight / 3);
      const bottom = window.innerHeight - marker - 1;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      }, { rootMargin: `-${marker}px 0px -${bottom}px 0px` });
      sections.forEach((section) => observer.observe(section));
    };

    observeReadingPosition();
    window.addEventListener("resize", observeReadingPosition);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeReadingPosition);
    };
  }, []);

  return (
    <aside className="min-w-0 self-start lg:sticky lg:top-32">
      <div aria-hidden="true" className="relative isolate mb-5 hidden h-[clamp(8rem,26svh,18rem)] overflow-hidden rounded-3xl bg-primary lg:block">
        {serviceCategories.map(({ id }) => (
          <Image
            key={id}
            alt=""
            src={categoryMedia[id].image}
            fill
            sizes="(min-width: 1024px) 30vw, 1px"
            className={`object-cover ease-(--ease-signature) motion-safe:transition-[opacity,scale] motion-safe:duration-700 ${active === id ? "z-10 scale-100 opacity-100" : "scale-105 opacity-0"}`}
          />
        ))}
      </div>
      <nav aria-label="Service categories">
        <ul className="flex flex-wrap gap-2 lg:grid lg:gap-0">
          {serviceCategories.map(({ id }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="group flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold hover:border-primary aria-[current=location]:border-primary aria-[current=location]:bg-primary aria-[current=location]:text-background motion-safe:transition-colors motion-safe:duration-300 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:bg-transparent lg:px-1 lg:py-3 lg:text-base lg:aria-[current=location]:bg-transparent lg:aria-[current=location]:text-primary"
              >
                <span aria-hidden="true" className="font-mono text-[11px] tabular-nums opacity-70">{String(index + 1).padStart(2, "0")}</span>
                {categoryMedia[id].label}
                <ArrowDownRight aria-hidden="true" size={17} className="ml-auto hidden opacity-0 group-aria-[current=location]:opacity-100 lg:block" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
