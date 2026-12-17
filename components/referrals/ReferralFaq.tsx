import { FaqAccordion } from "@/components/ui/FaqAccordion";

const questions = [
  { question: "Which businesses can I refer?", answer: "You can introduce freight forwarders, carriers, and businesses that need customer support, finance, HR, property preservation, or procurement. We also welcome referrals for software development, branding, and marketing." },
  { question: "How do I refer a business?", answer: "Use the application below or email our team. Tell us what support the business is looking for, and make an introduction once you have their permission." },
  { question: "Which introductions qualify for commission?", answer: "Check with us before making an introduction. We’ll confirm whether the business is already in touch with NexG and which roles or projects qualify under your partner agreement." },
  { question: "How is my commission calculated?", answer: "Before you refer a business, we agree in writing on the rate, what it applies to, and the payout schedule. For staffing referrals, qualifying positions must go live. An introduction alone does not earn a commission." },
  { question: "How long do payments continue?", answer: "Recurring commissions apply while qualifying positions remain active, up to the term in your agreement. For one-off projects, we confirm the payment milestone separately." },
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
