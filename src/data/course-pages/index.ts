import { itilAiGovernanceChennaiPage } from "@/data/course-pages/itil-ai-governance-chennai";
import { itilFoundationBridgeChennaiPage } from "@/data/course-pages/itil-foundation-2-chennai";
import { itilFoundationBridgePage } from "@/data/course-pages/itil-foundation-2";
import { itilFoundationPage } from "@/data/course-pages/itil-foundation";
import { itilFoundationChennaiPage } from "@/data/course-pages/itil-foundation-chennai";
import { prince2FoundationPage } from "@/data/course-pages/prince2-foundation";
import { prince2FoundationChennaiPage } from "@/data/course-pages/prince2-foundation-chennai";
import { certifiedAiGovernanceOfficerCaigoChennaiPage } from "@/data/course-pages/certified-ai-governance-officer-caigo-chennai";
import { certifiedAiRiskOfficerCairoChennaiPage } from "@/data/course-pages/certified-ai-risk-officer-cairo-chennai";
import { certifiedAiSecurityOfficerCaisoChennaiPage } from "@/data/course-pages/certified-ai-security-officer-caiso-chennai";
import { certifiedChiefArtificialIntelligenceOfficerCcaioChennaiPage } from "@/data/course-pages/certified-chief-artificial-intelligence-officer-ccaio-chennai";
import { certifiedDataProtectionEngineerCdpeChennaiPage } from "@/data/course-pages/certified-data-protection-engineer-cdpe-chennai";
import { certifiedScrumMasterCsmChennaiPage } from "@/data/course-pages/certified-scrum-master-csm-chennai";
import { certifiedBlockchainSecurityProfessionalChennaiPage } from "@/data/course-pages/certified-blockchain-security-professional-chennai";
import { iso9001FoundationChennaiPage } from "@/data/course-pages/iso-9001-foundation-chennai";
import { itil4SpecialistCaiChennaiPage } from "@/data/course-pages/itil-4-specialist-cai-chennai";
import { itil4SpecialistMsfChennaiPage } from "@/data/course-pages/itil-4-specialist-msf-chennai";
import { itil4SpecialistPicChennaiPage } from "@/data/course-pages/itil-4-specialist-pic-chennai";
import { itilProductV5ChennaiPage } from "@/data/course-pages/itil-product-v5-chennai";
import { itilProductV5Page } from "@/data/course-pages/itil-product-v5";
import { itilStrategyV5ChennaiPage } from "@/data/course-pages/itil-strategy-v5-chennai";
import { itilStrategyV5Page } from "@/data/course-pages/itil-strategy-v5";
import { itilTransformationV5ChennaiPage } from "@/data/course-pages/itil-transformation-v5-chennai";
import { prince2AgileFoundationChennaiPage } from "@/data/course-pages/prince2-agile-foundation-chennai";
import { prince2PractitionerPage } from "@/data/course-pages/prince2-practitioner";
import { prince2PractitionerChennaiPage } from "@/data/course-pages/prince2-practitioner-chennai";
import { professionalScrumMasterIPsmIPage } from "@/data/course-pages/professional-scrum-master-i-psm-i";
import { professionalScrumMasterIPsmIChennaiPage } from "@/data/course-pages/professional-scrum-master-i-psm-i-chennai";
import { professionalScrumMasterIPsmIBengaluruPage } from "@/data/course-pages/professional-scrum-master-i-psm-i-bengaluru";
import { professionalScrumMasterIPsmIKochiPage } from "@/data/course-pages/professional-scrum-master-i-psm-i-kochi";
import { professionalScrumMasterIPsmIPunePage } from "@/data/course-pages/professional-scrum-master-i-psm-i-pune";
import { professionalScrumMasterAdvancedPsmAChennaiPage } from "@/data/course-pages/professional-scrum-master-advanced-psm-a-chennai";
import { professionalScrumProductOwnerAdvancedPspoAChennaiPage } from "@/data/course-pages/professional-scrum-product-owner-advanced-pspo-a-chennai";
import { professionalScrumProductOwnerIPspoIChennaiPage } from "@/data/course-pages/professional-scrum-product-owner-i-pspo-i-chennai";
import { itilAiGovernanceBengaluruPage } from "@/data/course-pages/itil-ai-governance-bengaluru";
import { itilAiGovernanceHyderabadPage } from "@/data/course-pages/itil-ai-governance-hyderabad";
import { itilAiGovernanceKochiPage } from "@/data/course-pages/itil-ai-governance-kochi";
import { itilAiGovernancePunePage } from "@/data/course-pages/itil-ai-governance-pune";
import { itilFoundationBridgeHyderabadPage } from "@/data/course-pages/itil-foundation-2-hyderabad";
import { itilFoundationHyderabadPage } from "@/data/course-pages/itil-foundation-hyderabad";
import { itilFoundationPunePage } from "@/data/course-pages/itil-foundation-pune";
import { itilFoundationKochiPage } from "@/data/course-pages/itil-foundation-kochi";
import { itilFoundationBengaluruPage } from "@/data/course-pages/itil-foundation-bengaluru";
import { prince2FoundationHyderabadPage } from "@/data/course-pages/prince2-foundation-hyderabad";
import { itil4SpecialistCaiHyderabadPage } from "@/data/course-pages/itil-4-specialist-cai-hyderabad";
import { itil4SpecialistPicHyderabadPage } from "@/data/course-pages/itil-4-specialist-pic-hyderabad";
import { prince2PractitionerHyderabadPage } from "@/data/course-pages/prince2-practitioner-hyderabad";
import { prince2PractitionerBengaluruPage } from "@/data/course-pages/prince2-practitioner-bengaluru";
import { prince2PractitionerPunePage } from "@/data/course-pages/prince2-practitioner-pune";
import { prince2PractitionerKochiPage } from "@/data/course-pages/prince2-practitioner-kochi";
import type { CourseDetailContent } from "@/data/course-pages/types";

