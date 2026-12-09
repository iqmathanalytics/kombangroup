import Image from "next/image";
import { Star } from "lucide-react";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { RegisterButton } from "@/components/course-detail/RegisterButton";
import type { CourseDetailContent } from "@/data/course-pages/types";
import type { GoogleReviewSummary } from "@/data/google-reviews";

type DetailHeroProps = {
  id: string;
  hero: CourseDetailContent["hero"];
  rating: GoogleReviewSummary;
  reviewsId: string;
  className?: string;
};

/** Full-bleed black band; must sit in the same grid row as the hero copy. */
export function DetailHeroBackdrop({
  image,
  className = "",
}: {
  image?: { src: string; alt: string };
  className?: string;
}) {
  return (
    <div aria-hidden className={`relative isolate overflow-hidden bg-black ${className}`}>
      {image ? (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="detail-hero-image -z-10 object-cover object-right opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.94)_40%,rgba(10,10,10,0.72)_70%,rgba(10,10,10,0.6)_100%)]" />
        </>
      ) : null}
      <div className="detail-hero-grid absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold-gradient opacity-70" />
    </div>
  );
}

export function DetailHero({
  id,
  hero,
  rating,
  reviewsId,
  className = "",
}: DetailHeroProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative min-w-0 pb-14 pt-8 text-white sm:pt-10 lg:pb-20 ${className}`}
    >
      <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.22em] text-gold sm:text-xs">
        {hero.eyebrow}
      </p>
      <h1
        id={`${id}-title`}
        className="animate-fade-up mt-4 max-w-3xl font-heading text-[2rem] font-bold leading-[1.1] text-white sm:text-5xl xl:text-[3.4rem]"
      >
        {hero.title}
      </h1>
      <div aria-hidden className="detail-hero-line mt-6 h-0.5 w-20 bg-gold-gradient" />
      <p className="animate-fade-up-delayed mt-6 max-w-2xl font-heading text-lg font-medium text-white/90 sm:text-xl">
        {hero.headline}
      </p>
      <p className="animate-fade-up-delayed mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
        {hero.lead}
      </p>

      <ul className="mt-8 grid max-w-2xl gap-2.5 sm:grid-cols-2">
        {hero.facts.map((fact, index) => (
          <li
            key={fact.label}
            className="detail-chip flex items-center gap-3 rounded-[6px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white/80"
            style={{ animationDelay: `${260 + index * 90}ms` }}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-gold/30 text-gold-light">
              <DetailIcon name={fact.icon} className="h-3.5 w-3.5" />
            </span>
            {fact.label}
          </li>
        ))}
      </ul>

      <a
        href={`#${reviewsId}`}
        className="detail-shine animate-fade-up-delayed group relative mt-8 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 overflow-hidden rounded-[6px] border border-gold/25 bg-white/[0.04] px-3.5 py-2 transition-colors duration-300 hover:border-gold/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="flex items-center gap-0.5" aria-hidden>
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className="detail-star h-3.5 w-3.5 fill-gold-light text-gold-light"
              style={{ animationDelay: `${600 + index * 90}ms` }}
            />
          ))}
        </span>
        <span className="font-heading text-sm font-semibold text-white">
          {rating.ratingLabel}
        </span>
        <span aria-hidden className="h-3.5 w-px bg-white/20" />
        <span className="text-[13px] text-white/75">{rating.reviewCountLabel}</span>
      </a>

      <div className="animate-fade-up-delayed mt-5 flex flex-wrap gap-3">
        <RegisterButton label={hero.primaryCtaLabel} tone="gold" />
        <a
          href={hero.secondaryCta.href}
          className="inline-flex h-12 items-center justify-center rounded-[6px] border border-white/25 px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {hero.secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
