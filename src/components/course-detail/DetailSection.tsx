import type { ReactNode } from "react";
import { DetailSectionHeading } from "@/components/course-detail/DetailSectionHeading";
import type { CourseDetailSectionHeading } from "@/data/course-pages/types";

type DetailSectionProps = {
  id: string;
  heading: CourseDetailSectionHeading;
  children: ReactNode;
  className?: string;
};

export function DetailSection({ id, heading, children, className = "" }: DetailSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`detail-section border-b border-line py-14 last:border-b-0 md:py-20 ${className}`}
    >
      <DetailSectionHeading id={id} heading={heading} />
      <div className="mt-10">{children}</div>
    </section>
  );
}
