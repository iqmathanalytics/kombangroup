import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { SiteShell } from "@/components/SiteShell";
import { blogIndexSeo, seoMetadata } from "@/data/seo";

export const metadata: Metadata = seoMetadata(blogIndexSeo, "/blog");

export default function BlogPage() {
  return (
    <SiteShell>
      <BlogIndex />
    </SiteShell>
  );
}
