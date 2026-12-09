import Link from "next/link";
import { Container } from "@/components/Container";
import type { ConsultingService } from "@/data/consulting-services";

type ServiceLandingProps = {
  service: ConsultingService;
};

export function ServiceLanding({ service }: ServiceLandingProps) {
  return (
    <>
      <section className="bg-white py-10 sm:py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {service.category}
            </p>
            <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
            <p className="mt-5 font-heading text-xl font-semibold text-ink sm:text-2xl">
              {service.heroHeadline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base lg:text-lg">
              {service.heroSubline}
            </p>
            <div className="mt-7">
              <Link
                href={service.primaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {service.primaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {service.overview.length > 0 ? (
        <section className="border-y border-line bg-ivory py-10 sm:py-12 md:py-16">
          <Container>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Service Overview
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient" />
            <div className="mt-6 w-full space-y-4">
              {service.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="text-sm leading-relaxed text-ink/70 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-white py-10 sm:py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {service.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[8px] border border-line bg-white p-5 sm:p-6"
              >
                <h2 className="font-heading text-lg font-semibold text-ink sm:text-xl">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li
                      key={item.slice(0, 60)}
                      className="flex gap-2 text-sm leading-relaxed text-ink/70"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {service.note ? (
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/55">
              {service.note}
            </p>
          ) : null}
        </Container>
      </section>
    </>
  );
}
