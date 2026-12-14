import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { content } from "@/data/content";

function Headline() {
  const { headline, headlineAccent } = content.hero;
  const accentIndex = headline.indexOf(headlineAccent);

  if (accentIndex === -1) {
    return <>{headline}</>;
  }

  return (
    <>
      {headline.slice(0, accentIndex)}
      <span className="text-gold-gradient">{headlineAccent}</span>
      {headline.slice(accentIndex + headlineAccent.length)}
    </>
  );
}

export function Hero() {
  const { hero } = content;

  return (
    <section
      id="home"
      className="overflow-x-clip bg-white pt-3 pb-8 sm:pt-5 sm:pb-10 lg:pt-6 lg:pb-12"
      aria-labelledby="hero-heading"
    >
      <Container className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="animate-fade-up min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
            {hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 max-w-3xl font-heading text-[1.75rem] font-bold leading-tight text-ink sm:mt-4 sm:text-4xl md:text-5xl lg:text-[3.1rem] lg:leading-[1.15] xl:text-5xl"
          >
            <Headline />
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70 sm:mt-5 sm:text-base lg:text-lg">
            {hero.subline}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-black bg-white px-6 text-sm font-medium text-black transition-colors duration-200 hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-7 flex flex-col gap-2 border-t border-line pt-5 text-sm font-medium text-ink/65 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 sm:pt-6">
            {hero.trustIndicators.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden className="hidden text-gold sm:inline">
                    ·
                  </span>
                ) : null}
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-gold sm:hidden"
                  />
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up-delayed relative w-full min-w-0 p-2 sm:p-3 lg:mx-auto lg:max-w-[92%] lg:p-3 xl:max-w-[88%]">
          <div
            aria-hidden
            className="absolute inset-0 rounded-[8px] border border-gold/50"
          />

          <div className="relative overflow-hidden rounded-[8px] border border-line bg-ivory">
            <div className="relative aspect-[16/11] w-full sm:aspect-[5/4] lg:aspect-[5/4]">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_38%]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/40 to-transparent"
              />
            </div>

            <aside className="absolute bottom-3 left-3 max-w-[46%] rounded-[8px] border border-white/15 bg-black/85 px-3 py-2.5 sm:bottom-5 sm:left-5 sm:max-w-[200px] sm:px-4 sm:py-3">
              <p className="font-heading text-xl font-bold text-white sm:text-2xl">
                {hero.floatingStat.value}
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-gold-light sm:text-xs sm:tracking-[0.12em]">
                {hero.floatingStat.label}
              </p>
            </aside>

            <aside className="absolute bottom-3 right-3 max-w-[42%] border border-white/20 bg-white/95 px-2.5 py-2 text-ink sm:bottom-5 sm:right-5 sm:max-w-[160px] sm:px-3 sm:py-3">
              <p className="font-heading text-lg font-bold text-ink sm:text-xl">
                {hero.secondaryStat.value}
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-ink/55 sm:text-[11px] sm:tracking-[0.1em]">
                {hero.secondaryStat.label}
              </p>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
