import { Reveal } from "@/components/Reveal";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function FeaturesSection({ features }: { features: CourseDetailContent["features"] }) {
  return (
    <DetailSection id="features" heading={features}>
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-line bg-line @md:grid-cols-2 @3xl:grid-cols-4">
        {features.items.map((item, index) => (
          <li key={item.title} className="bg-white">
            <Reveal delayMs={(index % 4) * 70} variant="fade" className="h-full">
              <div className="group h-full p-5 transition-colors duration-300 hover:bg-ivory">
                {item.icon ? (
                  <span className="text-gold transition-transform duration-300 group-hover:scale-110 inline-flex">
                    <DetailIcon name={item.icon} className="h-5 w-5" />
                  </span>
                ) : null}
                <h3 className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50">
                  {item.title}
                </h3>
                <p className="mt-1 font-heading text-sm font-semibold leading-snug text-ink">
                  {item.body}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
