import { Reveal } from "@/components/Reveal";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function OverviewSection({ overview }: { overview: CourseDetailContent["overview"] }) {
  return (
    <DetailSection id="overview" heading={overview}>
      <div className="max-w-4xl">
        <Reveal>
          <p className="border-l-2 border-gold pl-5 font-heading text-lg font-medium leading-relaxed text-ink @2xl:text-xl">
            {overview.highlight}
          </p>
        </Reveal>
        <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-ink/70">
          {overview.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 32)} delayMs={index * 90}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </DetailSection>
  );
}
