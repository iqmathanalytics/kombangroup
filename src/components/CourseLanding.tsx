import { Container } from "@/components/Container";
import { CourseHero } from "@/components/course/CourseHero";
import type { CourseContent } from "@/data/courses";

type CourseLandingProps = {
  course: CourseContent;
};

export function CourseLanding({ course }: CourseLandingProps) {
  const hasBridge = Boolean(course.bridgeTitle && course.bridgeBody);

  return (
    <>
      <CourseHero course={course} />

      <section className="border-y border-line bg-ivory py-10 sm:py-12 md:py-16">
        <Container>
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Overview
          </h2>
          <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient" />
          <div className="mt-6 space-y-4">
            {course.overview.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-sm leading-relaxed text-ink/70 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-10 sm:py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {course.sections.map((section) => (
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
                      key={item}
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

          {hasBridge ? (
            <aside className="mt-10 rounded-[8px] border border-gold/40 bg-ivory p-5 sm:p-7">
              <h2 className="font-heading text-xl font-semibold text-ink">
                {course.bridgeTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                {course.bridgeBody}
              </p>
            </aside>
          ) : null}
        </Container>
      </section>
    </>
  );
}
