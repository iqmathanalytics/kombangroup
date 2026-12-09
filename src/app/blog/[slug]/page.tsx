import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { SiteShell } from "@/components/SiteShell";
import { blogSlugs, getBlogPost } from "@/data/blog";
import { blogPostSeo, seoMetadata } from "@/data/seo";
import { absoluteUrl } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const path = `/blog/${slug}`;
  const seo = blogPostSeo[slug];
  if (seo) return seoMetadata(seo, path);

  const canonical = absoluteUrl(path);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <SiteShell>
      <BlogArticle post={post} />
    </SiteShell>
  );
}
