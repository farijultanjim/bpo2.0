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

interface RoadStep {
  n: string;
  title: string;
  desc: string;
  /** Desktop coordinates on 1000x720 SVG canvas (percentages 0-100) */
  xPct: number;
  yPct: number;
  /** Placed strictly outside the road path so labels never collide */
  align: "top" | "bottom" | "right" | "left";
  /** Mobile coordinates on 360x620 SVG canvas (organic 2-3 steps per sweep) */
  mXPct: number;
  mYPct: number;
  mAlign: "top" | "bottom" | "right" | "left";
  /** Approximate scroll progress (0..1) where the road reaches this node */
  threshold: number;
}

const ROAD_STEPS: RoadStep[] = [
  {
    n: "01",
    title: "Meet Client",
    desc: "Understand your needs",
    xPct: 14,
    yPct: 15,
    align: "bottom",
    mXPct: 15,
    mYPct: 12,
    mAlign: "bottom",
    threshold: 0.0,
  },
  {
    n: "02",
    title: "Intro Call",
    desc: "Processes, volumes & KPIs",
    xPct: 48,
    yPct: 14,
    align: "top",
    mXPct: 49,
    mYPct: 10,
    mAlign: "top",
    threshold: 0.09,
  },
  {
    n: "03",
    title: "NDA Signing",
    desc: "Data protected from day one",
    xPct: 84,
    yPct: 19,
    align: "top",
    mXPct: 84,
    mYPct: 16,
    mAlign: "top",
    threshold: 0.19,
  },
  {
    n: "04",
    title: "Shadow Session 1",
    desc: "Watch your process live",
    xPct: 68,
    yPct: 38,
    align: "top",
    mXPct: 72,
    mYPct: 36,
    mAlign: "top",
    threshold: 0.3,
  },
  {
    n: "05",
    title: "Shadow Session 2",
    desc: "Second session covers gaps",
    xPct: 36,
    yPct: 39,
    align: "top",
    mXPct: 40,
    mYPct: 37,
    mAlign: "top",
    threshold: 0.41,
  },
  {
    n: "06",
    title: "SOP Creation",
    desc: "Written into clear SOPs",
    xPct: 14,
    yPct: 50,
    align: "right",
    mXPct: 15,
    mYPct: 48,
    mAlign: "right",
    threshold: 0.52,
  },
  {
    n: "07",
    title: "Pilot 1",
    desc: "First live run under review",
    xPct: 45,
    yPct: 62,
    align: "top",
    mXPct: 46,
    mYPct: 61,
    mAlign: "top",
    threshold: 0.63,
  },
  {
    n: "08",
    title: "Pilot 2",
    desc: "Second run with fixes applied",
    xPct: 82,
    yPct: 65,
    align: "top",
    mXPct: 83,
    mYPct: 64,
    mAlign: "top",
    threshold: 0.74,
  },
  {
    n: "09",
    title: "Master SOP Approved",
    desc: "Final SOP signed off by you",
    xPct: 64,
    yPct: 84,
    align: "bottom",
    mXPct: 66,
    mYPct: 83,
    mAlign: "bottom",
    threshold: 0.84,
  },
  {
    n: "10",
    title: "Go Live",
    desc: "Full handover with KPI tracking",
    xPct: 36,
    yPct: 85,
    align: "top",
    mXPct: 38,
    mYPct: 85,
    mAlign: "top",
    threshold: 0.92,
  },
  {
    n: "11",
    title: "Governance & Connects",
    desc: "Regular client connects",
    xPct: 14,
    yPct: 84,
    align: "bottom",
    mXPct: 15,
    mYPct: 84,
    mAlign: "bottom",
    threshold: 0.98,
  },
];

/**
 * Compact winding S-curve passing cleanly through all 11 node coordinates
 * on a 1000 x 720 viewBox (xPct*10, yPct*7.2).
 */
const DESKTOP_ROAD_PATH =
  "M 140 108 " +
  "C 260 92, 360 96, 480 101 " +
  "C 640 108, 840 96, 840 137 " +
  "C 840 215, 765 255, 680 274 " +
  "C 565 298, 465 276, 360 281 " +
  "C 240 288, 140 305, 140 360 " +
  "C 140 420, 290 438, 450 446 " +
  "C 620 455, 820 428, 820 468 " +
  "C 820 545, 730 595, 640 605 " +
  "C 535 616, 455 612, 360 612 " +
  "C 265 612, 200 605, 140 605";

