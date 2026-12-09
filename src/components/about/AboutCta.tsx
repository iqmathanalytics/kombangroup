import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { aboutPage } from "@/data/about-page";

export function AboutCta() {
  const { cta } = aboutPage;

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="relative isolate overflow-hidden bg-black py-20 text-white md:py-28"
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-gold-gradient" />
      <Container>
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs">
            {cta.eyebrow}
          </p>
          <h2
            id="about-cta-heading"
            className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.15] text-white sm:text-4xl"
          >
            {cta.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            {cta.lead}
          </p>
          <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={cta.primaryCta.href}
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-transparent bg-gold-gradient px-6 text-sm font-medium text-black transition-[filter] duration-200 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {cta.primaryCta.label}
            </Link>
            <Link
              href={cta.secondaryCta.href}
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-white/30 px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {cta.secondaryCta.label}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
