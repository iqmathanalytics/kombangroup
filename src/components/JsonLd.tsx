import { getHomeJsonLd } from "@/data/home-schema";

/** Homepage structured data: Organization, WebSite, and WebPage. */
export function JsonLd() {
  const schema = getHomeJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
