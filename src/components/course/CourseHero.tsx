import Image from "next/image";
import { CalendarDays, Monitor } from "lucide-react";
import type { CourseContent } from "@/data/courses";
import { getCourseHero } from "@/data/course-hero-defaults";
import { CoursePrice } from "@/components/course/CoursePrice";
import { BenefitIcon, ValuePropIcon } from "@/components/course/HeroIcons";

type CourseHeroProps = {
  course: CourseContent;
};

export function CourseHero({ course }: CourseHeroProps) {
  const hero = getCourseHero(course);

  return (
    <section
      className="relative overflow-hidden bg-white"
      aria-labelledby="course-hero-heading"
    >
      {/* Desktop photo — full right half, soft fade into copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[28%] right-0 z-0 hidden lg:block"
      >
        <Image
          src={hero.image.src}
          alt=""
          fill
          priority
          unoptimized
          sizes="72vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-white from-15% via-white/70 to-transparent" />
      </div>

      {/* Desktop benefits panel */}
      <aside
        className="absolute inset-y-0 right-0 z-[2] hidden w-[26rem] flex-col justify-center bg-black xl:w-[28rem] lg:flex"
        style={{
          clipPath: "polygon(4.5rem 0, 100% 0, 100% 100%, 0 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[4.5rem] w-[2px] -translate-x-px bg-gold-gradient"
          style={{ transform: "skewX(-11deg)", transformOrigin: "top" }}
        />

        <div className="relative pl-[5.75rem] pr-8 xl:pr-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
            Why this course
          </p>
          <ul className="mt-6 space-y-5">
            {hero.benefits.map((benefit) => (
              <li key={benefit.title} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/55 text-gold">
                  <BenefitIcon name={benefit.icon} className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="font-heading text-[13px] font-semibold leading-snug text-gold">
                    {benefit.title}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-white/55">
                    {benefit.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Copy column */}
      <div className="relative z-10 lg:min-h-[580px] xl:min-h-[620px]">
        <div className="flex h-full flex-col justify-center px-5 pt-10 sm:px-8 sm:pt-12 lg:w-[min(40%,28rem)] lg:px-10 lg:pb-28 lg:pt-12 xl:w-[min(38%,30rem)] xl:px-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold sm:text-xs">
            {course.eyebrow}
          </p>

          <h1
            id="course-hero-heading"
            className="mt-3 font-heading text-[1.85rem] font-bold leading-[1.12] text-ink sm:mt-3.5 sm:text-4xl lg:text-[2.35rem] xl:text-[2.55rem]"
          >
            {course.title}
          </h1>

          <p className="mt-3.5 font-heading text-base font-semibold leading-snug text-ink sm:mt-4 sm:text-lg">
            {course.heroHeadline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink/60 sm:text-[15px]">
            {course.heroSubline}
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-3">
            {hero.valueProps.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border border-gold/45 bg-[#F7F1E3] text-gold-dark">
                  <ValuePropIcon name={item.icon} className="h-4 w-4" />
                </span>
                <span className="pt-1 text-[12px] font-medium leading-snug text-ink/75">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <CoursePrice slug={course.slug} />

        </div>

        {/* Meta bar — in-flow on mobile; flush bottom into photo on desktop */}
        <div className="relative z-[3] mt-8 px-5 pb-10 sm:px-8 sm:pb-12 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:px-10 lg:pb-0 xl:px-14">
          <div
            className="bg-black text-white shadow-[4px_0_24px_rgba(0,0,0,0.12)]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 96% 100%, 0 100%)",
            }}
          >
            <div className="flex flex-col gap-3 px-4 py-3.5 pr-10 sm:flex-row sm:items-center sm:gap-0 sm:px-5 sm:py-4 sm:pr-12">
              <p className="flex items-center gap-2.5 text-[12px] leading-snug sm:text-[13px]">
                <CalendarDays
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-gold"
                />
                <span className="whitespace-nowrap">{hero.durationLabel}</span>
              </p>
              <span
                aria-hidden
                className="mx-4 hidden h-7 w-px bg-gold/45 sm:block"
              />
              <p className="flex items-center gap-2.5 text-[12px] leading-snug sm:text-[13px]">
                <Monitor aria-hidden className="h-4 w-4 shrink-0 text-gold" />
                <span>{hero.deliveryLabel}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet photo */}
      <div className="relative aspect-[16/10] w-full lg:hidden">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white to-transparent"
        />
      </div>

      {/* Mobile / tablet benefits */}
      <aside className="bg-black px-5 py-10 text-white sm:px-8 sm:py-12 lg:hidden">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
          Why this course
        </p>
        <ul className="mt-6 space-y-5">
          {hero.benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/55 text-gold">
                <BenefitIcon name={benefit.icon} className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-gold">
                  {benefit.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/55">
                  {benefit.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
