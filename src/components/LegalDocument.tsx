import { Container } from "@/components/Container";
import type { LegalPageContent } from "@/data/privacy";

type LegalDocumentProps = {
  content: LegalPageContent;
};

export function LegalDocument({ content }: LegalDocumentProps) {
  return (
    <section className="bg-white py-10 sm:py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
            {content.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl">
            {content.title}
          </h1>
          <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
          <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base">
            {content.intro}
          </p>
        </div>

        <nav
          aria-label="On this page"
          className="mt-8 rounded-[8px] border border-line bg-ivory p-5 sm:mt-10 sm:p-6"
        >
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">
            Contents
          </p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {content.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-ink/70 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-10 sm:mt-12">
          {content.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 border-t border-line pt-8"
            >
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-4 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-sm leading-relaxed text-ink/70 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets.length > 0 ? (
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/70 sm:text-base">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.rights.length > 0 ? (
                  <ul className="mt-4 space-y-4">
                    {section.rights.map((right) => (
                      <li key={right.title}>
                        <p className="font-heading text-sm font-semibold text-ink sm:text-base">
                          {right.title}
                        </p>
                        {right.body ? (
                          <p className="mt-1 text-sm leading-relaxed text-ink/70 sm:text-base">
                            {right.body}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 text-sm text-ink/55">
          Questions? Email{" "}
          <a
            href={`mailto:${content.contactEmail}`}
            className="font-medium text-gold-dark underline-offset-2 hover:underline"
          >
            {content.contactEmail}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
