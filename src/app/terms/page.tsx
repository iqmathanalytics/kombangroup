import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { SiteShell } from "@/components/SiteShell";
import { termsContent } from "@/data/terms";
import { seoMetadata, termsSeo } from "@/data/seo";

export const metadata: Metadata = seoMetadata(termsSeo, "/terms");

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalDocument content={termsContent} />
    </SiteShell>
  );
}
