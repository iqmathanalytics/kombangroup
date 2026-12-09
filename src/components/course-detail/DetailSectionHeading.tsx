import { Reveal } from "@/components/Reveal";
import type { CourseDetailSectionHeading } from "@/data/course-pages/types";

type DetailSectionHeadingProps = {
  heading: CourseDetailSectionHeading;
  id: string;
  tone?: "light" | "dark";
};

export function DetailSectionHeading({
  heading,
  id,
  tone = "light",
}: DetailSectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal>
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs">
        {heading.eyebrow}
      </p>
      <h2
        id={`${id}-heading`}
        className={`mt-3 max-w-3xl font-heading text-2xl font-bold leading-tight sm:text-[1.9rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {heading.title}
      </h2>
      {heading.lead ? (
        <p
          className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${
            dark ? "text-white/60" : "text-ink/60"
          }`}
        >
          {heading.lead}
        </p>
      ) : null}
      <div aria-hidden className="detail-divider mt-5 h-0.5 w-12 bg-gold-gradient" />
    </Reveal>
  );
}
