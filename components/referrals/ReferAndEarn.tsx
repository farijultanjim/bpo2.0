import { MOTION } from "@/app/lib/motion";

const stages = [
  { title: "You make the connection", description: "Tell us where your contact needs more capacity, whether that’s a dispatch desk, a customer support queue, or a product team." },
  { title: "NexG takes it forward", description: "Our team handles outreach, discovery, onboarding, and ongoing delivery." },
  { title: "You earn on active positions", description: "When the business becomes a NexG client, each qualifying active position can earn you a referral reward." },
  { title: "Rewards can continue", description: "Recurring rewards can continue while the client maintains qualifying active positions, according to your partner agreement." },
];

export function ReferAndEarn() {
  return (
    <section id="refer-and-earn" aria-labelledby="refer-and-earn-title" className="scroll-mt-24 bg-background px-5 py-16 text-foreground sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto max-w-site">
        <div className="grid items-end gap-5 md:grid-cols-[1fr_1fr]">
          <h2 id="refer-and-earn-title" className="section-heading">Refer and earn</h2>
          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Introduce businesses to NexG’s remote teams and earn recurring rewards on eligible active positions.
          </p>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {stages.map(({ title, description }, index) => (
            <li key={title} className="flex flex-col gap-7 rounded-3xl border border-line bg-surface p-6 transition-none ease-(--ease-micro) hover:bg-accent/15 motion-safe:transition-colors" style={{ transitionDuration: `${MOTION.duration.ui}s` }}>
              <span aria-hidden="true" className="w-fit rounded-full bg-accent/35 px-3 py-1 font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-bricolage text-xl font-semibold leading-tight tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">Our partner team will walk you through the reward terms before your first introduction.</p>
      </div>
    </section>
  );
}
