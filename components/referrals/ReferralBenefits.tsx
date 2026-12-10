import { BadgeCheck, Headset, TrendingUp } from "lucide-react";
import { MOTION } from "@/app/lib/motion";

const benefits = [
  { title: "Revenue share", copy: "Earn recurring rewards when a business you refer becomes a NexG client and keeps qualifying positions active under your agreement.", icon: TrendingUp },
  { title: "Partner training & support", copy: "Work with our team to understand the services, prepare for introductions, and match businesses with the right support.", icon: Headset },
  { title: "Partner certification", copy: "Ask our team whether certification is available for your partnership and what the qualification steps involve.", icon: BadgeCheck },
];

export function ReferralBenefits() {
  return (
    <section aria-labelledby="referral-benefits" className="bg-background px-5 py-16 text-foreground sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto max-w-site">
        <h2 id="referral-benefits" className="section-heading max-w-3xl">Why partner with NexG?</h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">You make the connection. We take care of the conversation, delivery, and ongoing support.</p>
        <div className="mt-8 grid gap-3 md:grid-cols-[1.15fr_1fr_1fr] lg:mt-12">
          {benefits.map(({ title, copy, icon: Icon }, index) => (
            <article key={title} className={`group flex flex-col justify-between gap-8 rounded-3xl border p-6 transition-none ease-(--ease-micro) motion-safe:transition-colors sm:p-8 ${index === 0 ? "border-primary bg-primary text-background" : "border-line bg-surface hover:bg-accent/15"}`} style={{ transitionDuration: `${MOTION.duration.ui}s` }}>
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary transition-none ease-(--ease-micro) motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" style={{ transitionDuration: `${MOTION.duration.micro}s` }}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bricolage text-2xl font-semibold leading-tight tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
