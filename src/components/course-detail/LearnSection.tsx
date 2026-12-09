import { Reveal } from "@/components/Reveal";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function LearnSection({ learn }: { learn: CourseDetailContent["learn"] }) {
  return (
    <DetailSection id="learn" heading={learn}>
      <ol className="grid gap-px overflow-hidden rounded-[8px] border border-line bg-line @xl:grid-cols-2">
        {learn.items.map((item, index) => (
          <li
            key={item.tag}
            className={`bg-white ${
              index === learn.items.length - 1 && learn.items.length % 2 === 1 ? "@xl:col-span-2" : ""
            }`}
          >
            <Reveal delayMs={(index % 2) * 90} className="h-full">
              <div className="group relative flex h-full gap-4 p-5 transition-colors duration-300 hover:bg-ivory sm:p-6">
                <span
                  aria-hidden
                  className="font-heading text-sm font-semibold tabular-nums text-gold transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/45">
                    {item.tag}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink">{item.body}</p>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100"
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </DetailSection>
  );
}
