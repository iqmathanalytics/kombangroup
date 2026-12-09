import { getRequestContext } from "@/lib/request-context";
import {
  resolveCourseSlug,
  trainingCalendarContent,
  type CalendarBatch,
} from "@/data/training-calendar";

export const CALENDAR_BATCHES_KEY = "training-calendar-batches";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

type CalendarKv = {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
};

/** In-memory fallback for `next dev` when KV binding is unavailable. */
let memoryBatches: CalendarBatch[] | null = null;

function seedBatches(): CalendarBatch[] {
  return structuredClone(trainingCalendarContent.batches);
}

function withCourseSlugs(batches: CalendarBatch[]): CalendarBatch[] {
  const seedById = new Map(
    trainingCalendarContent.batches.map((batch) => [batch.id, batch]),
  );

  return batches.map((batch) => {
    const fromSeed = seedById.get(batch.id)?.courseSlug;
    const courseSlug = resolveCourseSlug(
      batch.course,
      batch.courseSlug ?? fromSeed,
    );
    return courseSlug ? { ...batch, courseSlug } : batch;
  });
}

async function getKv(): Promise<CalendarKv | null> {
  const context = await getRequestContext();
  return (context?.env.CALENDAR_KV as CalendarKv | undefined) ?? null;
}

export function validateBatches(
  input: unknown,
): { ok: true; batches: CalendarBatch[] } | { ok: false; error: string } {
  if (!Array.isArray(input)) {
    return { ok: false, error: "batches must be an array." };
  }

  const batches: CalendarBatch[] = [];
  const seen = new Set<string>();

  for (const [index, row] of input.entries()) {
    if (!row || typeof row !== "object") {
      return { ok: false, error: `Batch ${index + 1} is invalid.` };
    }

    const candidate = row as Partial<CalendarBatch>;
    const id = typeof candidate.id === "string" ? candidate.id.trim() : "";
    const course =
      typeof candidate.course === "string" ? candidate.course.trim() : "";
    const category =
      typeof candidate.category === "string" ? candidate.category.trim() : "";
    const startDate =
      typeof candidate.startDate === "string" ? candidate.startDate.trim() : "";
    const endDate =
      typeof candidate.endDate === "string" ? candidate.endDate.trim() : "";
    const startTime =
      typeof candidate.startTime === "string" ? candidate.startTime.trim() : "";
    const endTime =
      typeof candidate.endTime === "string" ? candidate.endTime.trim() : "";
    const registrationOpen = Boolean(candidate.registrationOpen);

    if (!id || !course || !category) {
      return {
        ok: false,
        error: `Batch ${index + 1} requires id, course, and category.`,
      };
    }
    if (seen.has(id)) {
      return { ok: false, error: `Duplicate batch id: ${id}` };
    }
    seen.add(id);

    if (!DATE_RE.test(startDate) || !DATE_RE.test(endDate)) {
      return {
        ok: false,
        error: `Batch ${index + 1} dates must use YYYY-MM-DD.`,
      };
    }
    if (!TIME_RE.test(startTime) || !TIME_RE.test(endTime)) {
      return {
        ok: false,
        error: `Batch ${index + 1} times must use HH:mm.`,
      };
    }
    if (endDate < startDate) {
      return {
        ok: false,
        error: `Batch ${index + 1} endDate must be on or after startDate.`,
      };
    }

    const courseSlug =
      typeof candidate.courseSlug === "string" && candidate.courseSlug.trim()
        ? candidate.courseSlug.trim()
        : undefined;

    batches.push({
      id,
      course,
      ...(courseSlug ? { courseSlug } : {}),
      category,
      startDate,
      endDate,
      startTime,
      endTime,
      registrationOpen,
    });
  }

  return { ok: true, batches };
}

export async function getBatches(): Promise<CalendarBatch[]> {
  const kv = await getKv();
  if (kv) {
    const raw = await kv.get(CALENDAR_BATCHES_KEY, "json");
    if (raw) {
      const parsed = validateBatches(raw);
      if (parsed.ok) return withCourseSlugs(parsed.batches);
    }
    return seedBatches();
  }

  if (memoryBatches) return withCourseSlugs(structuredClone(memoryBatches));
  return seedBatches();
}

export async function saveBatches(batches: CalendarBatch[]): Promise<void> {
  const kv = await getKv();
  if (kv) {
    await kv.put(CALENDAR_BATCHES_KEY, JSON.stringify(batches));
    return;
  }
  memoryBatches = structuredClone(batches);
}
