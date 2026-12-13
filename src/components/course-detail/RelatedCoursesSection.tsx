import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { DetailSectionHeading } from "@/components/course-detail/DetailSectionHeading";
import { getRelatedCityCourses } from "@/data/course-pages";
import { relatedCoursesCopy } from "@/data/course-pages/related";

type RelatedCoursesSectionProps = {
  currentSlug: string;
};

function cityLabelFromSlug(slug: string): string {
  if (slug.endsWith("-hyderabad")) return "Hyderabad";
  if (slug.endsWith("-chennai")) return "Chennai";
  if (slug.endsWith("-pune")) return "Pune";
  if (slug.endsWith("-kochi")) return "Kochi";
  if (slug.endsWith("-bengaluru")) return "Bengaluru";
  return "India";
}

function cardLocationLabel(slug: string, fallback: string): string {
  const city = cityLabelFromSlug(slug);
  return city === "India" ? fallback : city;
}

export function RelatedCoursesSection({ currentSlug }: RelatedCoursesSectionProps) {
  const related = getRelatedCityCourses(currentSlug, 6);
  if (related.length === 0) return null;

  const copy = relatedCoursesCopy(cityLabelFromSlug(currentSlug));

  return (
    <section
      id="related-courses"
      aria-labelledby="related-courses-heading"
      className="border-t border-line bg-ivory py-20 md:py-28"
    >
      <Container>
        <DetailSectionHeading
          id="related-courses"
          heading={{
            eyebrow: copy.eyebrow,
            title: copy.title,
            lead: copy.lead,
          }}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {related.map((course, index) => (
            <li key={course.slug}>
              <Reveal delayMs={(index % 3) * 80} className="h-full">
                <Link
                  href={`/trainings/${course.slug}`}
                  className="detail-card group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-white p-6 transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_10px_30px_rgba(10,10,10,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                    {cardLocationLabel(course.slug, copy.locationLabel)}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-gold-dark sm:text-[1.05rem]">
                    {course.hero.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
                    {course.hero.lead}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-ink transition-colors duration-200 group-hover:text-gold-dark">
                    {copy.ctaLabel}
                    <ArrowRight
                      aria-hidden
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100"
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
