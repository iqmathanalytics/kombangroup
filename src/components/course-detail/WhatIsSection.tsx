import { Reveal } from "@/components/Reveal";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function WhatIsSection({ whatIs }: { whatIs: CourseDetailContent["whatIs"] }) {
  return (
    <DetailSection id="what-is" heading={whatIs}>
      <Reveal>
        <figure className="relative overflow-hidden rounded-[8px] bg-black px-6 py-8 sm:px-10 sm:py-10">
          <div aria-hidden className="detail-hero-grid absolute inset-0 opacity-60" />
          <p
            aria-hidden
            className="relative flex flex-wrap items-baseline gap-x-4 gap-y-2 font-heading text-2xl font-semibold text-white/35 sm:text-4xl"
          >
            {whatIs.acronym.map((part, index) => (
              <span
                key={`${part.key}-${index}`}
                className="detail-acronym inline-flex items-baseline"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <span className="text-gold-gradient">{part.key}</span>
                {part.rest}
              </span>
            ))}
            <span className="text-gold-gradient">{whatIs.acronymSuffix}</span>
          </p>
          <figcaption className="relative mt-5 text-sm text-white/65">{whatIs.acronymCaption}</figcaption>
        </figure>
      </Reveal>

      <div className="mt-8 grid gap-4 @2xl:grid-cols-3">
        {whatIs.cards.map((card, index) => (
          <Reveal key={card.title} delayMs={index * 110}>
            <article className="detail-card group h-full rounded-[8px] border border-line bg-white p-6">
              {card.icon ? (
                <span className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-ivory text-gold-dark transition-colors duration-300 group-hover:bg-black group-hover:text-gold-light">
                  <DetailIcon name={card.icon} className="h-5 w-5" />
                </span>
              ) : null}
              <h3 className="mt-5 font-heading text-base font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{card.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </DetailSection>
  );
}
