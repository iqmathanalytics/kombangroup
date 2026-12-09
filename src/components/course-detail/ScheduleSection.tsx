"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  formatBatchRange,
  useCourseRegister,
  type DetailBatch,
} from "@/components/course-detail/CourseRegisterProvider";
import { DetailSection } from "@/components/course-detail/DetailSection";
import { RegisterButton } from "@/components/course-detail/RegisterButton";
import type { CourseDetailContent } from "@/data/course-pages/types";
import { isBatchRegistrationOpen } from "@/data/training-calendar";
import { formatTimeRangeInZone, SCHEDULE_BASE_TIMEZONE } from "@/lib/timezone";

type Schedule = CourseDetailContent["schedule"];

function formatDay(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function batchState(batch: DetailBatch, schedule: Schedule) {
  if (isBatchRegistrationOpen(batch)) {
    return { open: true, label: schedule.statusLabels.open };
  }
  if (batch.status === "ongoing") return { open: false, label: schedule.statusLabels.ongoing };
  return { open: false, label: schedule.statusLabels.closed };
}

function StatusPill({ open, label }: { open: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px] font-medium ${
        open ? "border-gold/40 bg-ivory text-gold-dark" : "border-line bg-white text-ink/45"
      }`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${open ? "detail-pulse bg-gold" : "bg-ink/25"}`}
      />
      {label}
    </span>
  );
}

function BatchAction({ batch, schedule }: { batch: DetailBatch; schedule: Schedule }) {
  const state = batchState(batch, schedule);
  if (!state.open) {
    return (
      <span className="inline-flex h-9 items-center rounded-[6px] border border-line px-4 text-xs font-medium text-ink/40">
        {schedule.closedLabel}
      </span>
    );
  }
  return <RegisterButton label={schedule.registerLabel} batchId={batch.id} size="sm" />;
}

export function ScheduleSection({ schedule }: { schedule: Schedule }) {
  const { batches, batchesLoaded } = useCourseRegister();
  const time = (batch: DetailBatch) =>
    formatTimeRangeInZone(batch.startDate, batch.startTime, batch.endTime, SCHEDULE_BASE_TIMEZONE);

  return (
    <DetailSection id="schedule" heading={schedule}>
      {!batchesLoaded ? (
        <div className="space-y-3" aria-live="polite">
          <p className="sr-only">{schedule.loadingLabel}</p>
          {[0, 1].map((key) => (
            <div key={key} className="h-16 animate-pulse rounded-[8px] border border-line bg-ivory" />
          ))}
        </div>
      ) : batches.length === 0 ? (
        <Reveal>
          <div className="flex flex-col gap-5 rounded-[8px] border border-dashed border-gold/50 bg-ivory p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-lg text-sm leading-relaxed text-ink/70">{schedule.emptyMessage}</p>
            <RegisterButton label={schedule.registerLabel} className="shrink-0 self-start sm:self-auto" />
          </div>
        </Reveal>
      ) : (
        <Reveal>
          <div className="hidden overflow-hidden rounded-[8px] border border-line @2xl:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">{schedule.title}</caption>
              <thead className="bg-ivory">
                <tr className="text-[11px] uppercase tracking-[0.14em] text-ink/50">
                  <th scope="col" className="px-5 py-3 font-medium">{schedule.columns.start}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{schedule.columns.end}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{schedule.columns.time}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{schedule.columns.status}</th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    <span className="sr-only">{schedule.columns.action || schedule.registerLabel}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => {
                  const state = batchState(batch, schedule);
                  return (
                    <tr key={batch.id} className="border-t border-line transition-colors duration-200 hover:bg-ivory/60">
                      <td className="px-5 py-4 font-medium text-ink">{formatDay(batch.startDate)}</td>
                      <td className="px-5 py-4 text-ink/75">{formatDay(batch.endDate)}</td>
                      <td className="px-5 py-4 tabular-nums text-ink/75">{time(batch)}</td>
                      <td className="px-5 py-4">
                        <StatusPill {...state} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <BatchAction batch={batch} schedule={schedule} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul className="space-y-3 @2xl:hidden">
            {batches.map((batch) => {
              const state = batchState(batch, schedule);
              return (
                <li key={batch.id} className="rounded-[8px] border border-line bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex items-center gap-2 font-heading text-sm font-semibold text-ink">
                      <CalendarDays aria-hidden className="h-4 w-4 text-gold" />
                      {formatBatchRange(batch.startDate, batch.endDate)}
                    </p>
                    <StatusPill {...state} />
                  </div>
                  <p className="mt-2 flex items-center gap-2 text-xs tabular-nums text-ink/60">
                    <Clock aria-hidden className="h-3.5 w-3.5 text-ink/40" />
                    {time(batch)}
                  </p>
                  <div className="mt-4">
                    <BatchAction batch={batch} schedule={schedule} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ink/50">
        <p>{schedule.timezoneNote}</p>
        <Link
          href={schedule.calendarLink.href}
          className="group inline-flex items-center gap-1.5 rounded-[4px] font-medium text-gold-dark transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {schedule.calendarLink.label}
          <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </DetailSection>
  );
}
