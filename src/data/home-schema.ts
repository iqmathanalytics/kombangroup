import { homeSeo } from "@/data/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";

const homeUrl = `${siteUrl}/`;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const webpageId = `${siteUrl}/#webpage`;

/** Homepage JSON-LD (@graph) for Organization + WebSite + WebPage. */
export function getHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "KOMBAN",
        alternateName: "KOMBAN Consulting",
        legalName: "KOMBAN Consulting Group FZE LLC",
        url: homeUrl,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/logo.png"),
        },
        description:
          "KOMBAN provides professional training, certification programmes, and consulting services, helping organisations strengthen governance, manage risk, improve compliance, and develop professional capabilities across India and the UAE.",
        email: "support@kombangroup.com",
        telephone: [
          "+91 9342202291",
          "+91 9962006587",
          "+971 50 7104095",
        ],
        address: [
          {
            "@type": "PostalAddress",
            streetAddress:
              "Business Center, Sharjah Publishing City Free Zone",
            addressLocality: "Sharjah",
            addressRegion: "Sharjah",
            addressCountry: "AE",
          },
          {
            "@type": "PostalAddress",
            streetAddress:
              "Office No 09, Third Floor, Akshaya HQ, OMR, Kazhipattur",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            postalCode: "603103",
            addressCountry: "IN",
          },
        ],
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "Sales",
            telephone: ["+91 9342202291", "+91 9962006587"],
            email: "support@kombangroup.com",
            areaServed: "IN",
          },
          {
            "@type": "ContactPoint",
            contactType: "Sales",
            telephone: "+971 50 7104095",
            email: "support@kombangroup.com",
            areaServed: "AE",
          },
        ],
        knowsAbout: [
          "Professional Training",
          "Certification Training",
          "Project Management",
          "IT Service Management",
          "Scrum and Agile",
          "ISO Certifications",
          "Governance, Risk and Compliance",
          "Cybersecurity",
          "Privacy and Data Protection",
          "AI and Data Science",
          "Six Sigma and Quality Management",
          "DevOps",
          "Business Continuity",
          "Automotive Cybersecurity",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: "KOMBAN",
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: homeUrl,
        name: homeSeo.title,
        description:
          "Explore KOMBAN's professional certification training programmes and consulting services across India and the UAE. Develop professional skills and strengthen organisational governance, risk management, cybersecurity, and compliance.",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
        inLanguage: "en",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/hero-classroom.jpg"),
        },
      },
    ],
  };
}
