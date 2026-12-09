"use client";

import { useEffect, useState } from "react";
import { MoneyText } from "@/components/MoneyText";
import { useCourseRegister } from "@/components/course-detail/CourseRegisterProvider";
import { RegisterButton } from "@/components/course-detail/RegisterButton";

type MobileRegisterBarProps = {
  heroId: string;
  /** Hide the bar once this section reaches the viewport. */
  endId: string;
  title: string;
  label: string;
};

export function MobileRegisterBar({ heroId, endId, title, label }: MobileRegisterBarProps) {
  const { pricing } = useCourseRegister();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const end = document.getElementById(endId);
    if (!hero) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom <= 0;
      const atEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(pastHero && !atEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [endId, heroId]);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-[70] border-t border-white/10 bg-black/95 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div aria-hidden className="h-px w-full bg-gold-gradient" />
      <div className="flex items-center gap-3 py-3 pl-4 pr-[5.25rem] sm:pl-6 sm:pr-24">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-white/60">{title}</p>
          {pricing ? (
            <MoneyText
              as="p"
              className="font-heading text-sm font-semibold text-white"
            >
              {pricing.amountLabel}
            </MoneyText>
          ) : null}
        </div>
        <RegisterButton label={label} tone="gold" size="sm" className="shrink-0" />
      </div>
    </div>
  );
}
