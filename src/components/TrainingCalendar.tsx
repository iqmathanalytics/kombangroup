"use client";

import { Globe } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Container } from "@/components/Container";
import { RegisterModal } from "@/components/course/RegisterModal";
import { TimezonePicker } from "@/components/TimezonePicker";
import {
  getBatchStatus,
  isBatchRegistrationOpen,
  resolveCourseSlug,
  trainingCalendarContent,
  type CalendarBatch,
  type CalendarBatchStatus,
} from "@/data/training-calendar";
import {
  SCHEDULE_BASE_TIMEZONE,
  detectUserTimezone,
  formatTimeRangeInZone,
  formatTimezoneLabel,
} from "@/lib/timezone";

type StatusFilter = "all" | "ongoing" | "upcoming";

function formatSchedule(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  if (startDate === endDate) return fmt(start);
  return `${fmt(start)} – ${fmt(end)}`;
}

function statusPillClass(status: CalendarBatchStatus) {
  if (status === "ongoing") {
    return "border-gold/40 bg-ivory text-gold-dark";
  }
  if (status === "upcoming") {
    return "border-line bg-white text-ink/70";
  }
  return "border-line bg-ivory text-ink/45";
}

function CourseName({ batch }: { batch: CalendarBatch }) {
  const slug = resolveCourseSlug(batch.course, batch.courseSlug);
  if (!slug) {
    return <>{batch.course}</>;
  }

  return (
    <Link
      href={`/trainings/${slug}`}
      className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-gold-dark hover:decoration-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {batch.course}
    </Link>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-[6px] border px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        active
          ? "border-black bg-black text-white"
          : "border-line bg-white text-ink/75 hover:border-gold"
      }`}
    >
      {children}
    </button>
  );
}

function CountBadge({ value, active }: { value: number; active: boolean }) {
  return (
    <span
      className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
        active ? "bg-white/20 text-white" : "bg-ink/8 text-ink/55"
      }`}
    >
      {value}
    </span>
  );
}

function BatchActions({
  batch,
  registerLabel,
  registerHint,
  closedLabel,
  closedHint,
  onRegister,
}: {
  batch: CalendarBatch;
  registerLabel: string;
  registerHint: string;
  closedLabel: string;
  closedHint: string;
  onRegister: (courseTitle: string) => void;
}) {
  // Ongoing (and past) batches always show as closed, even if admin left the flag open.
  if (!isBatchRegistrationOpen(batch)) {
    return (
      <div>
        <span className="inline-flex h-9 items-center rounded-[6px] border border-line bg-ivory px-3 text-xs font-medium text-ink/45">
          {closedLabel}
        </span>
        <p className="mt-1.5 text-[11px] text-ink/45">{closedHint}</p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => onRegister(batch.course)}
        className="inline-flex h-9 items-center justify-center rounded-[6px] border border-transparent bg-black px-3 text-xs font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {registerLabel}
      </button>
      <p className="mt-1.5 text-[11px] text-ink/50">{registerHint}</p>
    </div>
  );
}

