"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Plane,
  Receipt,
  Truck,
} from "lucide-react";
import { MOTION } from "@/app/lib/motion";
import {
  COUNTRY_CENTERS,
  COUNTRY_PATHS,
  WORLD_LAND_PATH,
  type HubCountryCode,
} from "@/app/lib/worldMapData";

interface MarketSlide {
  id: string;
  num: string;
  region: string;
  shortLabel: string;
  country: string;
  countryCode: HubCountryCode;
  hours: string;
  focus: string;
  summary: string;
}

const MARKET_SLIDES: MarketSlide[] = [
  {
    id: "us",
    num: "01",
    region: "United States",
    shortLabel: "US",
    country: "United States",
    countryCode: "US",
    hours: "EST · CST · PST",
    focus: "Freight Forwarders & NVOCCs",
    summary:
      "Air & ocean import/export desks, ISF filings, and CargoWise execution synced to US hours.",
  },
  {
    id: "uk",
    num: "02",
    region: "United Kingdom",
    shortLabel: "UK",
    country: "United Kingdom",
    countryCode: "GB",
    hours: "GMT / BST",
    focus: "3PLs & European Lanes",
    summary:
      "Customs documentation, live shipment visibility, and freight bill auditing in UK hours.",
  },
  {
    id: "ca",
    num: "03",
    region: "Canada",
    shortLabel: "CA",
    country: "Canada",
    countryCode: "CA",
    hours: "EST · MST · PST",
    focus: "Cross-Border & Intermodal",
    summary:
      "Load planning, carrier tendering, and POD reconciliation across Canadian corridors.",
  },
  {
    id: "au",
    num: "04",
    region: "Australia",
    shortLabel: "AU",
    country: "Australia",
    countryCode: "AU",
    hours: "AEST / AWST",
    focus: "Ocean & Port Operations",
    summary:
      "Pre-alerts, arrival notices, container tracking, and AP/AR billing in Australian hours.",
  },
  {
    id: "ae",
    num: "05",
    region: "UAE & Middle East",
    shortLabel: "UAE",
    country: "United Arab Emirates",
    countryCode: "AE",
    hours: "GST (UTC+4)",
    focus: "Control Tower & MENA Hubs",
    summary:
      "Sea-air hub coordination, exception desks, and rate quoting anchored by our Dubai hub.",
  },
];

const CORE_CAPABILITIES = [
  {
    title: "Air & Ocean Freight",
    detail: "Pre-alerts, HAWB/MBL, ISF & arrival notices",
    icon: Plane,
  },
  {
    title: "Control Tower & 24/7 CX",
    detail: "Track & trace, exceptions & key accounts",
    icon: Compass,
  },
  {
    title: "Dispatch & Trucking",
    detail: "Load planning, carrier tenders & live GPS",
    icon: Truck,
  },
  {
    title: "Finance, HR & Growth",
    detail: "AP/AR, freight bill audit & offshore staffing",
    icon: Receipt,
  },
];

function ProgressTicks({
  progress,
  total = 70,
  size = 240,
}: {
  progress: number;
  total?: number;
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2 - 2;
  const innerR = outerR - 7.5;

  return (
    <>
      {Array.from({ length: total }, (_, i) => {
        const angle = (i * 360) / total - 90;
        const rad = (angle * Math.PI) / 180;
        const x1 = cx + innerR * Math.cos(rad);
        const y1 = cy + innerR * Math.sin(rad);
        const x2 = cx + outerR * Math.cos(rad);
        const y2 = cy + outerR * Math.sin(rad);
        const isActive = i / total <= progress;

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--background)"
            strokeWidth={1.5}
            strokeLinecap="round"
            opacity={isActive ? 0.85 : 0.16}
            style={{ transition: "opacity 0.25s ease" }}
          />
        );
      })}
    </>
  );
}

