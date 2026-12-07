"use client";

import { Check } from "lucide-react";

interface ContactTrustBarProps {
  onOpenFAQ: () => void;
}

export default function ContactTrustBar({ onOpenFAQ }: ContactTrustBarProps) {
  const trustPoints = [
    "We will respond to you within 24 hours",
    "We'll sign an NDA from day one",
    "Access to 200+ logistics specialists",
  ];

  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4 py-2 text-xs sm:text-[14px]">
      {/* Checkmarks */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-9">
        {trustPoints.map((point) => (
          <div key={point} className="flex items-center gap-2.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-primary">
              <Check className="h-2.5 w-2.5 stroke-[3.5]" />
            </span>
            <span className="font-medium text-background/85">{point}</span>
          </div>
        ))}
      </div>

      {/* FAQ Trigger */}
      <div className="flex items-center gap-1.5 text-xs sm:text-[14px]">
        <span className="text-background/65">Have questions?</span>
        <button
          type="button"
          onClick={onOpenFAQ}
          className="cursor-pointer font-semibold text-accent transition-colors hover:underline"
        >
          Check our FAQ
        </button>
      </div>
    </div>
  );
}