/** Courses that use the full detail template. Others keep the standard landing. */
const courseDetailPages: Record<string, CourseDetailContent> = {
  [prince2FoundationPage.slug]: prince2FoundationPage,
  [prince2FoundationChennaiPage.slug]: prince2FoundationChennaiPage,
  [itilFoundationPage.slug]: itilFoundationPage,
  [itilFoundationChennaiPage.slug]: itilFoundationChennaiPage,
  [itilFoundationBridgePage.slug]: itilFoundationBridgePage,
  [itilFoundationBridgeChennaiPage.slug]: itilFoundationBridgeChennaiPage,
  [itilAiGovernanceChennaiPage.slug]: itilAiGovernanceChennaiPage,
  [certifiedAiGovernanceOfficerCaigoChennaiPage.slug]: certifiedAiGovernanceOfficerCaigoChennaiPage,
  [certifiedAiRiskOfficerCairoChennaiPage.slug]: certifiedAiRiskOfficerCairoChennaiPage,
  [certifiedAiSecurityOfficerCaisoChennaiPage.slug]: certifiedAiSecurityOfficerCaisoChennaiPage,
  [certifiedChiefArtificialIntelligenceOfficerCcaioChennaiPage.slug]: certifiedChiefArtificialIntelligenceOfficerCcaioChennaiPage,
  [certifiedDataProtectionEngineerCdpeChennaiPage.slug]: certifiedDataProtectionEngineerCdpeChennaiPage,
  [certifiedScrumMasterCsmChennaiPage.slug]: certifiedScrumMasterCsmChennaiPage,
  [certifiedBlockchainSecurityProfessionalChennaiPage.slug]: certifiedBlockchainSecurityProfessionalChennaiPage,
  [iso9001FoundationChennaiPage.slug]: iso9001FoundationChennaiPage,
  [itil4SpecialistCaiChennaiPage.slug]: itil4SpecialistCaiChennaiPage,
  [itil4SpecialistMsfChennaiPage.slug]: itil4SpecialistMsfChennaiPage,
  [itil4SpecialistPicChennaiPage.slug]: itil4SpecialistPicChennaiPage,
  [itilProductV5Page.slug]: itilProductV5Page,
  [itilProductV5ChennaiPage.slug]: itilProductV5ChennaiPage,
  [itilStrategyV5Page.slug]: itilStrategyV5Page,
  [itilStrategyV5ChennaiPage.slug]: itilStrategyV5ChennaiPage,
  [itilTransformationV5ChennaiPage.slug]: itilTransformationV5ChennaiPage,
  [prince2AgileFoundationChennaiPage.slug]: prince2AgileFoundationChennaiPage,
  [prince2PractitionerPage.slug]: prince2PractitionerPage,
  [prince2PractitionerChennaiPage.slug]: prince2PractitionerChennaiPage,
  [professionalScrumMasterIPsmIPage.slug]: professionalScrumMasterIPsmIPage,
  [professionalScrumMasterIPsmIChennaiPage.slug]: professionalScrumMasterIPsmIChennaiPage,
  [professionalScrumMasterIPsmIBengaluruPage.slug]: professionalScrumMasterIPsmIBengaluruPage,
  [professionalScrumMasterIPsmIKochiPage.slug]: professionalScrumMasterIPsmIKochiPage,
  [professionalScrumMasterIPsmIPunePage.slug]: professionalScrumMasterIPsmIPunePage,
  [professionalScrumMasterAdvancedPsmAChennaiPage.slug]: professionalScrumMasterAdvancedPsmAChennaiPage,
  [professionalScrumProductOwnerAdvancedPspoAChennaiPage.slug]: professionalScrumProductOwnerAdvancedPspoAChennaiPage,
  [professionalScrumProductOwnerIPspoIChennaiPage.slug]: professionalScrumProductOwnerIPspoIChennaiPage,
  [prince2FoundationHyderabadPage.slug]: prince2FoundationHyderabadPage,
  [itilFoundationHyderabadPage.slug]: itilFoundationHyderabadPage,
  [itilFoundationPunePage.slug]: itilFoundationPunePage,
  [itilFoundationKochiPage.slug]: itilFoundationKochiPage,
  [itilFoundationBengaluruPage.slug]: itilFoundationBengaluruPage,
  [itilFoundationBridgeHyderabadPage.slug]: itilFoundationBridgeHyderabadPage,
  [itilAiGovernanceBengaluruPage.slug]: itilAiGovernanceBengaluruPage,
  [itilAiGovernanceHyderabadPage.slug]: itilAiGovernanceHyderabadPage,
  [itilAiGovernancePunePage.slug]: itilAiGovernancePunePage,
  [itilAiGovernanceKochiPage.slug]: itilAiGovernanceKochiPage,
  [itil4SpecialistCaiHyderabadPage.slug]: itil4SpecialistCaiHyderabadPage,
  [itil4SpecialistPicHyderabadPage.slug]: itil4SpecialistPicHyderabadPage,
  [prince2PractitionerHyderabadPage.slug]: prince2PractitionerHyderabadPage,
  [prince2PractitionerBengaluruPage.slug]: prince2PractitionerBengaluruPage,
  [prince2PractitionerPunePage.slug]: prince2PractitionerPunePage,
  [prince2PractitionerKochiPage.slug]: prince2PractitionerKochiPage,
};

