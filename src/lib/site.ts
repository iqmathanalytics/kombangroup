/** Public production origin used for canonical, Open Graph, and JSON-LD URLs. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kombangroup.com"
).replace(/\/$/, "");

/** Preferred www origin for selected training landings. */
export const wwwSiteUrl = "https://www.kombangroup.com";

/**
 * Training slugs that must publish self-referencing www URL + canonical
 * (and redirect apex → www for those paths).
 */
export const wwwCanonicalTrainingSlugs = new Set([
  "itil-ai-governance-v5-chennai",
  "itil-ai-governance-v5-bengaluru",
  "itil-ai-governance-v5-pune",
  "itil-ai-governance-v5-kochi",
]);

function originForPath(path: string): string {
  if (path.startsWith("/trainings/")) {
    const slug = path.slice("/trainings/".length).split(/[?#]/)[0] ?? "";
    if (wwwCanonicalTrainingSlugs.has(slug)) return wwwSiteUrl;
  }
  return siteUrl;
}

/** Absolute URL for a site path (no trailing slash, matching Next.js routing). */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return siteUrl;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${originForPath(normalized)}${normalized}`;
}
