import type { Metadata } from "next";
import { serviceCategories, web3CommunityManagement } from "@/app/lib/services";
import { CtaButton } from "@/components/ui/CtaButton";

export const metadata: Metadata = {
  title: "Services | NexG",
  description: "Explore NexG's freight, logistics, and offshore operations services.",
};

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <header className="bg-primary px-5 pb-12 pt-32 text-background sm:px-8 lg:px-12">
        <div className="mx-auto max-w-site">
          <h1 className="font-bricolage text-5xl font-semibold tracking-tight sm:text-7xl">
            NexG services
          </h1>
        </div>
      </header>
      <section aria-label="Service lineup" className="mx-auto grid max-w-site gap-4 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:px-12">
        {serviceCategories.map((category) => (
          <article
            key={category.id}
            id={category.id}
            className="scroll-mt-28 rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <h2 className="font-bricolage text-2xl font-semibold tracking-tight sm:text-3xl">{category.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{category.summary}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {category.services.map((service) => (
                <li key={service}>
                  {service === web3CommunityManagement.title ? (
                    <details>
                      <summary className="w-fit cursor-pointer font-semibold">{service}</summary>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                        {web3CommunityManagement.offerings.map((offering) => (
                          <li key={offering}>{offering}</li>
                        ))}
                      </ul>
                    </details>
                  ) : service}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <div className="mt-4 sm:col-span-2">
          <CtaButton href="/contact">Talk to NexG</CtaButton>
        </div>
      </section>
    </main>
  );
}
