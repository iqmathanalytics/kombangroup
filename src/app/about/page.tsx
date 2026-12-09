import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutVisionMission } from "@/components/about/AboutVisionMission";
import { SiteShell } from "@/components/SiteShell";
import { aboutSeo, seoMetadata } from "@/data/seo";

export const metadata: Metadata = seoMetadata(aboutSeo, "/about");

export default function AboutPage() {
  return (
    <SiteShell>
      <AboutHero />
      <AboutStory />
      <AboutVisionMission />
      <AboutCta />
    </SiteShell>
  );
}
