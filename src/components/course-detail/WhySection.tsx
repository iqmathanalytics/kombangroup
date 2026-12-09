import { Reveal } from "@/components/Reveal";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function WhySection({ why }: { why: CourseDetailContent["why"] }) {
  return (
    <DetailSection id="why" heading={why}>
      <ul className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
        {why.items.map((item, index) => (
          <li
            key={item.title}
            className={
              index === 0
                ? "@4xl:row-span-2"
                : index === why.items.length - 1 && why.items.length % 2 === 1
                  ? "@xl:col-span-2 @4xl:col-span-1"
                  : ""
            }
          >
            <Reveal delayMs={(index % 3) * 90} className="h-full">
              <article
                className={`detail-card group relative flex h-full flex-col overflow-hidden rounded-[8px] border p-6 ${
                  index === 0 ? "border-black bg-black text-white" : "border-line bg-white"
                }`}
              >
                {item.icon ? (
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-[6px] transition-transform duration-300 group-hover:-translate-y-0.5 ${
                      index === 0 ? "bg-gold-gradient text-black" : "bg-ivory text-gold-dark"
                    }`}
                  >
                    <DetailIcon name={item.icon} className="h-5 w-5" />
                  </span>
                ) : null}
                <h3
                  className={`mt-5 font-heading text-base font-semibold ${
                    index === 0 ? "text-white @4xl:mt-auto @4xl:text-xl" : "text-ink"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    index === 0 ? "text-white/65" : "text-ink/65"
                  }`}
                >
                  {item.body}
                </p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
