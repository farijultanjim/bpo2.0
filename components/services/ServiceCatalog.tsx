import Image from "next/image";
import { Plus } from "lucide-react";
import { MOTION } from "@/app/lib/motion";
import { serviceCategories, web3CommunityManagement } from "@/app/lib/services";
import { CatalogIndex } from "./CatalogIndex";
import { categoryMedia, serviceDescriptions } from "./directory-data";
import styles from "./ServiceCatalog.module.css";

export function ServiceCatalog() {
  const totalServices = serviceCategories.reduce((total, category) => total + category.services.length, 0);

  return (
    <section id="service-directory" aria-labelledby="directory-heading" className="scroll-mt-20 bg-background px-5 py-16 text-foreground sm:px-8 sm:py-20 lg:scroll-mt-24 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-site">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-primary/25 pb-7 lg:mb-12 lg:pb-10">
          <h2 id="directory-heading" className="font-bricolage text-[clamp(2.65rem,6.8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.07em]">
            Service directory<span aria-hidden="true" className="text-primary/40">.</span>
          </h2>
          <span className="pb-0.5 text-sm font-semibold text-muted">{serviceCategories.length} categories · {totalServices} services</span>
        </div>

        <div className="grid min-w-0 gap-y-12 lg:grid-cols-[minmax(0,0.66fr)_minmax(0,1.45fr)] lg:gap-x-[clamp(3rem,7vw,8rem)]">
          <CatalogIndex />
          <div className="min-w-0">
            {serviceCategories.map((category, index) => (
              <article
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="scroll-mt-24 pb-16 last:pb-0 sm:pb-20 lg:scroll-mt-32 lg:pb-24"
              >
                <div className="relative mb-6 aspect-[2.3] overflow-hidden rounded-2xl bg-canvas lg:hidden">
                  <Image src={categoryMedia[category.id].image} fill alt="" sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
                </div>
                <header>
                  <div className="mb-4 flex items-center gap-3">
                    <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                    <span className="font-mono text-xs uppercase tracking-widest text-primary">
                      Category {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 id={`${category.id}-heading`} className="max-w-[20ch] text-balance font-bricolage text-[clamp(2rem,3.9vw,4rem)] font-semibold leading-[1] tracking-[-0.055em]">
                    {category.title}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-foreground/75 md:text-lg">{category.summary}</p>
                </header>
                <ul className="mt-6 border-t border-primary/35 sm:mt-8">
                  {category.services.map((service) => (
                    <li key={service} className="border-b border-primary/20">
                      <details className={`group ${styles.service}`} style={{ transitionDuration: `${MOTION.duration.accordion}s` }}>
                        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bricolage text-lg font-medium leading-snug tracking-tight sm:min-h-[4.5rem] sm:text-[1.3rem] [&::-webkit-details-marker]:hidden">
                          {service}
                          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-canvas text-primary group-hover:bg-accent group-open:bg-accent motion-safe:transition-colors motion-safe:ease-(--ease-micro)">
                            <Plus size={15} className="group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-(--ease-micro)" />
                          </span>
                        </summary>
                        <div data-skip-text-reveal className="max-w-prose pb-6 pr-3 text-sm leading-relaxed text-foreground/80 sm:pr-12 sm:text-base">
                          <p>{serviceDescriptions[service]}</p>
                          {service === web3CommunityManagement.title && (
                            <ul className="mt-4 grid list-disc gap-x-7 gap-y-2 pl-4 marker:text-primary sm:grid-cols-2">
                              {web3CommunityManagement.offerings.map((offering) => <li key={offering}>{offering}</li>)}
                            </ul>
                          )}
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
