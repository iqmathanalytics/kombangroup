const WWW_ORIGIN = "https://www.kombangroup.com";

/**
 * Canonical origin for every public URL.
 * Apex `kombangroup.com` is always rewritten to `www` so metadata stays
 * aligned even if NEXT_PUBLIC_SITE_URL is still set without www.
 */
function canonicalOrigin(raw: string | undefined): string {
  const trimmed = (raw ?? WWW_ORIGIN).replace(/\/$/, "");
  try {
    const url = new URL(trimmed);
    if (url.hostname === "kombangroup.com") {
      url.hostname = "www.kombangroup.com";
    }
    return url.origin;
  } catch {
    return WWW_ORIGIN;
  }
}

/** Public production origin used for canonical, Open Graph, and JSON-LD URLs. */
export const siteUrl = canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL);

/** Absolute URL for a site path (no trailing slash, matching Next.js routing). */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
