"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { MoneyText } from "@/components/MoneyText";
import { Reveal } from "@/components/Reveal";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function FaqSection({ faq }: { faq: CourseDetailContent["faq"] }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <DetailSection id="faq" heading={faq}>
      <div className="divide-y divide-line rounded-[8px] border border-line bg-white">
        {faq.items.map((item, index) => {
          const open = index === openIndex;
          const buttonId = `${baseId}-q-${index}`;
          const panelId = `${baseId}-a-${index}`;
          return (
            <Reveal key={item.question} delayMs={Math.min(index, 4) * 60} variant="fade">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-ivory/60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold sm:px-6 sm:py-5"
                >
                  <span
                    className={`font-heading text-[15px] font-semibold transition-colors duration-200 ${
                      open ? "text-gold-dark" : "text-ink"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border transition-[transform,background-color,border-color,color] duration-300 ${
                      open
                        ? "rotate-45 border-black bg-black text-gold-light"
                        : "border-line text-ink/60 group-hover:border-gold"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <MoneyText
                    as="p"
                    className="px-5 pb-5 text-sm leading-relaxed text-ink/70 sm:px-6"
                  >
                    {item.answer}
                  </MoneyText>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </DetailSection>
  );
}
