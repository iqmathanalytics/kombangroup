"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";
import type { GoogleReview, GoogleReviewSummary } from "@/data/google-reviews";

const AUTOPLAY_MS = 3500;

type ReviewsSectionProps = {
  heading: CourseDetailContent["reviews"];
  summary: GoogleReviewSummary;
  reviews: GoogleReview[];
};

function formatMonth(date: string) {
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" }).format(
    new Date(`${date}T00:00:00`),
  );
}

function Stars({ count, className = "h-3.5 w-3.5" }: { count: number; className?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`${className} ${index < count ? "fill-gold text-gold" : "text-line"}`}
        />
      ))}
    </span>
  );
}

export function ReviewsSection({ heading, summary, reviews }: ReviewsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const total = reviews.length;

  const goTo = useCallback(
    (index: number) => {
      setActive((index + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.35,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = !paused && !hovering && inView && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, goTo, playing]);

  return (
    <DetailSection id="reviews" heading={heading}>
      <div
        ref={sectionRef}
        className="relative"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovering(false);
        }}
      >
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-[6px] border border-line bg-white px-3 py-1.5">
                <Stars count={Math.round(summary.rating)} className="h-3.5 w-3.5" />
                <span className="font-heading text-sm font-semibold text-ink">{summary.ratingLabel}</span>
                <span className="text-xs text-ink/50">{summary.reviewCountLabel}</span>
              </span>
              <a
                href={summary.allReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-xs font-medium text-ink/55 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {summary.allReviewsLabel}
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label={heading.prevLabel}
                className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-line bg-white text-ink transition-[border-color,color,transform] duration-200 hover:border-gold hover:text-gold-dark active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ChevronLeft aria-hidden className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label={heading.nextLabel}
                className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-line bg-white text-ink transition-[border-color,color,transform] duration-200 hover:border-gold hover:text-gold-dark active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ChevronRight aria-hidden className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((currentPaused) => !currentPaused)}
                aria-label={paused ? heading.playLabel : heading.pauseLabel}
                aria-pressed={paused}
                className="flex h-10 w-10 items-center justify-center rounded-[6px] text-ink/45 transition-colors duration-200 hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {paused ? <Play aria-hidden className="h-4 w-4" /> : <Pause aria-hidden className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </Reveal>

        <div
          aria-roledescription="carousel"
          aria-label={heading.title}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              goTo(active + 1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(active - 1);
            }
          }}
          className="relative overflow-hidden outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-12" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-12" />

          <ul
            className="detail-review-track flex items-stretch py-2"
            style={{ ["--active" as string]: active }}
          >
            {reviews.map((review, index) => {
              const offset = index - active;
              const isActive = offset === 0;
              const isNear = Math.abs(offset) === 1;
              return (
                <li
                  key={`${review.date}-${index}`}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${total}`}
                  aria-hidden={!isActive}
                  className={`detail-review-card shrink-0 ${
                    isActive ? "is-active" : isNear ? "is-near" : "is-far"
                  }`}
                >
                  <article
                    className={`relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[8px] border bg-white p-6 sm:min-h-[19rem] sm:p-8 ${
                      isActive
                        ? "border-gold/55 shadow-[0_22px_48px_-20px_rgba(138,106,31,0.42)]"
                        : "border-line"
                    }`}
                  >
                    <Quote
                      aria-hidden
                      className={`absolute right-6 top-6 h-11 w-11 transition-colors duration-500 ${
                        isActive ? "text-gold/20" : "text-line"
                      }`}
                    />
                    <Stars count={review.rating} />
                    {isActive ? <p className="sr-only">{review.rating} / 5</p> : null}
                    <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/75 sm:text-base">
                      “{review.body}”
                    </blockquote>
                    <footer className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black font-heading text-xs font-semibold text-gold-light"
                      >
                        {review.course.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {summary.reviewerLabel} · {review.course}
                        </p>
                        <p className="text-xs text-ink/50">
                          {summary.sourceLabel} · {formatMonth(review.date)}
                        </p>
                      </div>
                    </footer>
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold-gradient transition-transform duration-700 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-5">
          <div aria-hidden className="h-0.5 overflow-hidden rounded-full bg-line">
            <div
              key={`${active}-${playing}`}
              className={`h-full origin-left bg-gold-gradient ${playing ? "detail-review-progress" : ""}`}
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                transform: playing ? undefined : `scaleX(${(active + 1) / total})`,
              }}
            />
          </div>
          <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
            {reviews.map((review, index) => (
              <button
                key={`dot-${review.date}-${index}`}
                type="button"
                tabIndex={-1}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === active ? "w-6 bg-gold" : "w-1.5 bg-line hover:bg-gold/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </DetailSection>
  );
}