/**
 * Organic winding mobile S-curve (2-3 steps per sweep) on 360 x 620 viewBox.
 */
const MOBILE_ROAD_PATH =
  "M 54 74 " +
  "C 95 62, 135 60, 176 62 " +
  "C 230 65, 302 65, 302 99 " +
  "C 302 165, 285 205, 259 223 " +
  "C 220 242, 185 225, 144 229 " +
  "C 95 235, 54 252, 54 298 " +
  "C 54 352, 110 370, 166 378 " +
  "C 225 386, 299 368, 299 397 " +
  "C 299 462, 270 505, 238 515 " +
  "C 202 528, 172 527, 137 527 " +
  "C 102 527, 78 522, 54 521";

export function TransitionRoadMap() {
  const reduced = Boolean(useReducedMotion());
  const mapRef = useRef<HTMLDivElement>(null);
  const mobileMapRef = useRef<HTMLDivElement>(null);
  const [progressVal, setProgressVal] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileProgressVal, setMobileProgressVal] = useState(0);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ["start 75%", "end 70%"],
  });

  const { scrollYProgress: mobileScrollYProgress } = useScroll({
    target: mobileMapRef,
    offset: ["start 75%", "end 70%"],
  });

  const roadPathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const mobileRoadPathLength = useTransform(mobileScrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgressVal(latest);
    let current = 0;
    for (let i = 0; i < ROAD_STEPS.length; i++) {
      if (latest >= ROAD_STEPS[i].threshold - 0.03) {
        current = i;
      }
    }
    if (current !== activeIdx) setActiveIdx(current);
  });

  useMotionValueEvent(mobileScrollYProgress, "change", (latest) => {
    setMobileProgressVal(latest);
    const current = Math.min(
      ROAD_STEPS.length - 1,
      Math.max(0, Math.round(latest * (ROAD_STEPS.length - 1))),
    );
    if (current !== mobileActiveIdx) setMobileActiveIdx(current);
  });

  return (
    <section className="bg-background px-5 py-16 text-foreground sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-312 space-y-14 sm:space-y-20">
        {/* Clean Header (No sticky counter box) */}
        <div className="max-w-2xl space-y-3">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted">
            Our Transition Process
          </p>
          <h2 className="font-bricolage text-3xl sm:text-5xl font-semibold uppercase leading-[0.98] tracking-tighter text-foreground">
            The road from first call to go-live
          </h2>
          <p className="text-sm sm:text-base font-medium leading-relaxed text-muted">
            Every milestone is mapped, piloted, and signed off with you—one
            checkpoint at a time.
          </p>
        </div>

        {/* ========================================================= */}
        {/* COMPACT DESKTOP WINDING ROAD MAP (md+) — Flush Alignment  */}
        {/* ========================================================= */}
        <div
          ref={mapRef}
          className="relative hidden md:block w-full rounded-4xl border border-line bg-surface/75 px-8 py-8 lg:px-12 lg:py-10"
        >
          <div className="relative w-full" style={{ aspectRatio: "1000 / 600" }}>
            {/* Winding Road SVG */}
            <svg
              viewBox="0 0 1000 720"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Road Base Track */}
              <path
                d={DESKTOP_ROAD_PATH}
                stroke="var(--canvas)"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Subtle Dashed Lane Markings */}
              <path
                d={DESKTOP_ROAD_PATH}
                stroke="var(--line)"
                strokeWidth="1.5"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              {/* Scroll-Lit Active Road */}
              <motion.path
                d={DESKTOP_ROAD_PATH}
                stroke="var(--primary)"
                strokeWidth="6"
                strokeLinecap="round"
                style={{
                  pathLength: reduced ? 1 : roadPathLength,
                }}
              />
            </svg>

            {/* 11 Milestone Nodes Positioned Along the Winding Road */}
            {ROAD_STEPS.map((step, idx) => {
              const isLit = reduced || progressVal >= step.threshold - 0.03;
              const isCurrent = idx === activeIdx;

              const labelPosClass =
                step.align === "top"
                  ? "bottom-12 left-1/2 -translate-x-1/2 text-center"
                  : step.align === "bottom"
                    ? "top-12 left-1/2 -translate-x-1/2 text-center"
                    : step.align === "right"
                      ? "left-12 top-1/2 -translate-y-1/2 text-left"
                      : "right-12 top-1/2 -translate-y-1/2 text-right";

              return (
                <div
                  key={step.n}
                  onMouseEnter={() => setActiveIdx(idx)}
                  style={{
                    left: `${step.xPct}%`,
                    top: `${step.yPct}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  {/* Node Circle */}
                  <div
                    className={`relative grid h-9 w-9 lg:h-10 lg:w-10 place-items-center rounded-full border-2 font-bricolage text-[11px] lg:text-xs font-bold transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "scale-110 border-primary bg-accent text-primary"
                        : isLit
                          ? "border-primary bg-primary text-accent"
                          : "border-line bg-surface text-muted"
                    }`}
                  >
                    {isCurrent && !reduced && (
                      <span className="absolute -inset-1.5 rounded-full border border-primary/35 animate-ping" />
                    )}
                    {step.n}
                  </div>

                  {/* Clean Pill Label (Never overlaps road) */}
                  <div
                    className={`pointer-events-none absolute w-40 lg:w-44 transition-all duration-300 ${labelPosClass} ${
                      isLit ? "opacity-100 translate-y-0" : "opacity-45 translate-y-1"
                    }`}
                  >
                    <p
                      className={`font-bricolage text-xs lg:text-sm font-semibold leading-tight ${
                        isCurrent ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium leading-snug text-muted">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE SCROLL-LIT ORGANIC WINDING ROAD MAP (< md)         */}
        {/* ========================================================= */}
        <div
          ref={mobileMapRef}
          className="relative block md:hidden rounded-3xl border border-line bg-surface/75 px-3 py-8"
        >
          <div className="relative w-full" style={{ aspectRatio: "360 / 620" }}>
            <svg
              viewBox="0 0 360 620"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d={MOBILE_ROAD_PATH}
                stroke="var(--canvas)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={MOBILE_ROAD_PATH}
                stroke="var(--line)"
                strokeWidth="1.2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
              <motion.path
                d={MOBILE_ROAD_PATH}
                stroke="var(--primary)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{
                  pathLength: reduced ? 1 : mobileRoadPathLength,
                }}
              />
            </svg>

            {ROAD_STEPS.map((step, idx) => {
              const isLit = reduced || mobileProgressVal >= step.threshold - 0.03;
              const isCurrent = idx === mobileActiveIdx;

              const mLabelPosClass =
                step.mAlign === "top"
                  ? "bottom-8 left-1/2 -translate-x-1/2 text-center"
                  : step.mAlign === "bottom"
                    ? "top-8 left-1/2 -translate-x-1/2 text-center"
                    : step.mAlign === "right"
                      ? "left-8 top-1/2 -translate-y-1/2 text-left"
                      : "right-8 top-1/2 -translate-y-1/2 text-right";

              return (
                <div
                  key={step.n}
                  style={{ left: `${step.mXPct}%`, top: `${step.mYPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div
                    className={`relative grid h-6 w-6 place-items-center rounded-full border-[1.5px] font-bricolage text-[9px] font-bold transition-all duration-300 ${
                      isCurrent
                        ? "scale-115 border-primary bg-accent text-primary"
                        : isLit
                          ? "border-primary bg-primary text-accent"
                          : "border-line bg-surface text-muted"
                    }`}
                  >
                    {isCurrent && !reduced && (
                      <span className="absolute -inset-1 rounded-full border border-primary/35 animate-ping" />
                    )}
                    {step.n}
                  </div>

                  <div
                    className={`pointer-events-none absolute w-24 transition-all duration-300 ${mLabelPosClass} ${
                      isLit ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    <p
                      className={`font-bricolage text-[10px] font-semibold leading-tight ${
                        isCurrent ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
              );
            })}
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
