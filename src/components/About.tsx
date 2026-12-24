import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { content } from "@/data/content";

export function About() {
  const { about } = content;

  return (
    <section
      id="about"
      className="overflow-x-clip bg-black py-10 text-white sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="about-heading"
    >
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7" variant="left">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-heading text-2xl font-bold leading-tight text-white sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl"
            >
              {about.title}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base lg:text-lg">
              {about.intro}
            </p>
            <div className="mt-6 space-y-5 sm:mt-8">
              <div>
                <h3 className="font-heading text-lg font-semibold text-gold">
                  {about.consultingTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-base">
                  {about.consultingBody}
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-gold">
                  {about.trainingTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-base">
                  {about.trainingBody}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              {about.closing}
            </p>
            <Link
              href={about.storyCta.href}
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-gold-light transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {about.storyCta.label}
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-5" variant="right" delayMs={80}>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {about.focusAreas.map((item) => (
                <li
                  key={item}
                  className="border border-white/10 bg-white/[0.03] px-4 py-3 font-heading text-sm font-semibold text-white sm:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-8 sm:mt-10 lg:mt-12" variant="up">
          <div className="grid items-start gap-3 lg:grid-cols-12 lg:gap-4">
            <div className="relative aspect-[898/363] overflow-hidden border border-white/10 lg:col-span-8">
              <Image
                src={about.images[0].src}
                alt={about.images[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover object-center"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-4">
              {about.images.slice(1).map((image, index) => (
                <div
                  key={image.src}
                  className={`relative overflow-hidden border border-white/10 ${
                    index === 0 ? "aspect-[1201/567]" : "aspect-[1189/529]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 font-heading text-sm font-semibold text-white/80 sm:text-base">
            {about.imageCaption}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
