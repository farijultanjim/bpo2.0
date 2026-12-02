"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  FileText,
  MessageSquare,
  Rocket,
  Sliders,
  type LucideIcon,
} from "lucide-react";
import { MOTION } from "@/app/lib/motion";

const STAGGER_DESKTOP = 56;
const STAGGER_MOBILE = 28;

interface WorkStep {
  num: string;
  tag: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const STEPS: WorkStep[] = [
  {
    num: "01",
    tag: "ENGAGE",
    title: "Tell us your needs",
    description: "Tell us about your needs and requirements.",
    icon: MessageSquare,
  },
  {
    num: "02",
    tag: "LEARN & DOCUMENT",
    title: "We align the team",
    description: "We align the resources to support and fit your needs.",
    icon: Sliders,
  },
  {
    num: "03",
    tag: "PILOT & APPROVE",
    title: "We train & pilot",
    description:
      "Show us what you do. We shadow, create SOPs and train our best for you. We pilot and get ready for go live.",
    icon: FileText,
  },
  {
    num: "04",
    tag: "GO LIVE",
    title: "Go Live",
    description:
      "Launch dedicated operations with signed-off SOPs and active KPI tracking.",
    icon: Rocket,
  },
];

function StepCard({
  step,
  index,
  progress,
  stagger,
  animate,
}: {
  step: WorkStep;
  index: number;
  progress: MotionValue<number>;
  stagger: number;
  animate: boolean;
}) {
  const offset = index % 2 === 0 ? -stagger : stagger;
  const y = useTransform(progress, [0, 1], [offset, 0]);
  const Icon = step.icon;

  return (
    <motion.div
      style={animate ? { y } : undefined}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: MOTION.signature.framer,
      }}
      className="group relative flex h-full flex-col rounded-2xl sm:rounded-3xl border border-accent/35 bg-white/5 p-5 sm:p-6 lg:p-8 shadow-lg transition-colors duration-500 hover:border-white/15 hover:shadow-none"
    >
      <div className="mb-4 flex flex-col items-start gap-2.5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary transition-colors duration-300 group-hover:bg-white/10 group-hover:text-accent sm:h-10 sm:w-10 sm:rounded-2xl">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-accent/85 sm:tracking-widest">
          {step.num} • {step.tag}
        </span>
      </div>

      <h3 className="mb-2 font-bricolage text-base sm:text-lg lg:text-[22px] font-semibold leading-snug tracking-tight text-background sm:mb-3">
        {step.title}
      </h3>
      <p className="text-xs sm:text-sm font-medium leading-relaxed text-background/70">
        {step.description}
      </p>

      <div
        aria-hidden="true"
        className="absolute right-5 bottom-0 left-5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-100 transition-opacity duration-500 group-hover:opacity-0 sm:right-6 sm:left-6"
      />
    </motion.div>
  );
}

export function HowWeWork() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const [stagger, setStagger] = useState(STAGGER_MOBILE);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const sync = () =>
      setStagger(mql.matches ? STAGGER_DESKTOP : STAGGER_MOBILE);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  return (
    <section className="relative w-full overflow-hidden bg-primary py-20 sm:py-28 px-5 sm:px-8 lg:px-12 text-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-site">
        <div className="mb-14 max-w-3xl sm:mb-20">
          <p className="mb-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-background/75">
            How We Work • Outsourcing Made Easy
          </p>

          <h2 className="font-bricolage text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[1] tracking-tighter text-background">
            Four simple steps from your first call to go-live.
          </h2>
        </div>

        {/* Staggered 4-card parallax grid */}
        <div
          ref={ref}
          className="grid auto-rows-fr grid-cols-2 items-stretch gap-4 py-10 sm:gap-6 lg:grid-cols-4 lg:gap-8 lg:py-16"
        >
          {STEPS.map((step, index) => (
            <StepCard
              key={step.num}
              step={step}
              index={index}
              progress={scrollYProgress}
              stagger={stagger}
              animate={!reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
