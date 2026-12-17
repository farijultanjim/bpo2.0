import { FaqAccordion } from "@/components/ui/FaqAccordion";

const questions = [
  { question: "Which businesses can I refer?", answer: "You can introduce freight forwarders, carriers, and businesses that need customer support, finance, HR, property preservation, or procurement. We also welcome referrals for software development, branding, and marketing." },
  { question: "How do I refer a business?", answer: "Use the application below or email our team. Tell us what support the business is looking for, and make an introduction once you have their permission." },
  { question: "When do referral rewards start?", answer: "Rewards apply once a qualifying referral becomes a NexG client and eligible positions go live. We’ll confirm the eligibility and payout terms with you before your first introduction." },
  { question: "How long can rewards continue?", answer: "Recurring rewards depend on active qualifying positions and the duration set out in your partner agreement." },
  { question: "What support will I get?", answer: "We can help scope the prospect’s needs, explain the available services, and handle discovery, onboarding, and delivery after the introduction." },
];

export function ReferralFaq() {
  return (
    <section aria-labelledby="referral-faq-title" className="bg-background px-5 py-16 text-foreground sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto grid max-w-site gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="referral-faq-title" className="section-heading">Need to know</h2>
          <p className="mt-4 text-base text-muted">Frequently asked questions about referrals, rewards, and partner support.</p>
        </div>
        <FaqAccordion questions={questions} defaultOpenIndex={-1} />
      </div>
    </section>
  );
}
