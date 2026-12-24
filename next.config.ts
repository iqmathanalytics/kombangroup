import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const securityHeaders = [
  // HSTS + upgrade-insecure-requests only in production.
  // Sending them on localhost forces the browser onto https:// and breaks next dev.
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        {
          key: "Content-Security-Policy",
          value: "upgrade-insecure-requests",
        },
      ]
    : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  // Disabled for Cloudflare Workers — Cache Components hangs on workerd setTimeout.
  // cacheComponents: true,
  // partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    // Legacy static .html URLs still indexed in Google Search Console.
    // Permanent redirects preserve equity to the current App Router paths.
    return [
      {
        source: "/thought-leadership",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/thought-leadership/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      { source: "/sda.html", destination: "/", permanent: true },
      { source: "/sda", destination: "/", permanent: true },
      {
        source: "/movpractitioner.html",
        destination: "/trainings/mop-practitioner",
        permanent: true,
      },
      {
        source: "/mspfoundation.html",
        destination: "/trainings/msp-foundation",
        permanent: true,
      },
      {
        source: "/prince2agilefoundation.html",
        destination: "/trainings/prince2-agile-foundation",
        permanent: true,
      },
      {
        source: "/prince2agilepractitioner.html",
        destination: "/trainings/prince2-agile-practitioner",
        permanent: true,
      },
      {
        source: "/prince2practitioner.html",
        destination: "/trainings/prince2-practitioner",
        permanent: true,
      },
      {
        source: "/Deep-learning.html",
        destination: "/trainings/deep-learning",
        permanent: true,
      },
      {
        source: "/deep-learning.html",
        destination: "/trainings/deep-learning",
        permanent: true,
      },
      {
        source: "/certified-ai-security-officer.html",
        destination: "/trainings/certified-ai-security-officer-caiso",
        permanent: true,
      },
      {
        source: "/cspo.html",
        destination: "/trainings/certified-scrum-product-owner-cspo",
        permanent: true,
      },
      {
        source: "/pspo1.html",
        destination: "/trainings/professional-scrum-product-owner-i-pspo-i",
        permanent: true,
      },
      {
        source: "/itilcai.html",
        destination: "/trainings/itil-4-specialist-cai",
        permanent: true,
      },
      {
        source: "/itilfoundation.html",
        destination: "/trainings/itil-foundation",
        permanent: true,
      },
      {
        source: "/Data-science.html",
        destination: "/trainings/data-science",
        permanent: true,
      },
      {
        source: "/data-science.html",
        destination: "/trainings/data-science",
        permanent: true,
      },
      {
        source: "/pspoa.html",
        destination: "/trainings/professional-scrum-product-owner-advanced-pspo-a",
        permanent: true,
      },
      {
        source: "/certified-devsecops-professional.html",
        destination: "/trainings/certified-devsecops-professional",
        permanent: true,
      },
      {
        source: "/trainingcalendar.html",
        destination: "/training-calendar",
        permanent: true,
      },
      {
        source: "/mopfoundation.html",
        destination: "/trainings/mop-foundation",
        permanent: true,
      },
      {
        source: "/iso20000itsmleadauditor.html",
        destination: "/trainings/iso-iec-20000-lead-auditor",
        permanent: true,
      },
      // Retired / removed pages — send indexed traffic home
      { source: "/itildits.html", destination: "/", permanent: true },
      {
        source: "/certified-third-party-security-manager.html",
        destination: "/",
        permanent: true,
      },
      { source: "/itilrelationship.html", destination: "/", permanent: true },
      {
        source: "/google-professional-data-engineer.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/aws-certified-devops-engineer.html",
        destination: "/",
        permanent: true,
      },
      { source: "/pcsm1.html", destination: "/", permanent: true },
      { source: "/pcsm2.html", destination: "/", permanent: true },
      {
        source: "/trainings/peoplecert-scrum-master-ii",
        destination: "/",
        permanent: true,
      },
      { source: "/helpdesk.html", destination: "/", permanent: true },
      { source: "/reachus.html", destination: "/", permanent: true },
      {
        source: "/trainings/peoplecert-scrum-product-owner-ii",
        destination: "/",
        permanent: true,
      },
      {
        source: "/trainings/peoplecert-scrum-product-owner-i",
        destination: "/",
        permanent: true,
      },
      {
        source: "/trainings/peoplecert-scrum-master-i",
        destination: "/",
        permanent: true,
      },
      { source: "/refund-policy.html", destination: "/", permanent: true },
      {
        source: "/platform-engineering-certfied-practitioner.html",
        destination: "/",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
