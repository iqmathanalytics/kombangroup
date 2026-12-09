/** Public production origin used for canonical, Open Graph, and JSON-LD URLs. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kombangroup.com"
).replace(/\/$/, "");

/** Absolute URL for a site path (no trailing slash, matching Next.js routing). */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