export function getCourseDetail(slug: string): CourseDetailContent | undefined {
  return courseDetailPages[slug];
}

const CITY_SLUG_SUFFIXES = [
  "-chennai",
  "-hyderabad",
  "-pune",
  "-kochi",
  "-bengaluru",
] as const;

/**
 * True when a catalog/explore slug has the new course-detail template
 * (exact match, shared catalogSlug, or a city landing for that course).
 */
export function hasCourseDetailTemplate(slug: string): boolean {
  if (courseDetailPages[slug]) return true;

  return Object.values(courseDetailPages).some((page) => {
    if (page.catalogSlug === slug) return true;
    return CITY_SLUG_SUFFIXES.some((suffix) => page.slug === `${slug}${suffix}`);
  });
}

/** Course-detail templates for a city slug suffix (e.g. `-chennai`, `-dubai`). */
export function listCityCourseDetails(slugSuffix: string): CourseDetailContent[] {
  return Object.values(courseDetailPages).filter((page) =>
    page.slug.endsWith(slugSuffix),
  );
}

/** All Chennai course-detail templates (slug ends with `-chennai`). */
export function listChennaiCourseDetails(): CourseDetailContent[] {
  return listCityCourseDetails("-chennai");
}

/** All Hyderabad course-detail templates (slug ends with `-hyderabad`). */
export function listHyderabadCourseDetails(): CourseDetailContent[] {
  return listCityCourseDetails("-hyderabad");
}

