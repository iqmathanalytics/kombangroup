import { getRequestContext } from "@/lib/request-context";
import {
  COUNTRY_CURRENCY,
  INDIA_COUNTRY_CODE,
  defaultCoursePricing,
  defaultPricingRegions,
  type CoursePricing,
  type PricingRegion,
} from "@/data/pricing-defaults";

/** v2 keys — dynamic regions + ROW; region prices stored in USD. */
export const PRICING_REGIONS_KEY = "pricing-regions-v2";
export const PRICING_COURSES_KEY = "pricing-courses-v2";

type Kv = {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
};

let memoryRegions: PricingRegion[] | null = null;
let memoryCourses: CoursePricing[] | null = null;

async function getKv(): Promise<Kv | null> {
  const context = await getRequestContext();
  return (context?.env.CALENDAR_KV as Kv | undefined) ?? null;
}

function seedRegions(): PricingRegion[] {
  return structuredClone(defaultPricingRegions);
}

function seedCourses(): CoursePricing[] {
  return structuredClone(defaultCoursePricing);
}

function normalizeRegion(row: unknown): PricingRegion | null {
  if (!row || typeof row !== "object") return null;
  const candidate = row as Partial<PricingRegion>;
  const id = typeof candidate.id === "string" ? candidate.id.trim() : "";
  const name = typeof candidate.name === "string" ? candidate.name.trim() : "";
  if (!id || !name) return null;

  const isRestOfWorld = Boolean(candidate.isRestOfWorld);
  const countryCodes = Array.isArray(candidate.countryCodes)
    ? [
        ...new Set(
          candidate.countryCodes
            .filter((c): c is string => typeof c === "string")
            .map((c) => c.trim().toUpperCase())
            .filter(Boolean),
        ),
      ]
    : [];

  if (isRestOfWorld) {
    return { id, name, countryCodes: [], isRestOfWorld: true };
  }

  return { id, name, countryCodes };
}

export function validateRegions(
  input: unknown,
): { ok: true; regions: PricingRegion[] } | { ok: false; error: string } {
  if (!Array.isArray(input) || input.length < 1) {
    return { ok: false, error: "At least one region is required." };
  }

  const regions: PricingRegion[] = [];
  const usedCountries = new Set<string>([INDIA_COUNTRY_CODE]);
  let rowCount = 0;

  for (const row of input) {
    const normalized = normalizeRegion(row);
    if (!normalized) {
      return { ok: false, error: "Invalid region entry." };
    }
    if (regions.some((r) => r.id === normalized.id)) {
      return { ok: false, error: `Duplicate region id: ${normalized.id}` };
    }

    if (normalized.isRestOfWorld) {
      rowCount += 1;
      if (rowCount > 1) {
        return {
          ok: false,
          error: "Only one Rest of the World region is allowed.",
        };
      }
      regions.push(normalized);
      continue;
    }

    if (normalized.countryCodes.length === 0) {
      return {
        ok: false,
        error: `Region “${normalized.name}” needs at least one country.`,
      };
    }

    for (const code of normalized.countryCodes) {
      if (code === INDIA_COUNTRY_CODE) {
        return { ok: false, error: "India cannot be assigned to a region." };
      }
      if (!COUNTRY_CURRENCY[code]) {
        return { ok: false, error: `Unsupported country code: ${code}` };
      }
      if (usedCountries.has(code)) {
        return {
          ok: false,
          error: `Country ${code} appears in more than one region.`,
        };
      }
      usedCountries.add(code);
    }

    regions.push(normalized);
  }

  regions.sort((a, b) => {
    if (a.isRestOfWorld && !b.isRestOfWorld) return 1;
    if (!a.isRestOfWorld && b.isRestOfWorld) return -1;
    return a.name.localeCompare(b.name);
  });

  return { ok: true, regions };
}

function normalizeCourseRow(raw: unknown): CoursePricing | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Record<string, unknown>;
  const courseSlug =
    typeof candidate.courseSlug === "string" ? candidate.courseSlug.trim() : "";
  if (!courseSlug) return null;

  const india = Number(candidate.india);
  if (!Number.isFinite(india) || india < 0) return null;

  const regionPrices: Record<string, number> = {};

  if (
    candidate.regionPrices &&
    typeof candidate.regionPrices === "object" &&
    !Array.isArray(candidate.regionPrices)
  ) {
    for (const [key, value] of Object.entries(
      candidate.regionPrices as Record<string, unknown>,
    )) {
      const amount = Number(value);
      if (Number.isFinite(amount) && amount >= 0) {
        regionPrices[key] = amount;
      }
    }
  } else {
    const legacy: Array<[string, unknown]> = [
      ["region-1", candidate.region1],
      ["region-2", candidate.region2],
      ["region-3", candidate.region3],
    ];
    for (const [key, value] of legacy) {
      const amount = Number(value);
      if (Number.isFinite(amount) && amount >= 0) {
        regionPrices[key] = amount;
      }
    }
    if (regionPrices["region-1"] != null && regionPrices.row == null) {
      regionPrices.row = regionPrices["region-1"];
    }
  }

  const note =
    typeof candidate.note === "string" && candidate.note.trim()
      ? candidate.note.trim()
      : undefined;

  const indiaOriginalRaw = Number(candidate.indiaOriginal);
  // Keep a list price only when it is strictly higher than the selling price.
  // Equal or lower values are treated as "no discount" so legacy/seed data
  // cannot block an otherwise valid admin save.
  const indiaOriginal =
    Number.isFinite(indiaOriginalRaw) &&
    indiaOriginalRaw > 0 &&
    indiaOriginalRaw > india
      ? indiaOriginalRaw
      : undefined;

  return {
    courseSlug,
    india,
    ...(indiaOriginal != null ? { indiaOriginal } : {}),
    regionPrices,
    ...(note ? { note } : {}),
    enabled: Boolean(candidate.enabled),
  };
}

