import type { Metadata } from "next";
import { services, web3CommunityManagement } from "@/app/lib/services";
import { CtaButton } from "@/components/ui/CtaButton";

export const metadata: Metadata = {
  title: "Services | Spectra",
  description: "Explore Spectra's freight, logistics, and offshore operations services.",
};

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <header className="bg-primary px-5 pb-12 pt-32 text-background sm:px-8 lg:px-12">
        <div className="mx-auto max-w-site">
          <h1 className="font-bricolage text-5xl font-semibold tracking-tight sm:text-7xl">
            Spectra services
          </h1>
        </div>
      </header>
      <section aria-label="Service lineup" className="mx-auto grid max-w-site gap-4 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:px-12">
        {services.map((service) => (
          <article key={service.number} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-bricolage text-2xl font-semibold tracking-tight sm:text-3xl">{service.title}</h2>
            <p className="mt-3 text-sm font-bold">{service.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
          </article>
        ))}
        <article className="rounded-2xl border border-line bg-surface p-6 sm:col-span-2 sm:p-8">
          <p className="mb-2 text-sm font-bold text-muted">Digital Product &amp; Engineering</p>
          <h2 className="font-bricolage text-2xl font-semibold tracking-tight sm:text-3xl">
            {web3CommunityManagement.title}
          </h2>
          <ul className="mt-5 grid list-disc gap-x-8 gap-y-2 pl-5 text-sm leading-relaxed sm:grid-cols-2">
            {web3CommunityManagement.offerings.map((offering) => (
              <li key={offering}>{offering}</li>
            ))}
          </ul>
        </article>
        <div className="mt-4 sm:col-span-2">
          <CtaButton href="/contact">Talk to Spectra</CtaButton>
        </div>
      </section>
    </main>
  );
}
