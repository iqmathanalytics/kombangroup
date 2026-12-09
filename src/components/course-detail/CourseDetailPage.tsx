import { Container } from "@/components/Container";
import {
  AudienceSection,
  EligibilitySection,
} from "@/components/course-detail/AudienceSection";
import { DetailCta } from "@/components/course-detail/DetailCta";
import { ReviewsSection } from "@/components/course-detail/ReviewsSection";
import { googleReviews, googleReviewSummary } from "@/data/google-reviews";
import { CourseDetailJsonLd } from "@/components/course-detail/CourseDetailJsonLd";
import { CourseRegisterProvider } from "@/components/course-detail/CourseRegisterProvider";
import { DeliverySection } from "@/components/course-detail/DeliverySection";
import { DetailHero, DetailHeroBackdrop } from "@/components/course-detail/DetailHero";
import { EnquiryCard } from "@/components/course-detail/EnquiryCard";
import { ExamSection } from "@/components/course-detail/ExamSection";
import { FaqSection } from "@/components/course-detail/FaqSection";
import { FeaturesSection } from "@/components/course-detail/FeaturesSection";
import { FeesSection } from "@/components/course-detail/FeesSection";
import { LearnSection } from "@/components/course-detail/LearnSection";
import { LocationSection } from "@/components/course-detail/LocationSection";
import { MobileRegisterBar } from "@/components/course-detail/MobileRegisterBar";
import { OverviewSection } from "@/components/course-detail/OverviewSection";
import { RelatedCoursesSection } from "@/components/course-detail/RelatedCoursesSection";
import { ScheduleSection } from "@/components/course-detail/ScheduleSection";
import { SectionTabs } from "@/components/course-detail/SectionTabs";
import { SyllabusTimeline } from "@/components/course-detail/SyllabusTimeline";
import { WhatIsSection } from "@/components/course-detail/WhatIsSection";
import { WhySection } from "@/components/course-detail/WhySection";
import type { CourseContent } from "@/data/courses";
import type { CourseDetailContent } from "@/data/course-pages/types";

const HERO_ID = "course-hero";

type CourseDetailPageProps = {
  course: CourseContent;
  content: CourseDetailContent;
};

export function CourseDetailPage({ course, content }: CourseDetailPageProps) {
  return (
    <CourseRegisterProvider
      slug={content.catalogSlug ?? content.slug}
      courseTitle={content.registerTitle}
    >
      <CourseDetailJsonLd content={content} description={course.homeTeaser} />
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-x-14 2xl:grid-cols-[minmax(0,1fr)_400px] 2xl:gap-x-16">
          <DetailHeroBackdrop
            image={course.heroImage}
            className="col-[1/-1] row-start-1 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-12 xl:-mx-16 2xl:-mx-20"
          />
          <DetailHero
            id={HERO_ID}
            hero={content.hero}
            rating={googleReviewSummary}
            reviewsId="reviews"
            className="col-start-1 row-start-1"
          />

          <aside
            aria-label={content.enquiry.eyebrow}
            className="relative z-20 hidden pb-20 pt-[4.5rem] lg:col-start-2 lg:row-[1/3] lg:block"
          >
            <div className="detail-aside-enter sticky top-24">
              <EnquiryCard enquiry={content.enquiry} heroId={HERO_ID} navItems={content.nav} />
            </div>
          </aside>

          <div className="@container col-start-1 row-start-2 min-w-0">
            <SectionTabs items={content.nav} label={content.navLabel} />
            <OverviewSection overview={content.overview} />
            <WhatIsSection whatIs={content.whatIs} />
            <LearnSection learn={content.learn} />
            <SyllabusTimeline syllabus={content.syllabus} />
            <AudienceSection audience={content.audience} />
            <ReviewsSection
              heading={content.reviews}
              summary={googleReviewSummary}
              reviews={googleReviews}
            />
            <EligibilitySection eligibility={content.eligibility} />
            {content.location ? <LocationSection location={content.location} /> : null}
            <DeliverySection delivery={content.delivery} />
            <ExamSection exam={content.exam} />
            <FeesSection fees={content.fees} />
            <WhySection why={content.why} />
            <ScheduleSection schedule={content.schedule} />
            <FeaturesSection features={content.features} />
            <FaqSection faq={content.faq} />
          </div>
        </div>
      </Container>
      <RelatedCoursesSection currentSlug={content.slug} />
      <DetailCta cta={content.cta} />
      <MobileRegisterBar
        heroId={HERO_ID}
        endId="get-started"
        title={content.registerTitle}
        label={content.enquiry.mobileBarLabel}
      />
    </CourseRegisterProvider>
  );
}
