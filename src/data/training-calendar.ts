import { content } from "@/data/content";

export type CalendarBatchStatus = "ongoing" | "upcoming" | "past";

export type CalendarBatch = {
  id: string;
  course: string;
  /** Matches `/trainings/[slug]` when set. */
  courseSlug?: string;
  category: string;
  startDate: string;
  endDate: string;
  /** 24h HH:mm in Asia/Kolkata */
  startTime: string;
  /** 24h HH:mm in Asia/Kolkata */
  endTime: string;
  registrationOpen: boolean;
};

export type CalendarCourseOption = {
  slug: string;
  name: string;
  category: string;
};

/** Sentinel for calendar batches that are not yet on the site. */
export const NEW_COURSE_OPTION_VALUE = "__new_course__";
export const NEW_COURSE_CATEGORY = "New Course";

/** All published training programmes for calendar admin selects. */
export function getCalendarCourseOptions(): CalendarCourseOption[] {
  const options: CalendarCourseOption[] = [];
  for (const category of content.examTraining.categories) {
    for (const program of category.programs) {
      if (!program.slug) continue;
      options.push({
        slug: program.slug,
        name: program.name,
        category: category.title,
      });
    }
  }
  return options;
}

/** Training category titles used on the public calendar filters. */
export function getCalendarCategories(): string[] {
  return [
    ...content.examTraining.categories.map((category) => category.title),
    NEW_COURSE_CATEGORY,
  ];
}

export type TrainingCalendarContent = {
  eyebrow: string;
  title: string;
  description: string;
  timezoneBar: {
    yourLabel: string;
    scheduleBaseLabel: string;
    selectLabel: string;
    searchPlaceholder: string;
    searchHint: string;
    suggestedLabel: string;
    noResults: string;
  };
  filters: {
    statusLabel: string;
    categoriesLabel: string;
    allActive: string;
    ongoing: string;
    upcoming: string;
    allCategories: string;
  };
  columns: {
    course: string;
    category: string;
    schedule: string;
    time: string;
    status: string;
    actions: string;
  };
  statusLabels: {
    ongoing: string;
    upcoming: string;
    past: string;
  };
  registerLabel: string;
  registerHint: string;
  closedLabel: string;
  closedHint: string;
  emptyMessage: string;
  batches: CalendarBatch[];
};

