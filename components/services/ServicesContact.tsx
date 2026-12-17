import Image from "next/image";
import { CtaButton } from "@/components/ui/CtaButton";

export function ServicesContact() {
  return (
    <section id="contact" aria-labelledby="services-contact-title" className="bg-canvas px-5 py-12 text-primary sm:px-8 sm:py-16 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-site overflow-hidden rounded-[2rem] bg-accent md:grid-cols-[1.2fr_1fr] lg:rounded-[3rem]">
        <div className="flex flex-col items-start justify-center px-6 py-10 sm:p-12 lg:p-16">
          <h2 id="services-contact-title" className="max-w-[13ch] text-balance font-bricolage text-[clamp(2.6rem,5.8vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.065em]">
            What’s slowing your team down?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed sm:text-lg">
            An overnight dispatch gap? A backlog of invoices? A product waiting for its first release? Tell us where work stalls, and we’ll map out the roles and first steps.
          </p>
          <CtaButton href="/contact" variant="dark" className="mt-8">
            Talk to our team
          </CtaButton>
        </div>
        <div className="relative aspect-[2/1] md:aspect-auto">
          <Image
            src="/images/about/pod-team.jpg"
            alt="Colleagues reviewing a shipment dashboard together"
            fill
            sizes="(min-width: 1728px) 730px, (min-width: 768px) 42vw, 100vw"
            className="object-cover object-[50%_43%]"
          />
        </div>
      </div>
    </section>
  );
}
