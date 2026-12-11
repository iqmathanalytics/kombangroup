import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";
import { BlogEnquiryCard } from "@/components/blog/BlogEnquiryCard";
import { BlogText } from "@/components/blog/BlogText";
import {
  blogIndex,
  formatBlogDate,
  type BlogPost,
} from "@/data/blog";

type BlogArticleProps = {
  post: BlogPost;
};

export function BlogArticle({ post }: BlogArticleProps) {
  return (
    <article className="bg-white">
      <Container className="py-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-x-14">
          <header className="min-w-0 lg:col-start-1 lg:row-start-1">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition-colors duration-200 hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {blogIndex.backLabel}
            </Link>
            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {post.category}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/50">
              <span>
                {blogIndex.authorLabel}{" "}
                <span className="font-medium text-ink/70">{post.author}</span>
              </span>
              <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
              <time dateTime={post.publishedAt}>
                {formatBlogDate(post.publishedAt)}
              </time>
            </p>
            <div aria-hidden className="mt-6 h-0.5 w-12 bg-gold-gradient" />
            {post.featuredImage ? (
              <div className="relative mt-7 overflow-hidden rounded-[8px] border border-line bg-ivory">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.featuredImage.src}
                    alt={post.featuredImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 720px"
                    priority
                  />
                </div>
              </div>
            ) : null}
          </header>

          <aside
            aria-label={blogIndex.enquiry.eyebrow}
            className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <div className="lg:sticky lg:top-24">
              <BlogEnquiryCard articleTitle={post.title} />
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg sm:leading-8">
              <BlogText>{post.lead}</BlogText>
            </p>

            <nav
              aria-label={blogIndex.contentsLabel}
              className="mt-10 rounded-[8px] border border-line bg-ivory p-5 sm:p-6"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-dark">
                {blogIndex.contentsLabel}
              </p>
              <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                {post.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-3 rounded-[6px] px-2 py-2 text-sm text-ink/75 transition-colors duration-200 hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span className="font-heading text-xs font-semibold text-gold-dark">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-12 space-y-14">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-t border-line pt-10"
                >
                  <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                    {section.title}
                  </h2>
                  <div
                    aria-hidden
                    className="mt-4 h-0.5 w-12 bg-gold-gradient"
                  />
                  {section.intro ? (
                    <p className="mt-5 text-base leading-relaxed text-ink/75">
                      <BlogText>{section.intro}</BlogText>
                    </p>
                  ) : null}
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="mt-5 text-base leading-relaxed text-ink/75"
                    >
                      <BlogText>{paragraph}</BlogText>
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="rounded-[8px] border border-line bg-ivory px-4 py-3 text-sm leading-relaxed text-ink/75 sm:text-base"
                        >
                          <BlogText>{item}</BlogText>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.numbered && section.numbered.length > 0 ? (
                    <ol className="mt-6 grid gap-4 md:grid-cols-2">
                      {section.numbered.map((item, index) => (
                        <li
                          key={item.title}
                          className="rounded-[8px] border border-line bg-white p-5 sm:p-6"
                        >
                          <p className="font-heading text-xs font-semibold tracking-[0.12em] text-gold">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink/70 sm:text-base">
                            <BlogText>{item.body}</BlogText>
                          </p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {section.closing?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="mt-5 text-base leading-relaxed text-ink/75"
                    >
                      <BlogText>{paragraph}</BlogText>
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
