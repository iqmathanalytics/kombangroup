import type { CourseDetailContent } from "@/data/course-pages/types";
import { googleReviews, googleReviewSummary } from "@/data/google-reviews";
import { absoluteUrl } from "@/lib/site";

type CourseDetailJsonLdProps = {
  content: CourseDetailContent;
  description: string;
};

export function CourseDetailJsonLd({ content, description }: CourseDetailJsonLdProps) {
  const pageUrl = absoluteUrl(`/trainings/${content.slug}`);
  const courseId = `${pageUrl}#course`;
  const ratingCount = String(googleReviewSummary.reviewCount);
  const ratingValue = googleReviewSummary.ratingLabel;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": courseId,
        name: content.hero.title,
        description,
        url: pageUrl,
        provider: { "@id": `${absoluteUrl("/")}/#organization` },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue,
          bestRating: "5",
          worstRating: "1",
          ratingCount,
          reviewCount: ratingCount,
        },
        review: googleReviews.map((item) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: googleReviewSummary.reviewerLabel,
          },
          datePublished: item.date,
          reviewBody: item.body,
          name: item.course,
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(item.rating),
            bestRating: "5",
            worstRating: "1",
          },
          itemReviewed: { "@id": courseId },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: content.breadcrumb.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          item: crumb.href ? absoluteUrl(crumb.href.split("#")[0] || "/") : pageUrl,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
