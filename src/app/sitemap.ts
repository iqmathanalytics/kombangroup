import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { consultingServiceSlugs } from "@/data/consulting-services";
import { courseSlugs } from "@/data/courses";
import { absoluteUrl } from "@/lib/site";

/** Priorities aligned with the supplied sitemap for public indexable pages. */
const PRIORITY = {
  home: 1,
  utility: 1,
  section: 1,
  detail: 0.8,
} as const;

function entry(
  path: string,
  priority: number,
  lastModified: Date = new Date(),
): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    lastModified,
    priority,
  };
}

/**
 * Public sitemap for https://www.kombangroup.com/sitemap.xml
 *
 * Built from live site routes. Query-string enquire links (`/?program=…`)
 * from crawl exports are intentionally omitted — they duplicate the homepage
 * and the dedicated /services pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    entry("/", PRIORITY.home),
    entry("/about", PRIORITY.section),
    entry("/training-calendar", PRIORITY.section),
    entry("/blog", PRIORITY.section),
    entry("/privacy", PRIORITY.utility),
    entry("/terms", PRIORITY.utility),
  ];

  const servicePages = consultingServiceSlugs.map((slug) =>
    entry(`/services/${slug}`, PRIORITY.detail),
  );

  const trainingPages = courseSlugs.map((slug) =>
    entry(`/trainings/${slug}`, PRIORITY.detail),
  );

  const blogPages = blogPosts.map((post) =>
    entry(
      `/blog/${post.slug}`,
      PRIORITY.detail,
      new Date(`${post.publishedAt}T00:00:00Z`),
    ),
  );

  return [...staticPages, ...servicePages, ...trainingPages, ...blogPages];
}