/** Derive status from ISO dates (YYYY-MM-DD) relative to today. */
export function getBatchStatus(
  startDate: string,
  endDate: string,
  today = new Date(),
): CalendarBatchStatus {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T23:59:59`);
  const now = new Date(today);
  now.setHours(12, 0, 0, 0);

  if (now < start) return "upcoming";
  if (now > end) return "past";
  return "ongoing";
}

/**
 * Public registration is available only for upcoming batches that are
 * still marked open. Ongoing and past batches are always closed.
 */
export function isBatchRegistrationOpen(
  batch: Pick<CalendarBatch, "startDate" | "endDate" | "registrationOpen">,
  today = new Date(),
): boolean {
  if (!batch.registrationOpen) return false;
  return getBatchStatus(batch.startDate, batch.endDate, today) === "upcoming";
}

/** Calendar display names → `/trainings/[slug]` when titles differ slightly. */
const COURSE_SLUG_BY_NAME: Record<string, string> = {
  "ITIL® Foundation (Version 5)": "itil-foundation",
  "ITIL® Version 5 Foundation": "itil-foundation",
  "ITIL® (Version 5) Foundation": "itil-foundation",
  "ITIL® Product": "itil-product-v5",
  "ITIL® Product (Version 5)": "itil-product-v5",
  "ITIL® Strategy": "itil-strategy-v5",
  "ITIL® Strategy (Version 5)": "itil-strategy-v5",
  "ITIL® Transformation": "itil-transformation-v5",
  "ITIL® Transformation Version 5": "itil-transformation-v5",
  "ITIL® Transformation (Version 5)": "itil-transformation-v5",
  "ITIL® AI Governance": "itil-ai-governance-v5",
  "ITIL® AI Governance Version 5": "itil-ai-governance-v5",
  "ITIL® AI Governance (Version 5)": "itil-ai-governance-v5",
  "ITIL Foundation Bridge Course (Version 5)": "itil-foundation-2",
  "ITIL Foundation Version 5 (Bridge Course)": "itil-foundation-2",
  "ITIL® Foundation Bridge (Version 5)": "itil-foundation-2",
  "SRE Foundation": "site-reliability-engineer",
  "Site Reliability Engineer": "site-reliability-engineer",
  "SRE Practitioner": "sre-practitioner",
  "PRINCE2® Foundation": "prince2-foundation",
  "PRINCE2® Practitioner": "prince2-practitioner",
  "ISO/IEC 27001 Lead Implementer": "iso-iec-27001-isms-lead-implementer",
  "ISO/IEC 27001 ISMS – Lead Implementer":
    "iso-iec-27001-isms-lead-implementer",
};

/** Resolve a training page slug for a calendar batch. */
export function resolveCourseSlug(
  course: string,
  courseSlug?: string,
): string | undefined {
  const explicit = courseSlug?.trim();
  if (explicit) return explicit;

  const fromName = COURSE_SLUG_BY_NAME[course.trim()];
  if (fromName) return fromName;

  const fromSeed = trainingCalendarContent.batches.find(
    (batch) => batch.course === course && batch.courseSlug,
  )?.courseSlug;
  return fromSeed;
}

export const trainingCalendarContent: TrainingCalendarContent = {
  eyebrow: "Schedules",
  title: "Global Training Calendar",
  description:
    "Explore our live calendar of upcoming training programmes. View scheduled sessions, check dates and timings, and contact us to confirm availability and reserve your place.",
  timezoneBar: {
    yourLabel: "Your time zone",
    scheduleBaseLabel: "Schedule base",
    selectLabel: "Display time zone",
    searchPlaceholder: "Search city or time zone…",
    searchHint: "Showing matching time zones",
    suggestedLabel: "Suggested — type to search all time zones",
    noResults: "No time zones match your search.",
  },
  filters: {
    statusLabel: "Status",
    categoriesLabel: "Categories",
    allActive: "All active",
    ongoing: "Ongoing",
    upcoming: "Upcoming",
    allCategories: "All categories",
  },
  columns: {
    course: "Course",
    category: "Category",
    schedule: "Schedule",
    time: "Time",
    status: "Status",
    actions: "Actions",
  },
  statusLabels: {
    ongoing: "Ongoing",
    upcoming: "Upcoming",
    past: "Past",
  },
  registerLabel: "Register",
  registerHint: "Open for registration",
  closedLabel: "Closed",
  closedHint: "Registration closed",
  emptyMessage:
    "No batches match these filters. Clear filters or enquire for a private cohort.",
  batches: [
    {
      id: "itil-f-oct",
      course: "ITIL® Foundation (Version 5)",
      courseSlug: "itil-foundation",
      category: "IT Service Management",
      startDate: "2026-10-28",
      endDate: "2026-10-30",
      startTime: "10:30",
      endTime: "15:30",
      registrationOpen: true,
    },
    {
      id: "itil-ai-nov",
      course: "ITIL® AI Governance",
      courseSlug: "itil-ai-governance-v5",
      category: "IT Service Management",
      startDate: "2026-11-09",
      endDate: "2026-11-11",
      startTime: "09:30",
      endTime: "17:30",
      registrationOpen: true,
    },
    {
      id: "itil-transform-nov",
      course: "ITIL® Transformation",
      courseSlug: "itil-transformation-v5",
      category: "IT Service Management",
      startDate: "2026-11-09",
      endDate: "2026-11-11",
      startTime: "09:30",
      endTime: "17:30",
      registrationOpen: true,
    },
    {
      id: "itil-bridge-nov",
      course: "ITIL Foundation Bridge Course (Version 5)",
      courseSlug: "itil-foundation-2",
      category: "IT Service Management",
      startDate: "2026-11-18",
      endDate: "2026-11-18",
      startTime: "10:00",
      endTime: "16:00",
      registrationOpen: true,
    },
    {
      id: "itil-f-dec",
      course: "ITIL® Foundation (Version 5)",
      courseSlug: "itil-foundation",
      category: "IT Service Management",
      startDate: "2026-12-08",
      endDate: "2026-12-10",
      startTime: "10:30",
      endTime: "15:30",
      registrationOpen: true,
    },
    {
      id: "prince2-f-dec",
      course: "PRINCE2® Foundation",
      courseSlug: "prince2-foundation",
      category: "Project Management",
      startDate: "2026-12-02",
      endDate: "2026-12-03",
      startTime: "09:30",
      endTime: "17:30",
      registrationOpen: true,
    },
    {
      id: "prince2-p-dec",
      course: "PRINCE2® Practitioner",
      courseSlug: "prince2-practitioner",
      category: "Project Management",
      startDate: "2026-12-04",
      endDate: "2026-12-05",
      startTime: "09:30",
      endTime: "17:30",
      registrationOpen: true,
    },
    {
      id: "iso27001-jan",
      course: "ISO/IEC 27001 Lead Implementer",
      courseSlug: "iso-iec-27001-isms-lead-implementer",
      category: "ISO",
      startDate: "2027-01-12",
      endDate: "2027-01-15",
      startTime: "09:30",
      endTime: "17:30",
      registrationOpen: true,
    },
  ],
};
