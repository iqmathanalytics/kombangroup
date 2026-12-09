import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import {
  blogIndex,
  blogPosts,
  formatBlogDate,
  type BlogPost,
} from "@/data/blog";

function ArticleCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-sm">
      <div aria-hidden className="h-0.5 w-full bg-gold-gradient" />
      {post.featuredImage ? (
        <Link
          href={`/blog/${post.slug}`}
          className={`relative block overflow-hidden bg-ivory ${
            featured ? "aspect-[21/9]" : "aspect-[16/9]"
          }`}
        >
          <Image
            src={post.featuredImage.src}
            alt={post.featuredImage.alt}
            fill
            className="object-cover transition-transform duration-300 hover:scale-[1.02]"
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 1200px"
                : "(max-width: 768px) 100vw, 600px"
            }
            priority={featured}
          />
        </Link>
      ) : null}
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? "lg:p-8" : ""}`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
            {post.category}
          </p>
          <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
          <p className="text-xs text-ink/45">
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt)}
            </time>
          </p>
        </div>
        <h2
          className={`mt-3 font-heading font-semibold text-ink ${
            featured ? "text-2xl sm:text-3xl" : "text-lg"
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="rounded-[4px] transition-colors duration-200 hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65 sm:text-base">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-[6px] border border-black bg-black px-4 text-sm font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {blogIndex.readLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function BlogIndex() {
  const [featured, ...rest] = blogPosts;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
          {blogIndex.eyebrow}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl">
          {blogIndex.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink/65 sm:text-base">
          {blogIndex.description}
        </p>
        <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />

        {blogPosts.length === 0 ? (
          <p className="mt-10 rounded-[8px] border border-line bg-ivory px-5 py-8 text-sm text-ink/60">
            {blogIndex.emptyMessage}
          </p>
        ) : (
          <div className="mt-10 space-y-5">
            {featured ? <ArticleCard post={featured} featured /> : null}
            {rest.length > 0 ? (
              <ul className="grid gap-5 md:grid-cols-2">
                {rest.map((post) => (
                  <li key={post.slug}>
                    <ArticleCard post={post} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </Container>
    </section>
  );
}
