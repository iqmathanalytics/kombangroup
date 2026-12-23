import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { About } from "@/components/About";
import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { ExamTraining } from "@/components/ExamTraining";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { homeSeo, seoMetadata } from "@/data/seo";

export const metadata: Metadata = seoMetadata(homeSeo, "/");

export default function Home() {
  return (
    <>
      <Script id="gtm-datalayer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=GTM-5CHT2RHG"
        strategy="afterInteractive"
      />
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zx4onzo3fp");
        `}
      </Script>
      <JsonLd />
      <Header />
      <main className="flex flex-1 flex-col bg-white">
        <Hero />
        <About />
        <Stats />
        <Clients />
        <Testimonials />
        <Services />
        <ExamTraining />
        <Suspense fallback={null}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
