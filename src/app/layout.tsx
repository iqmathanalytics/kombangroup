import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { LiveAssistant } from "@/components/assistant/LiveAssistant";
import { content } from "@/data/content";
import { homeSeo } from "@/data/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeSeo.title,
    template: "%s | KOMBAN Consulting",
  },
  description: homeSeo.description,
  applicationName: content.site.name,
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: absoluteUrl("/"),
    siteName: content.site.name,
    title: homeSeo.title,
    description: homeSeo.description,
    images: [
      {
        url: "/logo.png",
        width: 1600,
        height: 1600,
        alt: content.site.name,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: homeSeo.title,
    description: homeSeo.description,
    images: ["/logo.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "XFnEhob45I2CEgSMJBNVUw11C6XEa-_pVjXLWw5FAdY",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-white font-sans text-ink">
        <a
          href="/#home"
          className="fixed left-4 top-4 z-[100] -translate-y-16 rounded-[6px] bg-gold-gradient px-4 py-2 text-sm font-medium text-black opacity-0 transition focus:translate-y-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold"
        >
          Skip to content
        </a>
        {children}
        <LiveAssistant />
      </body>
    </html>
  );
}