export function TrainingCalendar() {
  const data = trainingCalendarContent;
  const [batches, setBatches] = useState<CalendarBatch[]>(data.batches);
  const [batchesLoading, setBatchesLoading] = useState(true);
  const [batchesError, setBatchesError] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [detectedZone, setDetectedZone] = useState(SCHEDULE_BASE_TIMEZONE);
  const [selectedZone, setSelectedZone] = useState(SCHEDULE_BASE_TIMEZONE);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerCourse, setRegisterCourse] = useState("");

  function openRegister(courseTitle: string) {
    setRegisterCourse(courseTitle);
    setRegisterOpen(true);
  }

  function closeRegister() {
    setRegisterOpen(false);
  }

  useEffect(() => {
    const zone = detectUserTimezone();
    setDetectedZone(zone);
    setSelectedZone(zone);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadBatches() {
      setBatchesLoading(true);
      setBatchesError("");
      try {
        const response = await fetch("/api/calendar", {
          signal: AbortSignal.timeout(8000),
        });
        const payload = (await response.json()) as {
          ok?: boolean;
          batches?: CalendarBatch[];
        };
        if (!response.ok || !payload.ok || !payload.batches) {
          throw new Error("Calendar unavailable");
        }
        if (!cancelled) setBatches(payload.batches);
      } catch {
        if (!cancelled) {
          setBatches(data.batches);
          setBatchesError(
            "Showing sample schedule. Live calendar could not be loaded.",
          );
        }
      } finally {
        if (!cancelled) setBatchesLoading(false);
      }
    }

    void loadBatches();
    return () => {
      cancelled = true;
    };
  }, [data.batches]);

  const suggestedZones = useMemo(
    () => [detectedZone, SCHEDULE_BASE_TIMEZONE, selectedZone],
    [detectedZone, selectedZone],
  );

  const enriched = useMemo(
    () =>
      batches.map((batch) => ({
        ...batch,
        status: getBatchStatus(batch.startDate, batch.endDate),
      })),
    [batches],
  );

  const activeBatches = useMemo(
    () => enriched.filter((batch) => batch.status !== "past"),
    [enriched],
  );

  const statusCounts = useMemo(() => {
    const ongoing = activeBatches.filter((b) => b.status === "ongoing").length;
    const upcoming = activeBatches.filter((b) => b.status === "upcoming").length;
    return {
      all: ongoing + upcoming,
      ongoing,
      upcoming,
    };
  }, [activeBatches]);

  const statusFiltered = useMemo(() => {
    if (statusFilter === "all") return activeBatches;
    return activeBatches.filter((batch) => batch.status === statusFilter);
  }, [activeBatches, statusFilter]);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const batch of statusFiltered) {
      map.set(batch.category, (map.get(batch.category) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [statusFiltered]);

  const filtered = useMemo(() => {
    const list =
      categoryFilter === "all"
        ? statusFiltered
        : statusFiltered.filter((batch) => batch.category === categoryFilter);
    return [...list].sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [categoryFilter, statusFiltered]);

  const scheduleNote = `Dates based on ${formatTimezoneLabel(SCHEDULE_BASE_TIMEZONE)}`;
  const timeNote = `Time shown in ${formatTimezoneLabel(selectedZone)}`;

  return (
    <section className="bg-white py-10 sm:py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
            {data.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl">
            {data.title}
          </h1>
          <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
          <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base">
            {data.description}
          </p>
          {batchesLoading ? (
            <p className="mt-3 text-sm text-ink/50">Loading schedule…</p>
          ) : null}
          {batchesError ? (
            <p className="mt-3 text-sm text-ink/50">{batchesError}</p>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-[8px] border border-line bg-ivory p-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <p className="inline-flex max-w-full items-center gap-2 rounded-[6px] border border-line bg-white px-3 py-2 text-xs text-ink/75 sm:text-sm">
              <Globe aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
              <span className="truncate">
                <span className="font-medium text-ink">
                  {data.timezoneBar.yourLabel}:
                </span>{" "}
                {formatTimezoneLabel(detectedZone)}
              </span>
            </p>
            <p className="inline-flex max-w-full items-center rounded-[6px] border border-line bg-white px-3 py-2 text-xs text-ink/75 sm:text-sm">
              <span className="truncate">
                <span className="font-medium text-ink">
                  {data.timezoneBar.scheduleBaseLabel}:
                </span>{" "}
                {formatTimezoneLabel(SCHEDULE_BASE_TIMEZONE)}
              </span>
            </p>
          </div>

          <TimezonePicker
            value={selectedZone}
            onChange={setSelectedZone}
            suggested={suggestedZones}
            labels={{
              selectLabel: data.timezoneBar.selectLabel,
              searchPlaceholder: data.timezoneBar.searchPlaceholder,
              searchHint: data.timezoneBar.searchHint,
              suggestedLabel: data.timezoneBar.suggestedLabel,
              noResults: data.timezoneBar.noResults,
            }}
          />
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink/45">
              {data.filters.statusLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <FilterPill
                active={statusFilter === "all"}
                onClick={() => setStatusFilter("all")}
              >
                {data.filters.allActive}
                <CountBadge value={statusCounts.all} active={statusFilter === "all"} />
              </FilterPill>
              <FilterPill
                active={statusFilter === "ongoing"}
                onClick={() => setStatusFilter("ongoing")}
              >
                {data.filters.ongoing}
                <CountBadge
                  value={statusCounts.ongoing}
                  active={statusFilter === "ongoing"}
                />
              </FilterPill>
              <FilterPill
                active={statusFilter === "upcoming"}
                onClick={() => setStatusFilter("upcoming")}
              >
                {data.filters.upcoming}
                <CountBadge
                  value={statusCounts.upcoming}
                  active={statusFilter === "upcoming"}
                />
              </FilterPill>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink/45">
              {data.filters.categoriesLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <FilterPill
                active={categoryFilter === "all"}
                onClick={() => setCategoryFilter("all")}
              >
                {data.filters.allCategories}
                <CountBadge
                  value={statusFiltered.length}
                  active={categoryFilter === "all"}
                />
              </FilterPill>
              {categories.map(([category, count]) => (
                <FilterPill
                  key={category}
                  active={categoryFilter === category}
                  onClick={() => setCategoryFilter(category)}
                >
                  {category}
                  <CountBadge
                    value={count}
                    active={categoryFilter === category}
                  />
                </FilterPill>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[8px] border border-line bg-white sm:mt-10">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-black text-white">
                <tr>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.course}
                  </th>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.category}
                  </th>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.schedule}
                    <span className="mt-1 block font-sans text-[10px] font-normal normal-case tracking-normal text-white/55">
                      {scheduleNote}
                    </span>
                  </th>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.time}
                    <span className="mt-1 block font-sans text-[10px] font-normal normal-case tracking-normal text-white/55">
                      {timeNote}
                    </span>
                  </th>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.status}
                  </th>
                  <th className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                    {data.columns.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((batch) => (
                  <tr key={batch.id} className="border-t border-line align-top">
                    <td className="px-4 py-4 font-medium text-ink">
                      <CourseName batch={batch} />
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-[6px] border border-line bg-ivory px-2 py-1 text-xs font-medium text-ink/70">
                        {batch.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-ink/75">
                      {formatSchedule(batch.startDate, batch.endDate)}
                    </td>
                    <td className="px-4 py-4 text-ink/75">
                      {formatTimeRangeInZone(
                        batch.startDate,
                        batch.startTime,
                        batch.endTime,
                        selectedZone,
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-[6px] border px-2.5 py-1 text-xs font-medium ${statusPillClass(batch.status)}`}
                      >
                        {data.statusLabels[batch.status]}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <BatchActions
                        batch={batch}
                        registerLabel={data.registerLabel}
                        registerHint={data.registerHint}
                        closedLabel={data.closedLabel}
                        closedHint={data.closedHint}
                        onRegister={openRegister}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line md:hidden">
            {filtered.map((batch) => (
              <li key={batch.id} className="space-y-3 p-4">
                <div>
                  <p className="font-heading text-base font-semibold text-ink">
                    <CourseName batch={batch} />
                  </p>
                  <span className="mt-2 inline-flex rounded-[6px] border border-line bg-ivory px-2 py-1 text-xs font-medium text-ink/70">
                    {batch.category}
                  </span>
                </div>
                <dl className="space-y-1.5 text-sm text-ink/70">
                  <div>
                    <dt className="inline font-medium text-ink">
                      {data.columns.schedule}:{" "}
                    </dt>
                    <dd className="inline">
                      {formatSchedule(batch.startDate, batch.endDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-ink">
                      {data.columns.time}:{" "}
                    </dt>
                    <dd className="inline">
                      {formatTimeRangeInZone(
                        batch.startDate,
                        batch.startTime,
                        batch.endTime,
                        selectedZone,
                      )}
                    </dd>
                  </div>
                  <div className="pt-1">
                    <span
                      className={`inline-flex rounded-[6px] border px-2.5 py-1 text-xs font-medium ${statusPillClass(batch.status)}`}
                    >
                      {data.statusLabels[batch.status]}
                    </span>
                  </div>
                </dl>
                <BatchActions
                  batch={batch}
                  registerLabel={data.registerLabel}
                  registerHint={data.registerHint}
                  closedLabel={data.closedLabel}
                  closedHint={data.closedHint}
                  onRegister={openRegister}
                />
              </li>
            ))}
          </ul>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8 text-sm text-ink/60">{data.emptyMessage}</p>
        ) : null}
      </Container>

      <RegisterModal
        open={registerOpen}
        courseTitle={registerCourse}
        onClose={closeRegister}
      />
    </section>
  );
}
