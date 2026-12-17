"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { MOTION } from "@/app/lib/motion";

const COMPARISON_ROWS = [
  {
    num: "01",
    dimension: "Cost Reduction",
    inHouse: {
      value: "Full local overhead",
      note: "Salary, bonuses, health benefits, and 401(k) contributions.",
    },
    offshore: {
      value: "Up to 71% savings",
      note: "No office or benefits costs per added FTE.",
    },
  },
  {
    num: "02",
    dimension: "Skilled Personnel",
    inHouse: {
      value: "Months to recruit",
      note: "Long hiring cycles and steep logistics training curves.",
    },
    offshore: {
      value: "Industry experts only",
      note: "200+ vetted freight specialists ready from day one.",
    },
  },
  {
    num: "03",
    dimension: "Seamless Transition",
    inHouse: {
      value: "Single local shift",
      note: "Limited to office hours with overnight handover gaps.",
    },
    offshore: {
      value: "24/7 coverage",
      note: "Your team works in your systems, on your schedule.",
    },
  },
  {
    num: "04",
    dimension: "Range of Services",
    inHouse: {
      value: "Siloed teams",
      note: "Separate vendors for freight, finance, HR & marketing.",
    },
    offshore: {
      value: "All under one roof",
      note: "Freight, BPO, engineering, and creative services.",
    },
  },
  {
    num: "05",
    dimension: "Scalable Solutions",
    inHouse: {
      value: "Fixed headcount",
      note: "Slow approvals when shipment volumes surge.",
    },
    offshore: {
      value: "Expand as you grow",
      note: "Add FTEs smoothly based on expansion or peak demand.",
    },
  },
];

export function WhyUs() {
  const reduced = Boolean(useReducedMotion());
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-20 text-foreground sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[78rem] space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted">
              Why Us • Not Just Another BPO
            </p>
            <h2 className="font-bricolage text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[0.98] tracking-tighter text-foreground">
              What does the next shift cost?
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base font-medium leading-relaxed text-muted">
            A second shift costs more than the salaries on your payroll.
            Compare recruitment, training, and overnight coverage for an
            in-house team and a dedicated NexG desk.
          </p>
        </div>

        {/* ========================================================= */}
        {/* DESKTOP LEDGER (Zero Shadows, Crisp High-Contrast Focal)  */}
        {/* ========================================================= */}
        <div className="hidden lg:block overflow-hidden rounded-[2rem] border border-line bg-surface">
          {/* Column Header Row */}
          <div className="grid grid-cols-[15.5rem_1fr_1.15fr] border-b border-line">
            <div className="flex items-center px-8 py-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
                Capability
              </span>
            </div>
            <div className="flex items-center border-l border-line px-8 py-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
                Hiring In-House
              </span>
            </div>
            <div className="flex items-center justify-between bg-primary px-8 py-6 text-background">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-widest text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Dedicated Offshore Pod
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-background/85">
                Recommended
              </span>
            </div>
          </div>

          {/* Data Rows */}
          <div>
            {COMPARISON_ROWS.map((row, index) => {
              const isHovered = hoveredRow === index;
              return (
                <motion.div
                  key={row.num}
                  onMouseEnter={() => setHoveredRow(index)}
                  onMouseLeave={() => setHoveredRow(null)}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: MOTION.signature.framer,
                  }}
                  className="grid grid-cols-[15.5rem_1fr_1.15fr] border-b border-line last:border-b-0"
                >
                  {/* Dimension Label */}
                  <div
                    className={`flex flex-col justify-center px-8 py-7 transition-colors duration-300 ${
                      isHovered ? "bg-canvas/60" : "bg-surface"
                    }`}
                  >
                    <span className="font-bricolage text-xs font-bold tracking-widest text-primary/70">
                      {row.num}
                    </span>
                    <span className="mt-1 font-bricolage text-lg font-semibold text-foreground">
                      {row.dimension}
                    </span>
                  </div>

                  {/* In-House (Readable Muted Track) */}
                  <div
                    className={`flex flex-col justify-center border-l border-line px-8 py-7 transition-colors duration-300 ${
                      isHovered ? "bg-canvas/60" : "bg-surface"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <X
                        className="h-4 w-4 shrink-0 text-muted/70"
                        strokeWidth={2.5}
                      />
                      <span className="font-bricolage text-xl font-semibold tracking-tight text-foreground/65">
                        {row.inHouse.value}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-6.5 text-sm font-medium leading-relaxed text-muted">
                      {row.inHouse.note}
                    </p>
                  </div>

                  {/* Dedicated Offshore Pod (High-Contrast Primary Focal Track) */}
                  <div
                    className={`flex flex-col justify-center border-t border-white/10 px-8 py-7 text-background transition-colors duration-300 ${
                      index === 0 ? "border-t-0" : ""
                    } ${isHovered ? "bg-primary-hover" : "bg-primary"}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-primary">
                        <Check className="h-3 w-3" strokeWidth={3.2} />
                      </span>
                      <span className="font-bricolage text-xl xl:text-2xl font-bold tracking-tight text-background">
                        {row.offshore.value}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-7.5 text-sm font-medium leading-relaxed text-background/80">
                      {row.offshore.note}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE COMPARISON CARDS (Compact & High-Contrast)         */}
        {/* ========================================================= */}
        <div className="flex flex-col gap-4 lg:hidden">
          {COMPARISON_ROWS.map((row, index) => (
            <motion.div
              key={row.num}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.05,
                ease: MOTION.signature.framer,
              }}
              className="overflow-hidden rounded-2xl border border-line bg-surface"
            >
              {/* Dimension Header */}
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="font-bricolage text-sm font-semibold text-foreground">
                  {row.dimension}
                </span>
                <span className="font-bricolage text-xs font-bold tracking-widest text-muted">
                  {row.num}
                </span>
              </div>

              {/* In-House */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <X className="h-3.5 w-3.5 text-muted/70" strokeWidth={2.5} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
                    Hiring In-House
                  </span>
                </div>
                <p className="mt-1 font-bricolage text-lg font-semibold text-foreground/70">
                  {row.inHouse.value}
                </p>
                <p className="mt-0.5 text-xs font-medium leading-relaxed text-muted">
                  {row.inHouse.note}
                </p>
              </div>

              {/* Offshore Pod */}
              <div className="bg-primary px-5 py-4 text-background">
                <div className="flex items-center gap-2">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent text-primary">
                    <Check className="h-2.5 w-2.5" strokeWidth={3.2} />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                    Dedicated Offshore Pod
                  </span>
                </div>
                <p className="mt-1 font-bricolage text-lg font-bold text-background">
                  {row.offshore.value}
                </p>
                <p className="mt-0.5 text-xs font-medium leading-relaxed text-background/80">
                  {row.offshore.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
