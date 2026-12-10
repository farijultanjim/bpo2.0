const steps = [
  { title: "Register", copy: "Apply to join the NexG partner network and tell us about the businesses you work with." },
  { title: "Get ready to refer", copy: "Go through partner onboarding and training, review the available services, and confirm the referral terms." },
  { title: "Refer and connect", copy: "Introduce a business that needs support. NexG leads the discovery conversation and next steps." },
  { title: "Grow together", copy: "Keep building the partnership and earn recurring rewards on eligible referrals as agreed." },
];

export function ReferralProcess() {
  return (
    <section id="referral-process" aria-labelledby="referral-process-title" className="scroll-mt-20 bg-primary px-5 py-16 text-background sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h2 id="referral-process-title" className="section-heading text-background">How partnership works</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/80 sm:text-base">Four steps to join the program and start referring with NexG.</p>
        </div>
        <ol className="divide-y divide-white/20 border-y border-white/20">
          {steps.map(({ title, copy }, index) => (
            <li key={title} className="grid grid-cols-[2.75rem_1fr] gap-4 py-6 sm:grid-cols-[4rem_1fr] sm:py-8">
              <span aria-hidden="true" className="font-mono text-sm text-accent">0{index + 1}</span>
              <div>
                <h3 className="font-bricolage text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-background/80 sm:text-base">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
