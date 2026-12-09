import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseLanding } from "@/components/CourseLanding";
import { CourseDetailPage } from "@/components/course-detail/CourseDetailPage";
import { getCourseDetail } from "@/data/course-pages";
import { SiteShell } from "@/components/SiteShell";
import { courseSlugs, getCourse } from "@/data/courses";
import { seoMetadata, trainingSeo } from "@/data/seo";
import { absoluteUrl } from "@/lib/site";

type TrainingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TrainingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};

  const path = `/trainings/${slug}`;
  const seo = trainingSeo[slug];
  if (seo) return seoMetadata(seo, path);

  const canonical = absoluteUrl(path);
  return {
    title: course.title,
    description: course.homeTeaser,
    alternates: { canonical },
    openGraph: {
      title: course.title,
      description: course.homeTeaser,
      url: canonical,
    },
  };
}

export default async function TrainingPage({ params }: TrainingPageProps) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const detail = getCourseDetail(slug);

  return (
    <SiteShell>
      {detail ? (
        <CourseDetailPage course={course} content={detail} />
      ) : (
        <CourseLanding course={course} />
      )}
    </SiteShell>
  );
}
