"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { content } from "@/data/content";

function TestimonialCard({
  quote,
  name,
  role,
  company,
  program,
  className = "",
}: (typeof content.testimonials.items)[number] & { className?: string }) {
  return (
    <article
      className={`flex h-full flex-col border border-line bg-white p-5 sm:p-6 md:p-7 ${className}`.trim()}
    >
      <span
        aria-hidden
        className="font-heading text-4xl leading-none text-gold sm:text-5xl"
      >
        “
      </span>
      <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink sm:text-base">
        {quote}
      </blockquote>
      <div className="mt-5 border-t border-line pt-4 sm:mt-6">
        <p className="font-heading text-base font-semibold text-ink">{name}</p>
        <p className="mt-1 text-sm text-ink/55">
          {role} · {company}
        </p>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-gold-dark">
          {program}
        </p>
      </div>
    </article>
  );
}

export function Testimonials() {
  const { testimonials } = content;
  const items = testimonials.items;
  const loop = [...items, ...items];
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    const frame = requestAnimationFrame(sync);
    media.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      className="overflow-x-clip bg-ivory py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="testimonials-heading"
    >
      <Container>
        <Reveal>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {testimonials.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl"
            >
              {testimonials.title}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
            <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base lg:text-lg">
              {testimonials.description}
            </p>
          </div>
        </Reveal>
      </Container>

      {reduceMotion ? (
        <Container className="mt-8 sm:mt-10 lg:mt-12">
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <li key={item.name}>
                <TestimonialCard {...item} />
              </li>
            ))}
          </ul>
        </Container>
      ) : (
        <div className="relative mt-8 sm:mt-10 lg:mt-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-ivory to-transparent sm:w-16 md:w-24"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-ivory to-transparent sm:w-16 md:w-24"
          />

          <div
            className="flex w-max gap-4 px-4 animate-testimonials-marquee sm:gap-5 sm:px-6"
            aria-label="Scrolling testimonials"
          >
            {loop.map((item, index) => (
              <TestimonialCard
                key={`${item.name}-${index}`}
                {...item}
                className="w-[min(85vw,360px)] shrink-0 sm:w-[380px]"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
