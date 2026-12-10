import { CONTACT_EMAIL, GLOBAL_OFFICES } from "@/app/lib/company-contact";
import { ReferralForm } from "./ReferralForm";

export function ReferralApplication() {
  return (
    <section id="partner-application" aria-labelledby="application-title" className="scroll-mt-20 bg-primary px-5 py-16 text-background sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto grid max-w-site items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent">Partner application</p>
          <h2 id="application-title" className="section-heading text-background">Join the network</h2>
          <p className="mt-5 max-w-md leading-relaxed text-background/85">
            Tell us about your business and what kind of introductions you have in mind. We’ll talk through the partnership and reward terms with you.
          </p>
          <a className="mt-6 inline-block font-semibold text-accent underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <div className="mt-8 space-y-4 border-t border-white/20 pt-6">
            {GLOBAL_OFFICES.map(({ city, address }) => (
              <address key={city} className="text-sm not-italic leading-relaxed text-background/80">
                <span className="block font-semibold text-background">{city}</span>
                {address}
              </address>
            ))}
          </div>
        </div>
        <ReferralForm />
      </div>
    </section>
  );
}
