"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MOTION } from "@/app/lib/motion";

type Question = { question: string; answer: string };

export function FaqAccordion({
  questions,
  className = "",
  defaultOpenIndex = 0,
}: {
  questions: readonly Question[];
  className?: string;
  defaultOpenIndex?: number;
}) {
  const instanceId = useId();
  const [openItem, setOpenItem] = useState(defaultOpenIndex);

  return (
    <div data-faq-list data-skip-text-reveal className={`border-t border-foreground ${className}`}>
      {questions.map(({ question, answer }, index) => {
        const isOpen = openItem === index;
        const panelId = `${instanceId}-panel-${index}`;
        const buttonId = `${instanceId}-button-${index}`;
        const Icon = isOpen ? Minus : Plus;

        return (
          <article data-faq-item key={question} className="border-b border-foreground/20">
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpenItem(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group flex w-full cursor-pointer items-start justify-between gap-4 py-7 text-left sm:gap-8 sm:py-9"
            >
              <span className="flex gap-5 sm:gap-8">
                <span aria-hidden="true" className="pt-1 text-xs font-extrabold tracking-widest text-foreground/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="max-w-2xl font-bricolage text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{question}</span>
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-foreground/25 ease-(--ease-micro) group-hover:bg-primary group-hover:text-background motion-safe:transition-colors motion-safe:duration-500">
                <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-none ease-(--ease-micro) motion-safe:transition-[grid-template-rows] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              style={{ transitionDuration: `${MOTION.duration.accordion}s` }}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-8 pl-10 pr-5 text-sm font-medium leading-relaxed text-foreground/70 sm:pb-10 sm:pl-16 sm:pr-16 sm:text-base">{answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
