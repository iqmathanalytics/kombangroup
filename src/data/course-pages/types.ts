export type CourseDetailIcon =
  | "clock"
  | "monitor"
  | "map-pin"
  | "shuffle"
  | "ticket"
  | "book-open"
  | "graduation-cap"
  | "headset"
  | "award"
  | "workflow"
  | "target"
  | "briefcase"
  | "route"
  | "users"
  | "user-check"
  | "building"
  | "layers"
  | "badge-check"
  | "shield-check"
  | "list-checks"
  | "network"
  | "gauge"
  | "compass";

export type CourseDetailFact = {
  icon: CourseDetailIcon;
  label: string;
};

export type CourseDetailSectionHeading = {
  eyebrow: string;
  title: string;
  lead?: string;
};

export type CourseDetailCard = {
  title: string;
  body: string;
  icon?: CourseDetailIcon;
};

export type CourseDetailAcronymPart = {
  /** Highlighted letters, e.g. "P" or "IN". */
  key: string;
  rest: string;
};

export type CourseDetailLearnItem = {
  tag: string;
  body: string;
};

export type CourseDetailExamRow = {
  label: string;
  value: string;
};

export type CourseDetailExamStat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};

export type CourseDetailFaq = {
  question: string;
  answer: string;
};

export type CourseDetailNavItem = {
  id: string;
  label: string;
};

export type CourseDetailContent = {
  /** Public page slug (`/trainings/[slug]`). */
  slug: string;
  /**
   * Course catalog slug used for pricing + calendar batches.
   * Defaults to `slug` when omitted — use when a city landing shares a parent course.
   */
  catalogSlug?: string;
  /** Used in registration emails and the mobile form title. */
  registerTitle: string;
  breadcrumb: { label: string; href?: string }[];
  navLabel: string;
  nav: CourseDetailNavItem[];
  hero: {
    eyebrow: string;
    title: string;
    headline: string;
    lead: string;
    facts: CourseDetailFact[];
    primaryCtaLabel: string;
    secondaryCta: { label: string; href: string };
  };
  overview: CourseDetailSectionHeading & {
    highlight: string;
    paragraphs: string[];
  };
  /**
   * Optional city/venue section (e.g. Chennai office address).
   * Rendered immediately before Duration & Delivery when present.
   */
  location?: CourseDetailSectionHeading & {
    paragraphs: string[];
    addressIntro?: string;
    addressTitle?: string;
    addressLines?: string[];
    /** Optional cards (e.g. online / flexible arrangements for cities without a fixed venue). */
    options?: CourseDetailCard[];
    notes?: string[];
  };
  whatIs: CourseDetailSectionHeading & {
    acronym: CourseDetailAcronymPart[];
    acronymSuffix: string;
    acronymCaption: string;
    cards: CourseDetailCard[];
  };
  learn: CourseDetailSectionHeading & {
    items: CourseDetailLearnItem[];
  };
  syllabus: CourseDetailSectionHeading & {
    moduleLabel: string;
    topics: string[];
  };
  audience: CourseDetailSectionHeading & {
    items: CourseDetailFact[];
  };
  eligibility: CourseDetailSectionHeading & {
    body: string;
    facts: string[];
  };
  delivery: CourseDetailSectionHeading & {
    stats: { value: number; unit: string }[];
    options: (CourseDetailCard & { ctaLabel?: string })[];
    /** Optional summary lines under the delivery options (duration, modes, etc.). */
    notes?: string[];
  };
  exam: CourseDetailSectionHeading & {
    stats: CourseDetailExamStat[];
    tableCaption: string;
    columns: [string, string];
    rows: CourseDetailExamRow[];
    notes: CourseDetailCard[];
  };
  fees: CourseDetailSectionHeading & {
    priceLabel: string;
    taxNote: string;
    priceFallback: string;
    includesLabel: string;
    includes: string[];
    ctaLabel: string;
  };
  why: CourseDetailSectionHeading & {
    items: CourseDetailCard[];
  };
  schedule: CourseDetailSectionHeading & {
    columns: {
      batch: string;
      start: string;
      end: string;
      time: string;
      status: string;
      action: string;
    };
    statusLabels: { open: string; ongoing: string; closed: string };
    registerLabel: string;
    closedLabel: string;
    loadingLabel: string;
    emptyMessage: string;
    calendarLink: { label: string; href: string };
    timezoneNote: string;
  };
  features: CourseDetailSectionHeading & {
    items: CourseDetailCard[];
  };
  faq: CourseDetailSectionHeading & {
    items: CourseDetailFaq[];
  };
  reviews: CourseDetailSectionHeading & {
    prevLabel: string;
    nextLabel: string;
    pauseLabel: string;
    playLabel: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    lead: string;
    points: string[];
    registerLabel: string;
    callLabel: string;
    phone: string;
  };
  enquiry: {
    eyebrow: string;
    title: string;
    priceNote: string;
    /** Accessible label for the struck-through list price (amount comes from admin pricing). */
    originalPriceLabel: string;
    saveLabel: string;
    nextBatchLabel: string;
    modeLabel: string;
    modes: string[];
    batchLabel: string;
    batchUnsure: string;
    personaLabel: string;
    submitLabel: string;
    submittingLabel: string;
    privacyNote: string;
    talkLabel: string;
    mobileBarLabel: string;
  };
};