/** All Pune course-detail templates (slug ends with `-pune`). */
export function listPuneCourseDetails(): CourseDetailContent[] {
  return listCityCourseDetails("-pune");
}

/** All Kochi course-detail templates (slug ends with `-kochi`). */
export function listKochiCourseDetails(): CourseDetailContent[] {
  return listCityCourseDetails("-kochi");
}

/** All Bengaluru course-detail templates (slug ends with `-bengaluru`). */
export function listBengaluruCourseDetails(): CourseDetailContent[] {
  return listCityCourseDetails("-bengaluru");
}

function categoryLabel(page: CourseDetailContent): string {
  const crumb = page.breadcrumb.find(
    (item) => item.href === "/#exam-training" && item.label !== "Trainings",
  );
  return crumb?.label ?? page.breadcrumb[2]?.label ?? page.hero.eyebrow;
}

function citySuffixFromSlug(slug: string): string | null {
  if (slug.endsWith("-chennai")) return "-chennai";
  if (slug.endsWith("-hyderabad")) return "-hyderabad";
  if (slug.endsWith("-pune")) return "-pune";
  if (slug.endsWith("-kochi")) return "-kochi";
  if (slug.endsWith("-bengaluru")) return "-bengaluru";
  return null;
}

function catalogKey(page: CourseDetailContent): string {
  return page.catalogSlug ?? page.slug;
}

/**
 * Related template pages for internal linking.
 * 1) Same course family (shared catalogSlug / hub slug) — e.g. Bridge hub ↔ city pages
 * 2) Same city + category, then other courses in that city
 * 3) For hub pages (no city suffix), city landings for the same catalog
 */
export function getRelatedCityCourses(
  slug: string,
  limit = 6,
): CourseDetailContent[] {
  const current = courseDetailPages[slug];
  const suffix = citySuffixFromSlug(slug);
  const allOthers = Object.values(courseDetailPages).filter(
    (page) => page.slug !== slug,
  );
  if (!current) return allOthers.slice(0, limit);

  const key = catalogKey(current);
  const family = allOthers.filter(
    (page) =>
      catalogKey(page) === key ||
      page.slug === key ||
      page.catalogSlug === slug,
  );

  const cityPool = (
    suffix ? listCityCourseDetails(suffix) : allOthers
  ).filter((page) => page.slug !== slug);

  const category = categoryLabel(current);
  const sameCategory = cityPool.filter(
    (page) => categoryLabel(page) === category && !family.includes(page),
  );
  const rest = cityPool.filter(
    (page) =>
      categoryLabel(page) !== category &&
      !family.includes(page) &&
      !sameCategory.includes(page),
  );

  return [...family, ...sameCategory, ...rest].slice(0, limit);
}

/** @deprecated Prefer getRelatedCityCourses */
export function getRelatedChennaiCourses(
  slug: string,
  limit = 6,
): CourseDetailContent[] {
  return getRelatedCityCourses(slug, limit);
}
