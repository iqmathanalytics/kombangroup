import { Reveal } from "@/components/Reveal";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function LocationSection({
  location,
}: {
  location: NonNullable<CourseDetailContent["location"]>;
}) {
  const hasAddress =
    Boolean(location.addressTitle) || (location.addressLines?.length ?? 0) > 0;
  const options = location.options ?? [];
  const notes = location.notes ?? [];

  return (
    <DetailSection id="location" heading={location}>
      <div className="max-w-4xl space-y-6">
        {hasAddress ? (
          <Reveal>
            <div className="rounded-[8px] border border-line bg-ivory p-6">
              {location.addressIntro ? (
                <p className="text-sm font-medium text-ink/70">{location.addressIntro}</p>
              ) : null}
              <div className={`${location.addressIntro ? "mt-4" : ""} flex gap-4`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-white text-gold-dark">
                  <DetailIcon name="map-pin" className="h-5 w-5" />
                </span>
                <div>
                  {location.addressTitle ? (
                    <h3 className="font-heading text-base font-semibold text-ink">
                      {location.addressTitle}
                    </h3>
                  ) : null}
                  {location.addressLines?.map((line) => (
                    <p key={line} className="mt-1 text-sm leading-relaxed text-ink/70">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        {options.length > 0 ? (
          <div className="grid gap-4 @2xl:grid-cols-2">
            {options.map((option, index) => (
              <Reveal key={option.title} delayMs={index * 110} className="h-full">
                <article className="detail-card group flex h-full flex-col rounded-[8px] border border-line bg-white p-6">
                  {option.icon ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-ivory text-gold-dark transition-colors duration-300 group-hover:bg-black group-hover:text-gold-light">
                      <DetailIcon name={option.icon} className="h-5 w-5" />
                    </span>
                  ) : null}
                  <h3 className="mt-5 font-heading text-base font-semibold text-ink">
                    {option.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{option.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        ) : null}

        {location.paragraphs.length > 0 ? (
          <div className="space-y-5 text-[15px] leading-[1.85] text-ink/70">
            {location.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 32)} delayMs={index * 90}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        ) : null}

        {notes.length > 0 ? (
          <Reveal delayMs={80}>
            <ul className="space-y-2 border-t border-line pt-6 text-sm leading-relaxed text-ink/70">
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </DetailSection>
  );
}
