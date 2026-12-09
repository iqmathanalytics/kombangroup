import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { SiteShell } from "@/components/SiteShell";
import { privacyContent } from "@/data/privacy";
import { privacySeo, seoMetadata } from "@/data/seo";

export const metadata: Metadata = seoMetadata(privacySeo, "/privacy");

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalDocument content={privacyContent} />
    </SiteShell>
  );
}
