import {
  INDIA_COUNTRY_CODE,
  INDIA_CURRENCY,
  REGION_PRICE_CURRENCY,
  currencyForCountry,
  type PricingBucket,
  type PricingRegion,
} from "@/data/pricing-defaults";
import { convertCurrency } from "@/lib/fx";
import {
  getCoursePricing,
  getPricingRegions,
} from "@/lib/pricing-store";

export type ResolvedCoursePrice = {
  amount: number;
  currency: string;
  amountLabel: string;
  /** List / original price when a discount is active for this visitor. */
  originalAmount?: number;
  originalAmountLabel?: string;
  note?: string;
  bucket: PricingBucket;
  country: string;
  /** True when FX failed and we fell back to the USD amount. */
  fallback: boolean;
};

export function normalizeCountryCode(raw: string | null | undefined): string {
  const code = (raw ?? "").trim().toUpperCase();
  if (!code || code === "XX" || code === "T1") return INDIA_COUNTRY_CODE;
  return code;
}

export function resolveBucket(
  countryCode: string,
  regions: PricingRegion[],
): PricingBucket {
  const code = normalizeCountryCode(countryCode);
  if (code === INDIA_COUNTRY_CODE) return "india";

  for (const region of regions) {
    if (region.isRestOfWorld) continue;
    if (region.countryCodes.includes(code)) return region.id;
  }

  const row = regions.find((region) => region.isRestOfWorld);
  if (row) return row.id;

  return "india";
}

function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${Math.round(amount).toLocaleString("en")}`;
  }
}

/**
 * Round converted FX prices up to the next 50
 * (…, 250, 300, 350, 400, …). Exact multiples stay as-is.
 */
export function roundConvertedPrice(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.ceil(amount / 50) * 50;
}

export async function resolveCoursePriceForCountry(
  courseSlug: string,
  countryCodeRaw: string | null | undefined,
): Promise<ResolvedCoursePrice | null> {
  const pricing = await getCoursePricing(courseSlug);
  if (!pricing) return null;

  const regions = await getPricingRegions();
  const country = normalizeCountryCode(countryCodeRaw);
  const bucket = resolveBucket(country, regions);

  if (bucket === "india") {
    const amount = pricing.india;
    const originalAmount =
      pricing.indiaOriginal != null && pricing.indiaOriginal > amount
        ? pricing.indiaOriginal
        : undefined;
    return {
      amount,
      currency: INDIA_CURRENCY,
      amountLabel: formatMoney(amount, INDIA_CURRENCY),
      ...(originalAmount != null
        ? {
            originalAmount,
            originalAmountLabel: formatMoney(originalAmount, INDIA_CURRENCY),
          }
        : {}),
      ...(pricing.note ? { note: pricing.note } : {}),
      bucket,
      country,
      fallback: false,
    };
  }

  const region = regions.find((r) => r.id === bucket);
  if (!region) return null;

  const usdAmount = Number(pricing.regionPrices[bucket] ?? 0);
  const visitorCurrency = currencyForCountry(country);

  if (visitorCurrency === REGION_PRICE_CURRENCY) {
    return {
      amount: usdAmount,
      currency: REGION_PRICE_CURRENCY,
      amountLabel: formatMoney(usdAmount, REGION_PRICE_CURRENCY),
      ...(pricing.note ? { note: pricing.note } : {}),
      bucket,
      country,
      fallback: false,
    };
  }

  const converted = await convertCurrency(
    usdAmount,
    REGION_PRICE_CURRENCY,
    visitorCurrency,
  );

  if (converted == null) {
    return {
      amount: usdAmount,
      currency: REGION_PRICE_CURRENCY,
      amountLabel: formatMoney(usdAmount, REGION_PRICE_CURRENCY),
      ...(pricing.note ? { note: pricing.note } : {}),
      bucket,
      country,
      fallback: true,
    };
  }

  const amount = roundConvertedPrice(converted);
  return {
    amount,
    currency: visitorCurrency,
    amountLabel: formatMoney(amount, visitorCurrency),
    ...(pricing.note ? { note: pricing.note } : {}),
    bucket,
    country,
    fallback: false,
  };
}

/** Read Cloudflare geo country from request headers. */
export function countryFromHeaders(headerStore: Headers): string {
  return normalizeCountryCode(
    headerStore.get("cf-ipcountry") ??
      headerStore.get("CF-IPCountry") ??
      headerStore.get("x-vercel-ip-country"),
  );
}
