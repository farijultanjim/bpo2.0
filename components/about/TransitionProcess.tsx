"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { MOTION } from "@/app/lib/motion";
import { CtaButton } from "@/components/ui/CtaButton";

const TRANSITION_STEPS = [
  { n: "01", title: "Meet Client", desc: "First meeting to understand your needs" },
  { n: "02", title: "Intro Call", desc: "Your processes, volumes & KPIs" },
  { n: "03", title: "NDA Signing", desc: "Your data protected from day one" },
  { n: "04", title: "Shadow Session 1", desc: "Our team watches your process live" },
  { n: "05", title: "Shadow Session 2", desc: "A second session to cover the gaps" },
  { n: "06", title: "SOP Creation", desc: "Your process written into SOPs" },
  { n: "07", title: "Pilot 1", desc: "First live run under your review" },
  { n: "08", title: "Pilot 2", desc: "Second run with fixes applied" },
  { n: "09", title: "Master SOP Updated & Approved", desc: "Final SOP signed off by you" },
  { n: "10", title: "Go Live", desc: "Full handover with KPI tracking" },
  { n: "11", title: "Governance & Client Connects", desc: "Strong governance & regular client connects" },
];

export function TransitionProcess() {
  const reduced = Boolean(useReducedMotion());
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 65%", "end 70%"],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      TRANSITION_STEPS.length - 1,
      Math.max(0, Math.round(latest * (TRANSITION_STEPS.length - 1))),
    );
    if (next !== activeIdx) setActiveIdx(next);
  });

  const activeStep = TRANSITION_STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / TRANSITION_STEPS.length) * 100;

  return (
    <section className="bg-background px-5 py-20 text-foreground sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[78rem] space-y-24 sm:space-y-32">
        {/* ========================================================= */}
        {/* 11-STEP SCROLL-LIT TRANSITION JOURNEY                     */}
        {/* ========================================================= */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Live Progress Readout */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted">
                Our Transition Process
              </p>
              <h2 className="font-bricolage text-3xl sm:text-5xl font-semibold uppercase leading-[0.98] tracking-tighter text-foreground">
                From first meeting to go-live.
              </h2>
              <p className="max-w-md text-sm sm:text-base font-medium leading-relaxed text-muted">
                Every step is planned, piloted, and signed off with you—so
                nothing goes live until your SOPs are proven.
              </p>
            </div>

            {/* Clean Live Step Progress Indicator */}
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-7 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="font-bricolage text-4xl sm:text-5xl font-bold tracking-tight text-primary">
                  {activeStep.n}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-muted">
                  Step {activeIdx + 1} of {TRANSITION_STEPS.length}
                </span>
              </div>

              {/* Thin Progress Bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-400 ease-[var(--ease-micro)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="pt-1">
                <p className="font-bricolage text-lg font-semibold text-foreground">
                  {activeStep.title}
                </p>
                <p className="mt-0.5 text-sm font-medium text-muted">
                  {activeStep.desc}
                </p>
              </div>
            </div>
          </div>

          {/* Right Airy Vertical Step Rail (Zero Boxes, Zero Shadows) */}
          <div ref={railRef} className="lg:col-span-7 relative pl-10 sm:pl-14">
            {/* Background Hairline Rail */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-4 sm:left-5 w-px bg-line"
            >
              {/* Scroll-Lit Accent Progress Line */}
              <motion.div
                style={{ scaleY: reduced ? 1 : railScaleY }}
                className="h-full w-full origin-top bg-primary"
              />
            </div>

            <ol className="divide-y divide-line">
              {TRANSITION_STEPS.map((step, idx) => {
                const isLit = idx <= activeIdx;
                const isCurrent = idx === activeIdx;

                return (
                  <motion.li
                    key={step.n}
                    onMouseEnter={() => setActiveIdx(idx)}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: (idx % 3) * 0.04,
                      ease: MOTION.signature.framer,
                    }}
                    className="group relative py-6 sm:py-7 first:pt-2 last:pb-2"
                  >
                    {/* Step Node on the Vertical Rail */}
                    <span
                      className={`absolute -left-10 sm:-left-14 top-6 sm:top-7 first:top-2 grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full border font-bricolage text-xs font-bold transition-all duration-300 ${
                        isCurrent
                          ? "border-primary bg-primary text-accent scale-110"
                          : isLit
                            ? "border-primary bg-accent text-primary"
                            : "border-line bg-surface text-muted"
                      }`}
                    >
                      {step.n}
                    </span>

                    <div
                      className={`transition-opacity duration-300 ${
                        isCurrent
                          ? "opacity-100"
                          : isLit
                            ? "opacity-85"
                            : "opacity-55 group-hover:opacity-90"
                      }`}
                    >
                      <h3 className="font-bricolage text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium leading-relaxed text-muted">
                        {step.desc}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CLOSING CTA CARD (Shadow-free, Ambient Radial Glows)      */}
        {/* ========================================================= */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: MOTION.micro.framer }}
          className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-2xl sm:rounded-3xl border border-line bg-primary p-8 sm:p-12 lg:p-16 text-background md:flex-row"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/5 blur-3xl"
          />

          <div className="relative z-10 max-w-xl text-center md:text-left">
            <p className="mb-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-background/75">
              Start Today
            </p>

            <h2 className="mb-4 font-bricolage text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-background">
              Ready to grow your{" "}
              <span className="text-accent">offshore team?</span>
            </h2>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-background/75">
              Tell us what your team needs. We’ll shape our support around how
              you work.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs font-bold uppercase tracking-wider text-background/85 md:justify-start">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-accent" />
                24/7 operations support
              </span>
              {/* <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-accent" />
                ISO 27001 certified
              </span> */}
            </div>
          </div>

          <div className="relative z-10 shrink-0">
            <CtaButton href="/#services">Talk to our team</CtaButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
