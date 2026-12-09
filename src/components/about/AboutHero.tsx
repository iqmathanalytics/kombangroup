import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { aboutPage } from "@/data/about-page";

export function AboutHero() {
  const { hero } = aboutPage;

  return (
    <section
      aria-labelledby="about-page-heading"
      className="relative isolate overflow-hidden bg-black pb-20 pt-14 text-white md:pb-28 md:pt-20"
    >
      <Image
        src={hero.image.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.92)_42%,rgba(10,10,10,0.7)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gold-gradient opacity-70" />

      <Container>
        <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs">
          {hero.eyebrow}
        </p>
        <h1
          id="about-page-heading"
          className="animate-fade-up mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.1] text-white sm:text-5xl xl:text-[3.4rem]"
        >
          {hero.title}
        </h1>
        <p className="animate-fade-up mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base lg:text-lg">
          {hero.lead}
        </p>
        <div aria-hidden className="animate-fade-up mt-6 h-0.5 w-12 bg-gold-gradient" />
        <div className="animate-fade-up-delayed mt-8 flex flex-wrap gap-3">
          <Link
            href={hero.primaryCta.href}
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-transparent bg-gold-gradient px-6 text-sm font-medium text-black transition-[filter,border-color] duration-200 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-white/30 bg-transparent px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
