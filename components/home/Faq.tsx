"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { MOTION, prefersReducedMotion, registerMotionEasings } from "@/app/lib/motion";

const questions = [
  {
    question: "How quickly can we transition an offshore team?",
    answer:
      "Most initial teams are shadowed, documented into SOPs, and operating live within 2 to 4 weeks, with zero operational downtime for your existing staff.",
  },
  {
    question: "What are the typical cost savings compared to local hires?",
    answer:
      "Clients save between 60% and 71% per role. An offshore FTE typically costs around $18k annually versus $65k+ in the US, UK, Canada, Australia, or UAE—skipping local payroll taxes, healthcare, and benefits overhead.",
  },
  {
    question: "Will the offshore team operate in our own software and tools?",
    answer:
      "Yes. Our domain specialists work directly inside your TMS (e.g. McLeod, CargoWise, Descartes), CRM, email, and communication tools (Slack/Teams) during your exact local business hours across North America, UK, Australia, or the Middle East.",
  },
  {
    question: "How is data security and compliance handled?",
    answer:
      "We operate in secure, SOC 2" + /* " and ISO 27001" + */ "-aligned enterprise facilities with clean-desk policies, restricted USB/storage access, and dedicated secure VPN/VDI tunnels.",
  },
];

export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    registerMotionEasings();
    const section = sectionRef.current;
    if (!section) return;
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-faq-item]", {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: MOTION.signature.gsap,
        scrollTrigger: {
          trigger: "[data-faq-list]",
          start: "top 80%",
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="bg-background px-5 py-24 text-foreground sm:px-8 sm:py-32 lg:px-12 lg:py-44"
    >
      <div className="mx-auto max-w-site">
        <div className="grid gap-16 lg:grid-cols-3 lg:gap-24">
          <div className="lg:col-span-1 lg:sticky lg:top-32 lg:h-fit">
            <div className="mb-7 flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <p className="text-xs font-bold uppercase tracking-widest">
                Straight answers
              </p>
            </div>
            <h2
              className="section-heading"
            >
              Before we
              <br />
              scale up
            </h2>
            <p
              className="mt-8 max-w-sm text-base font-medium leading-relaxed text-foreground/70"
            >
              Clear expectations build reliable partnerships. Here are the
              questions leadership teams ask us most.
            </p>

            {/* Playful Architectural Doodle & Curved Arrow pointing toward FAQ list */}
            <div className="mt-10 hidden lg:block select-none" aria-hidden="true">
              <svg
                viewBox="0 0 240 150"
                fill="none"
                className="w-52 text-primary"
              >
                <circle
                  cx="56"
                  cy="76"
                  r="42"
                  stroke="currentColor"
                  strokeOpacity="0.18"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                  className="animate-radar-spin origin-[56px_76px]"
                />
                <circle cx="56" cy="76" r="24" fill="var(--accent)" fillOpacity="0.35" />
                <text
                  x="56"
                  y="83"
                  textAnchor="middle"
                  fill="currentColor"
                  className="font-bricolage text-[22px] font-bold"
                >
                  ?
                </text>
                <path
                  d="M108 76 C 142 76, 162 54, 214 62"
                  stroke="currentColor"
                  strokeOpacity="0.35"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                />
                <path
                  d="M204 53 L216 62 L203 70"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <FaqAccordion questions={questions} className="lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}

export default Faq;
export { Faq as FaqSection };