export function validateCoursePricing(
  input: unknown,
): { ok: true; courses: CoursePricing[] } | { ok: false; error: string } {
  if (!Array.isArray(input)) {
    return { ok: false, error: "courses must be an array." };
  }

  const courses: CoursePricing[] = [];
  const seen = new Set<string>();

  for (const [index, row] of input.entries()) {
    const normalized = normalizeCourseRow(row);
    if (!normalized) {
      return { ok: false, error: `Course price ${index + 1} is invalid.` };
    }
    if (seen.has(normalized.courseSlug)) {
      return {
        ok: false,
        error: `Duplicate course slug: ${normalized.courseSlug}`,
      };
    }
    // Reject only when the admin explicitly set a list price below selling.
    // Equal / blank originals are normalized away above and must not fail save.
    const rawOriginal = Number(
      row && typeof row === "object"
        ? (row as Record<string, unknown>).indiaOriginal
        : undefined,
    );
    if (
      Number.isFinite(rawOriginal) &&
      rawOriginal > 0 &&
      normalized.india > 0 &&
      rawOriginal < normalized.india
    ) {
      return {
        ok: false,
        error: `${normalized.courseSlug}: original India price must be higher than the selling price (or leave original blank / 0).`,
      };
    }
    seen.add(normalized.courseSlug);
    courses.push(normalized);
  }

  return { ok: true, courses };
}

export async function getPricingRegions(): Promise<PricingRegion[]> {
  const kv = await getKv();
  if (kv) {
    const raw = await kv.get(PRICING_REGIONS_KEY, "json");
    if (raw) {
      const parsed = validateRegions(raw);
      if (parsed.ok) return parsed.regions;
    }
    return seedRegions();
  }
  if (memoryRegions) return structuredClone(memoryRegions);
  return seedRegions();
}

export async function savePricingRegions(
  regions: PricingRegion[],
): Promise<void> {
  const kv = await getKv();
  if (kv) {
    await kv.put(PRICING_REGIONS_KEY, JSON.stringify(regions));
    return;
  }
  memoryRegions = structuredClone(regions);
}

function sanitizeCoursePricing(row: CoursePricing): CoursePricing {
  if (row.indiaOriginal == null || row.indiaOriginal > row.india) {
    return row;
  }
  const { indiaOriginal: _unused, ...rest } = row;
  return rest;
}

function mergeCoursePricing(stored: CoursePricing[]): CoursePricing[] {
  const bySlug = new Map(stored.map((row) => [row.courseSlug, row]));
  const merged = seedCourses().map((seed) => {
    const existing = bySlug.get(seed.courseSlug);
    if (!existing) return sanitizeCoursePricing(seed);
    return sanitizeCoursePricing({
      ...seed,
      ...existing,
      regionPrices: {
        ...seed.regionPrices,
        ...existing.regionPrices,
      },
    });
  });
  for (const row of stored) {
    if (!merged.some((m) => m.courseSlug === row.courseSlug)) {
      merged.push(sanitizeCoursePricing(row));
    }
  }
  return merged;
}

export async function getCoursePricingList(): Promise<CoursePricing[]> {
  const kv = await getKv();
  if (kv) {
    const raw = await kv.get(PRICING_COURSES_KEY, "json");
    if (raw) {
      const parsed = validateCoursePricing(raw);
      if (parsed.ok) return mergeCoursePricing(parsed.courses);
    }
    return seedCourses();
  }
  if (memoryCourses) return mergeCoursePricing(structuredClone(memoryCourses));
  return seedCourses();
}

export async function saveCoursePricingList(
  courses: CoursePricing[],
): Promise<void> {
  const kv = await getKv();
  if (kv) {
    await kv.put(PRICING_COURSES_KEY, JSON.stringify(courses));
    return;
  }
  memoryCourses = structuredClone(courses);
}

export async function getCoursePricing(
  slug: string,
): Promise<CoursePricing | undefined> {
  const list = await getCoursePricingList();
  return list.find((c) => c.courseSlug === slug && c.enabled);
}
