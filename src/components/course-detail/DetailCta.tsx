import { Check, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { RegisterButton } from "@/components/course-detail/RegisterButton";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function DetailCta({ cta }: { cta: CourseDetailContent["cta"] }) {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-heading"
      className="relative isolate overflow-hidden bg-black py-20 text-white md:py-28"
    >
      <div aria-hidden className="detail-cta-grid absolute inset-0 -z-10 opacity-80" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-gold-gradient" />
      <div aria-hidden className="detail-cta-sweep absolute -inset-y-10 -z-10 w-1/3" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs">
              {cta.eyebrow}
            </p>
            <h2
              id="get-started-heading"
              className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.15] text-white sm:text-4xl xl:text-[2.75rem]"
            >
              {cta.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
              {cta.lead}
            </p>
            <div aria-hidden className="detail-divider mt-6 h-0.5 w-12 bg-gold-gradient" />
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {cta.points.map((point, index) => (
                <li
                  key={point}
                  className="detail-cta-chip flex items-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.04] px-3 py-2 text-[13px] text-white/80"
                  style={{ transitionDelay: `${300 + index * 110}ms` }}
                >
                  <Check aria-hidden className="h-3.5 w-3.5 text-gold-light" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="right" delayMs={120}>
            <div className="relative rounded-[8px] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <RegisterButton
                  label={cta.registerLabel}
                  tone="gold"
                  className="detail-cta-shimmer relative h-14 overflow-hidden text-base sm:flex-1 lg:flex-none"
                />
                <a
                  href={`tel:${cta.phone.replace(/\s/g, "")}`}
                  className="group inline-flex h-14 items-center sm:flex-1 lg:flex-none justify-center gap-3 rounded-[6px] border border-white/25 px-6 text-base font-medium text-white transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="detail-cta-ring relative flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold-light">
                    <Phone aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                  <span>
                    {cta.callLabel}
                    <span className="ml-2 text-sm text-white/55 group-hover:text-gold-light/80">
                      {cta.phone}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
