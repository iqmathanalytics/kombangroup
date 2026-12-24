"use client";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { content, type StatItem } from "@/data/content";
import { useCountUp } from "@/hooks/useCountUp";

function formatStatValue(value: number, suffix: string) {
  return `${value.toLocaleString("en-US")}${suffix}`;
}

function StatCell({
  stat,
  index,
  total,
}: {
  stat: StatItem;
  index: number;
  total: number;
}) {
  const { ref, value } = useCountUp<HTMLParagraphElement>({
    end: stat.numericValue,
  });

  return (
    <li
      className={`relative flex min-w-0 flex-col items-start px-1 py-2 sm:px-4 lg:px-6 ${
        index < total - 1
          ? "lg:after:absolute lg:after:right-0 lg:after:top-3 lg:after:bottom-3 lg:after:w-px lg:after:bg-line"
          : ""
      }`}
    >
      <p
        ref={ref}
        className="font-heading text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-[2.35rem] xl:text-5xl"
      >
        {formatStatValue(value, stat.suffix)}
      </p>
      <div aria-hidden className="mt-4 h-0.5 w-10 bg-gold-gradient sm:w-12" />
      <p className="mt-3 max-w-[12rem] text-xs font-medium uppercase tracking-[0.14em] text-ink/55 sm:text-sm">
        {stat.label}
      </p>
    </li>
  );
}

export function Stats() {
  const { stats, statsSection } = content;

  return (
    <section
      className="border-y border-line bg-white py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="stats-heading"
    >
      <Container>
        <Reveal>
          <div className="mb-8 sm:mb-10 md:mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {statsSection.eyebrow}
            </p>
            <h2
              id="stats-heading"
              className="mt-3 font-heading text-xl font-bold text-ink sm:text-2xl md:text-3xl"
            >
              {statsSection.title}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient" />
            <p className="mt-5 text-sm leading-relaxed text-ink/65 sm:text-base">
              {statsSection.description}
            </p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-5 lg:gap-0">
          {stats.map((stat, index) => (
            <StatCell
              key={stat.label}
              stat={stat}
              index={index}
              total={stats.length}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
