import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function AudienceSection({ audience }: { audience: CourseDetailContent["audience"] }) {
  return (
      <DetailSection id="audience" heading={audience}>
        <ul className="grid gap-3 @xl:grid-cols-2">
          {audience.items.map((item, index) => (
            <li key={item.label}>
              <Reveal delayMs={(index % 4) * 70} variant={index % 2 === 0 ? "left" : "right"}>
                <div className="detail-card group flex items-center gap-4 rounded-[8px] border border-line bg-white px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-line text-gold-dark transition-colors duration-300 group-hover:border-gold group-hover:bg-black group-hover:text-gold-light">
                    <DetailIcon name={item.icon} />
                  </span>
                  <span className="text-sm leading-snug text-ink">{item.label}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </DetailSection>
  );
}

export function EligibilitySection({
  eligibility,
}: {
  eligibility: CourseDetailContent["eligibility"];
}) {
  return (
      <DetailSection id="eligibility" heading={eligibility}>
        <Reveal>
          <div className="grid overflow-hidden rounded-[8px] border border-line @2xl:grid-cols-[1.1fr_1fr]">
            <p className="bg-ivory p-6 text-[15px] leading-[1.8] text-ink/75 sm:p-8">
              {eligibility.body}
            </p>
            <ul className="divide-y divide-line bg-white">
              {eligibility.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 px-6 py-4 text-sm text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black text-gold-light">
                    <Check aria-hidden className="h-3 w-3" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </DetailSection>
  );
}
