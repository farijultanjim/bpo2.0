"use client";

import { FEATURED_PROJECTS } from "./FeaturedProjects";
import { WarpGrid } from "@/components/ui/warp-grid";
import { getImageProps } from "next/image";

const artwork: Record<string, string> = {
  payglobal: "/images/bpo/finance.webp",
  strata: "/images/about/port-aerial.jpg",
  carepulse: "/images/bpo/global-operations.webp",
  omnicorp: "/images/bpo/security-operations.webp",
};

const items = FEATURED_PROJECTS.map((project) => ({
  ...getImageProps({
    src: artwork[project.slug],
    alt: "",
    width: 1200,
    height: 800,
    sizes: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 44px), calc(50vw - 140px)",
  }).props,
  alt: "",
  title: project.title,
  meta: `${project.client} · ${project.category}`,
  summary: project.summary,
  metric: project.metric.split("•")[0].trim(),
}));

export function FluidProjects() {
  return (
    <section aria-labelledby="fluid-projects-heading" className="bg-background px-5 pb-16 pt-28 text-foreground sm:px-8 sm:pb-24 lg:px-32 lg:pb-28 lg:pt-36">
      <div className="mx-auto w-full max-w-site">
        <header className="grid gap-6 pb-12 sm:pb-16 md:grid-cols-[280px_1fr] md:gap-0 lg:pb-20">
          <div className="flex items-center gap-3 self-start">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <h1 id="fluid-projects-heading" className="text-xs font-bold uppercase tracking-widest">
              Featured Projects
            </h1>
          </div>
          <p className="max-w-[840px] text-[clamp(20px,1.8vw,26px)] font-medium leading-[1.3] tracking-[-0.01em]">
            Proven operational transformations delivered for high-volume freight, fintech, and enterprise teams.
          </p>
        </header>

        <WarpGrid
          items={items}
          gridClassName="grid-cols-1 gap-x-[clamp(0.75rem,1.6vw,1.5rem)] gap-y-[clamp(2.5rem,7vw,6rem)] sm:grid-cols-2 sm:[&>li:nth-child(even)]:mt-14"
        />
      </div>
    </section>
  );
}
