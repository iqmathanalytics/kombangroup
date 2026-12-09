"use client";

import { useCountUp } from "@/hooks/useCountUp";

type CountStatProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  tone?: "light" | "dark";
};

export function CountStat({ value, prefix = "", suffix = "", label, tone = "light" }: CountStatProps) {
  const { ref, value: current } = useCountUp<HTMLParagraphElement>({ end: value });
  const dark = tone === "dark";
  return (
    <div>
      <p
        ref={ref}
        className={`whitespace-nowrap font-heading text-[2rem] font-bold tabular-nums tracking-tight @3xl:text-5xl ${
          dark ? "text-gold-gradient" : "text-ink"
        }`}
      >
        <span className="sr-only">
          {prefix}
          {value}
          {suffix}
        </span>
        <span aria-hidden>
          {prefix}
          {current}
          {suffix}
        </span>
      </p>
      <p className={`mt-2 text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>{label}</p>
    </div>
  );
}
