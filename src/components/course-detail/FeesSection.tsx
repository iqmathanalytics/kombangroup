"use client";

import { Check } from "lucide-react";
import { MoneyText } from "@/components/MoneyText";
import { Reveal } from "@/components/Reveal";
import { useCourseRegister } from "@/components/course-detail/CourseRegisterProvider";
import { DetailSection } from "@/components/course-detail/DetailSection";
import { RegisterButton } from "@/components/course-detail/RegisterButton";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function FeesSection({ fees }: { fees: CourseDetailContent["fees"] }) {
  const { pricing } = useCourseRegister();

  return (
    <DetailSection id="fees" heading={fees}>
      <Reveal>
        <div className="relative grid overflow-hidden rounded-[8px] bg-black text-white @2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div aria-hidden className="detail-hero-grid absolute inset-0 opacity-50" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gold-gradient" />
          <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-9">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                {fees.priceLabel}
              </p>
              {pricing ? (
                <p className="detail-price mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <MoneyText className="text-gold-gradient font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                    {pricing.amountLabel}
                  </MoneyText>
                  <span className="text-sm text-white/55">{fees.taxNote}</span>
                </p>
              ) : (
                <p className="mt-3 text-base text-white/75">{fees.priceFallback}</p>
              )}
            </div>
            <RegisterButton label={fees.ctaLabel} tone="gold" className="self-start" />
          </div>
          <div className="relative border-t border-white/10 p-7 sm:p-9 @2xl:border-l @2xl:border-t-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
              {fees.includesLabel}
            </p>
            <ul className="mt-5 space-y-3.5">
              {fees.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-light">
                    <Check aria-hidden className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </DetailSection>
  );
}
