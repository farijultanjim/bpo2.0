"use client";

import { CONTACT_EMAIL } from "@/app/lib/company-contact";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How soon can we get started?",
    answer:
      "We respond within 24 hours. For freight and BPO teams, we review your workflows and agree on a launch date. For engineering and creative projects, we agree on milestones first.",
  },
  {
    question: "What should I prepare before contacting you?",
    answer:
      "Describe the work, the systems you use, and your timeline. For ongoing support, include the hours you need covered. For project work, tell us what you want to build or launch.",
  },
  {
    question: "Do your teams work inside our own systems?",
    answer:
      "Yes. Our specialists operate directly inside your TMS, WMS, or ERP—including CargoWise, Magaya, Descartes, SAP, and proprietary portals—via secure VPN or VDI.",
  },
  {
    question: "Do you sign NDAs and follow security standards?",
    answer:
      "Yes. We sign mutual NDAs before any process shadowing begins" + /* " and operate under ISO/IEC 27001:2022 certified information security controls" + */ ".",
  },
  {
    question: "Can we start small and scale FTEs over time?",
    answer:
      "Absolutely. Many partners begin with a 1–2 specialist pilot pod and expand cleanly as shipment volumes grow.",
  },
];

interface ContactFAQDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactFAQDrawer({
  isOpen,
  onClose,
}: ContactFAQDrawerProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 cursor-pointer bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel — Clean surface slide-over from left */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-hidden border-r border-line bg-surface text-foreground"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-primary">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bricolage text-xl font-bold text-foreground">
                    Frequently Asked Questions
                  </h3>
                  <p className="text-xs font-medium text-muted">
                    Everything you need to know before starting
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close FAQ drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-canvas text-foreground transition-colors hover:bg-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 space-y-3.5 overflow-y-auto p-6 sm:p-8">
              {faqs.map((faq, index) => {
                const isExpanded = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-line bg-background transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-canvas/60"
                    >
                      <span className="font-bricolage text-sm sm:text-base font-semibold text-foreground">
                        {faq.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-primary">
                        {isExpanded ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <div className="border-t border-line px-5 pt-3 pb-5 text-sm font-medium leading-relaxed text-muted">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-line bg-background p-6 text-xs text-muted">
              <span>Have more questions?</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
