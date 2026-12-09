import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { TrainingCalendar } from "@/components/TrainingCalendar";
import { seoMetadata, trainingCalendarSeo } from "@/data/seo";

export const metadata: Metadata = seoMetadata(
  trainingCalendarSeo,
  "/training-calendar",
);

export default function TrainingCalendarPage() {
  return (
    <SiteShell>
      <TrainingCalendar />
    </SiteShell>
  );
}
