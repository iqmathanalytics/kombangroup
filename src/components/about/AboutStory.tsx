import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { aboutPage } from "@/data/about-page";

export function AboutStory() {
  const { story } = aboutPage;

  return (
    <section
      aria-labelledby="about-story-heading"
      className="bg-ivory py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark sm:text-xs">
            {story.eyebrow}
          </p>
          <h2
            id="about-story-heading"
            className="mt-4 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {story.title}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/60 sm:text-base lg:text-lg">
            {story.lead}
          </p>
          <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-8">
          {story.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 48)} delayMs={index * 70}>
              <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
