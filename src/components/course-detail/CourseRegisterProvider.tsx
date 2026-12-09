"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { RegisterModal } from "@/components/course/RegisterModal";
import {
  getBatchStatus,
  resolveCourseSlug,
  type CalendarBatch,
  type CalendarBatchStatus,
} from "@/data/training-calendar";
import type { ResolvedCoursePrice } from "@/lib/pricing-resolve";

export type DetailBatch = CalendarBatch & { status: CalendarBatchStatus };

type CourseRegisterContextValue = {
  courseTitle: string;
  batches: DetailBatch[];
  batchesLoaded: boolean;
  pricing: ResolvedCoursePrice | null;
  selectedBatchId: string;
  setSelectedBatchId: (id: string) => void;
  /** Desktop: focus the sticky card. Mobile: open the registration sheet. */
  requestRegister: (batchId?: string) => void;
  registerCardFocus: (focus: (() => void) | null) => void;
};

const CourseRegisterContext = createContext<CourseRegisterContextValue | null>(
  null,
);

const PRICE_TIMEOUT_MS = 4000;
const CALENDAR_TIMEOUT_MS = 8000;

export function formatBatchRange(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const day = new Intl.DateTimeFormat("en-GB", { day: "numeric" });
  const full = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  if (startDate === endDate) return full.format(start);
  if (
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear()
  ) {
    return `${day.format(start)}–${full.format(end)}`;
  }
  return `${full.format(start)} – ${full.format(end)}`;
}

export function CourseRegisterProvider({
  slug,
  courseTitle,
  children,
}: {
  slug: string;
  courseTitle: string;
  children: ReactNode;
}) {
  const [batches, setBatches] = useState<DetailBatch[]>([]);
  const [batchesLoaded, setBatchesLoaded] = useState(false);
  const [pricing, setPricing] = useState<ResolvedCoursePrice | null>(null);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const cardFocusRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), PRICE_TIMEOUT_MS);
    fetch(`/api/pricing?course=${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const payload = (await response.json()) as {
          ok?: boolean;
          pricing?: ResolvedCoursePrice | null;
        };
        return payload.ok ? (payload.pricing ?? null) : null;
      })
      .then((next) => {
        if (next) setPricing(next);
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timer));

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/calendar", { signal: AbortSignal.timeout(CALENDAR_TIMEOUT_MS) })
      .then(async (response) => {
        if (!response.ok) return [];
        const payload = (await response.json()) as {
          ok?: boolean;
          batches?: CalendarBatch[];
        };
        return payload.ok ? (payload.batches ?? []) : [];
      })
      .catch(() => [] as CalendarBatch[])
      .then((all) => {
        if (cancelled) return;
        const mine = all
          .filter((batch) => resolveCourseSlug(batch.course, batch.courseSlug) === slug)
          .map((batch) => ({
            ...batch,
            status: getBatchStatus(batch.startDate, batch.endDate),
          }))
          .filter((batch) => batch.status !== "past")
          .sort((a, b) => a.startDate.localeCompare(b.startDate));
        setBatches(mine);
        setBatchesLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const registerCardFocus = useCallback((focus: (() => void) | null) => {
    cardFocusRef.current = focus;
  }, []);

  const requestRegister = useCallback((batchId?: string) => {
    if (batchId !== undefined) setSelectedBatchId(batchId);
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (desktop && cardFocusRef.current) {
      cardFocusRef.current();
      return;
    }
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const modalTitle = useMemo(() => {
    const batch = batches.find((item) => item.id === selectedBatchId);
    if (!batch) return courseTitle;
    return `${courseTitle} — ${formatBatchRange(batch.startDate, batch.endDate)}`;
  }, [batches, courseTitle, selectedBatchId]);

  const value = useMemo<CourseRegisterContextValue>(
    () => ({
      courseTitle,
      batches,
      batchesLoaded,
      pricing,
      selectedBatchId,
      setSelectedBatchId,
      requestRegister,
      registerCardFocus,
    }),
    [
      batches,
      batchesLoaded,
      courseTitle,
      pricing,
      registerCardFocus,
      requestRegister,
      selectedBatchId,
    ],
  );

  return (
    <CourseRegisterContext.Provider value={value}>
      {children}
      <RegisterModal open={modalOpen} courseTitle={modalTitle} onClose={closeModal} />
    </CourseRegisterContext.Provider>
  );
}

export function useCourseRegister() {
  const context = useContext(CourseRegisterContext);
  if (!context) {
    throw new Error("useCourseRegister must be used inside CourseRegisterProvider");
  }
  return context;
}