export function WhatWeDo() {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tickProgress, setTickProgress] = useState(0);
  const elapsedRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);

  const activeMarket = MARKET_SLIDES[activeIdx];
  const mapCenter = COUNTRY_CENTERS[activeMarket.countryCode] ?? {
    x: 500,
    y: 250,
    scale: 2.0,
  };

  const selectMarket = useCallback((idx: number) => {
    setActiveIdx(idx);
    elapsedRef.current = 0;
    setTickProgress(0);
    lastTimeRef.current = null;
  }, []);

  const handlePrev = useCallback(() => {
    selectMarket((activeIdx - 1 + MARKET_SLIDES.length) % MARKET_SLIDES.length);
  }, [activeIdx, selectMarket]);

  const handleNext = useCallback(() => {
    selectMarket((activeIdx + 1) % MARKET_SLIDES.length);
  }, [activeIdx, selectMarket]);

  useEffect(() => {
    if (isPaused || reduced) {
      lastTimeRef.current = null;
      return;
    }

    const DURATION = 5000;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastTimeRef.current !== null) {
        elapsedRef.current += now - lastTimeRef.current;
        if (elapsedRef.current >= DURATION) {
          elapsedRef.current = 0;
          setTickProgress(0);
          setActiveIdx((prev) => (prev + 1) % MARKET_SLIDES.length);
        } else {
          setTickProgress(elapsedRef.current / DURATION);
        }
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, reduced]);

  return (
    <section className="bg-canvas px-5 py-20 text-foreground sm:px-10 sm:py-28 lg:px-20 lg:py-36 xl:px-24">
      <div className="mx-auto max-w-[76rem] space-y-12 lg:space-y-14">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted">
            What We Do • Dedicated Remote Teams
          </p>
          <h2 className="font-bricolage text-3xl sm:text-5xl font-semibold uppercase tracking-tight text-foreground">
            Real freight expertise. Delivered 24/7.
          </h2>
        </div>

        {/* ========================================================= */}
        {/* SYMMETRICAL 3-COLUMN STAGE: CARD — GLOBE — CARD           */}
        {/* ========================================================= */}
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-5">
          {/* LEFT CARD (Desktop order-1, Mobile order-3): WHAT WE DO */}
          <div className="order-3 lg:order-1 lg:col-span-4">
            <div className="flex min-h-[21rem] flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                  Core Operations
                </span>
                <h3 className="font-bricolage text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  Specialized logistics desks under one roof.
                </h3>
              </div>

              <div className="mt-5 divide-y divide-line">
                {CORE_CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={cap.title}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-canvas text-primary">
                        <Icon size={16} strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-bricolage text-sm font-semibold text-foreground">
                          {cap.title}
                        </p>
                        <p className="text-xs font-medium text-muted">
                          {cap.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTER (Desktop order-2, Mobile order-1): CAPSULE GLOBE */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative flex w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[330px] aspect-[1/1.32] flex-col items-center justify-between overflow-hidden rounded-full bg-primary px-3 py-5 sm:py-7 text-background"
            >
              <div className="z-20 text-center pointer-events-none">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-accent">
                  Active Corridor
                </p>
                <p className="text-xs font-medium text-background/80">
                  {activeMarket.country}
                </p>
              </div>

              <div className="relative my-auto flex h-[200px] w-[200px] sm:h-[245px] sm:w-[245px] lg:h-[255px] lg:w-[255px] items-center justify-center rounded-full">
                <svg
                  viewBox="0 0 240 240"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                >
                  <ProgressTicks
                    progress={tickProgress}
                    total={70}
                    size={240}
                  />
                </svg>

                <div className="flex h-[170px] w-[170px] sm:h-[210px] sm:w-[210px] lg:h-[220px] lg:w-[220px] items-center justify-center overflow-hidden rounded-full bg-primary-hover/60">
                  <motion.svg
                    className="pointer-events-none h-full w-full"
                    preserveAspectRatio="xMidYMid meet"
                    animate={{
                      viewBox: `${mapCenter.x - 250 / mapCenter.scale} ${
                        mapCenter.y - 250 / mapCenter.scale
                      } ${500 / mapCenter.scale} ${500 / mapCenter.scale}`,
                    }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
                    }
                  >
                    <path
                      d={WORLD_LAND_PATH}
                      fill="var(--background)"
                      fillOpacity={0.16}
                      stroke="var(--background)"
                      strokeOpacity={0.08}
                      strokeWidth="0.5"
                    />

                    <AnimatePresence mode="wait">
                      {COUNTRY_PATHS[activeMarket.countryCode] && (
                        <motion.path
                          key={activeMarket.countryCode}
                          d={COUNTRY_PATHS[activeMarket.countryCode]}
                          fill="var(--accent)"
                          style={{
                            filter:
                              "drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 55%, transparent))",
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.svg>
                </div>
              </div>

              <div className="z-20 text-center pointer-events-none">
                <p className="font-bricolage text-sm font-semibold text-accent">
                  {activeMarket.shortLabel}
                </p>
                <p className="text-[10px] sm:text-[11px] font-medium text-background/70">
                  {activeMarket.hours}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CARD (Desktop only): ACTIVE MARKET */}
          <div className="hidden lg:block lg:order-3 lg:col-span-4">
            <div className="flex min-h-[21rem] flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:p-7">
              {/* Compact Interactive Market Pills */}
              <div className="flex flex-wrap gap-1.5">
                {MARKET_SLIDES.map((market, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={market.id}
                      type="button"
                      onClick={() => selectMarket(idx)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-primary text-accent"
                          : "bg-canvas text-muted hover:text-foreground"
                      }`}
                    >
                      {market.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Market Readout */}
              <div className="my-auto py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMarket.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.35,
                      ease: MOTION.signature.framer,
                    }}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary">
                        <MapPin size={13} />
                        {activeMarket.hours}
                      </span>
                      <span className="font-bricolage text-xs font-bold text-muted">
                        {activeMarket.num} / 0{MARKET_SLIDES.length}
                      </span>
                    </div>

                    <h3 className="font-bricolage text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                      {activeMarket.region}
                    </h3>

                    <p className="text-xs font-bold uppercase tracking-wider text-primary/80">
                      {activeMarket.focus}
                    </p>

                    <p className="text-sm font-medium leading-relaxed text-muted">
                      {activeMarket.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center justify-between border-t border-line pt-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  24/7 Local Sync
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous market"
                    className="grid size-9 place-items-center rounded-full border border-line bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-accent cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next market"
                    className="grid size-9 place-items-center rounded-full border border-line bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-accent cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
