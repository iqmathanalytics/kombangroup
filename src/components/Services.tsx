import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { content } from "@/data/content";

export function Services() {
  const { services } = content;

  return (
    <section
      id="services"
      className="bg-white py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="services-heading"
    >
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {services.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl"
            >
              {services.title}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
            <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base lg:text-lg">
              {services.description}
            </p>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
          {services.groups.map((group, index) => (
            <Reveal key={group.title} delayMs={index * 40}>
              <li className="h-full rounded-[8px] border border-line bg-white p-5 transition-colors duration-200 hover:border-gold/60">
                <h3 className="font-heading text-base font-semibold text-ink sm:text-lg">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="text-sm leading-relaxed text-ink/65 transition-colors duration-200 hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
