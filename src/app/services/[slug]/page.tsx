import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/ServiceLanding";
import { SiteShell } from "@/components/SiteShell";
import {
  consultingServiceSlugs,
  getConsultingService,
} from "@/data/consulting-services";
import { seoMetadata, serviceSeo } from "@/data/seo";
import { absoluteUrl } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return consultingServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getConsultingService(slug);
  if (!service) return {};

  const path = `/services/${slug}`;
  const seo = serviceSeo[slug];
  if (seo) return seoMetadata(seo, path);

  const canonical = absoluteUrl(path);
  return {
    title: service.title,
    description: service.homeTeaser,
    alternates: { canonical },
    openGraph: {
      title: service.title,
      description: service.homeTeaser,
      url: canonical,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getConsultingService(slug);
  if (!service) notFound();

  return (
    <SiteShell showDisclaimer={false}>
      <ServiceLanding service={service} />
    </SiteShell>
  );
}
