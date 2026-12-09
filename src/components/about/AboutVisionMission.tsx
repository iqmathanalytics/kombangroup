import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { aboutPage } from "@/data/about-page";

export function AboutVisionMission() {
  const { vision, mission } = aboutPage;

  return (
    <section aria-labelledby="about-vision-heading" className="bg-white py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <article>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark sm:text-xs">
                {vision.eyebrow}
              </p>
              <h2
                id="about-vision-heading"
                className="mt-4 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl"
              >
                {vision.title}
              </h2>
              <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />
              <p className="mt-6 text-sm leading-relaxed text-ink/70 sm:text-base">{vision.body}</p>
            </article>
          </Reveal>

          <Reveal variant="right" delayMs={100}>
            <article className="rounded-[8px] border border-line bg-ivory p-6 sm:p-8 lg:p-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark sm:text-xs">
                {mission.eyebrow}
              </p>
              <h2 className="mt-4 font-heading text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {mission.title}
              </h2>
              <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />
              <p className="mt-6 text-sm leading-relaxed text-ink/70 sm:text-base">{mission.body}</p>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
