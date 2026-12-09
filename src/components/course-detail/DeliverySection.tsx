import { Reveal } from "@/components/Reveal";
import { CountStat } from "@/components/course-detail/CountStat";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import { RegisterButton } from "@/components/course-detail/RegisterButton";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function DeliverySection({ delivery }: { delivery: CourseDetailContent["delivery"] }) {
  return (
    <DetailSection id="delivery" heading={delivery}>
      <div className="grid gap-4">
        <Reveal>
          <div className="relative grid grid-cols-2 overflow-hidden rounded-[8px] bg-black sm:max-w-md">
            <div aria-hidden className="detail-hero-grid absolute inset-0 opacity-50" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gold-gradient" />
            {delivery.stats.map((stat, index) => (
              <div
                key={stat.unit}
                className={`relative px-6 py-6 ${index > 0 ? "border-l border-white/10" : ""}`}
              >
                <CountStat value={stat.value} label={stat.unit} tone="dark" />
              </div>
            ))}
          </div>
        </Reveal>

        <div
          className={`grid gap-4 ${
            delivery.options.length > 3 ? "@2xl:grid-cols-2" : "@2xl:grid-cols-3"
          }`}
        >
          {delivery.options.map((option, index) => (
            <Reveal key={option.title} delayMs={index * 110} className="h-full">
              <article className="detail-card group flex h-full flex-col rounded-[8px] border border-line bg-white p-6">
                {option.icon ? (
                  <span className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-ivory text-gold-dark transition-colors duration-300 group-hover:bg-black group-hover:text-gold-light">
                    <DetailIcon name={option.icon} className="h-5 w-5" />
                  </span>
                ) : null}
                <h3 className="mt-5 font-heading text-base font-semibold text-ink">{option.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{option.body}</p>
                {option.ctaLabel ? (
                  <RegisterButton label={option.ctaLabel} size="sm" className="mt-5 self-start" />
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        {delivery.notes && delivery.notes.length > 0 ? (
          <Reveal delayMs={80}>
            <ul className="space-y-2 border-t border-line pt-6 text-sm leading-relaxed text-ink/70">
              {delivery.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </DetailSection>
  );
}
