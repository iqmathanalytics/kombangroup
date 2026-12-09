"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  NEW_COURSE_CATEGORY,
  NEW_COURSE_OPTION_VALUE,
  getCalendarCategories,
  getCalendarCourseOptions,
  type CalendarBatch,
  type CalendarCourseOption,
} from "@/data/training-calendar";
import { AdminLoading } from "@/components/admin/AdminShell";

function createId(slug: string) {
  const clean = slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `${clean || "batch"}-${Date.now().toString(36)}`;
}

function emptyBatch(): CalendarBatch {
  return {
    id: createId("new-batch"),
    course: "",
    courseSlug: "",
    category: "",
    startDate: "",
    endDate: "",
    startTime: "09:30",
    endTime: "17:30",
    registrationOpen: true,
  };
}

const fieldClass =
  "w-full rounded-[6px] border border-line bg-white px-2.5 py-2 text-sm text-ink outline-none transition-colors focus:border-gold";

function resolveCourseSelectValue(
  batch: CalendarBatch,
  options: CalendarCourseOption[],
): string {
  if (batch.courseSlug) {
    const bySlug = options.find((option) => option.slug === batch.courseSlug);
    if (bySlug) return bySlug.slug;
  }
  const byName = options.find((option) => option.name === batch.course);
  if (byName) return byName.slug;
  if (batch.category === NEW_COURSE_CATEGORY || batch.course.trim()) {
    return NEW_COURSE_OPTION_VALUE;
  }
  return "";
}

function isCustomCourse(
  batch: CalendarBatch,
  options: CalendarCourseOption[],
): boolean {
  return resolveCourseSelectValue(batch, options) === NEW_COURSE_OPTION_VALUE;
}

export function CalendarEditor() {
  const router = useRouter();
  const courseOptions = useMemo(() => getCalendarCourseOptions(), []);
  const categories = useMemo(() => getCalendarCategories(), []);
  const coursesByCategory = useMemo(() => {
    const map = new Map<string, CalendarCourseOption[]>();
    for (const option of courseOptions) {
      const list = map.get(option.category) ?? [];
      list.push(option);
      map.set(option.category, list);
    }
    return map;
  }, [courseOptions]);

  const [batches, setBatches] = useState<CalendarBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [flashId, setFlashId] = useState<string | null>(null);
  const pendingFocusId = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const session = await fetch("/api/admin/session");
        if (!session.ok) {
          router.replace("/admin");
          return;
        }
        const response = await fetch("/api/admin/calendar");
        const data = (await response.json()) as {
          ok?: boolean;
          batches?: CalendarBatch[];
          error?: string;
        };
        if (!response.ok || !data.ok || !data.batches) {
          throw new Error(data.error || "Failed to load calendar.");
        }
        if (!cancelled) setBatches(data.batches);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    const id = pendingFocusId.current;
    if (!id) return;
    if (!batches.some((batch) => batch.id === id)) return;

    pendingFocusId.current = null;
    const frame = window.requestAnimationFrame(() => {
      const row = document.getElementById(`admin-batch-${id}`);
      if (!row) return;
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      const courseSelect = row.querySelector<HTMLSelectElement>(
        "select[data-batch-course]",
      );
      courseSelect?.focus({ preventScroll: true });
    });

    const clearFlash = window.setTimeout(() => setFlashId(null), 1600);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(clearFlash);
    };
  }, [batches]);

  const sorted = useMemo(
    () =>
      [...batches].sort((a, b) =>
        `${a.startDate}${a.startTime}`.localeCompare(
          `${b.startDate}${b.startTime}`,
        ),
      ),
    [batches],
  );

  function updateBatch(id: string, patch: Partial<CalendarBatch>) {
    setBatches((current) =>
      current.map((batch) => (batch.id === id ? { ...batch, ...patch } : batch)),
    );
    setMessage("");
    setError("");
  }

  function selectCourse(id: string, value: string) {
    if (value === NEW_COURSE_OPTION_VALUE) {
      updateBatch(id, {
        course: "",
        courseSlug: undefined,
        category: NEW_COURSE_CATEGORY,
      });
      return;
    }

    const option = courseOptions.find((course) => course.slug === value);
    if (!option) return;
    updateBatch(id, {
      course: option.name,
      courseSlug: option.slug,
      category: option.category,
    });
  }

  function addBatch() {
    const batch = emptyBatch();
    pendingFocusId.current = batch.id;
    setFlashId(batch.id);
    setBatches((current) => [...current, batch]);
    setMessage("");
    setError("");
  }

  function removeBatch(id: string) {
    setBatches((current) => current.filter((batch) => batch.id !== id));
    setMessage("");
    setError("");
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/admin/calendar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batches }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        batches?: CalendarBatch[];
        error?: string;
      };
      if (!response.ok || !data.ok || !data.batches) {
        throw new Error(data.error || "Save failed.");
      }
      setBatches(data.batches);
      setMessage("Calendar saved. Public page will show these batches.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <AdminLoading label="Loading calendar…" />;
  }

  return (
    <div className="space-y-6">
      <div className="admin-toolbar">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-ink/65">
              Pick a course from the list so the public calendar links to the
              right training page. Use <strong>New course</strong> for a title
              that is not on the site yet — it is filed under{" "}
              <strong>New Course</strong> with no page link. Times are stored in
              Asia/Kolkata (HH:mm).
            </p>
            <p className="mt-1 text-xs text-ink/45">{batches.length} batches</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addBatch}
              className="admin-btn inline-flex h-10 items-center justify-center rounded-[6px] border border-black bg-white px-4 text-sm font-medium text-black hover:border-gold"
            >
              Add batch
            </button>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="admin-btn inline-flex h-10 items-center justify-center rounded-[6px] bg-black px-4 text-sm font-medium text-white hover:bg-ink disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>

      {message ? (
        <p className="admin-status-enter rounded-[6px] border border-gold/40 bg-white px-3 py-2 text-sm text-gold-dark">
          {message}
        </p>
      ) : null}
      {error ? (
        <p
          className="admin-status-enter rounded-[6px] border border-red-200 bg-white px-3 py-2 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="w-full overflow-x-auto rounded-[8px] border border-line bg-white shadow-sm">
        <table className="w-full min-w-[72rem] text-left text-sm">
          <thead className="bg-black text-white">
            <tr>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                Course
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                Category
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                Start
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                End
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                From
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                To
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                Open
              </th>
              <th className="px-3 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((batch) => {
              const selectedValue = resolveCourseSelectValue(
                batch,
                courseOptions,
              );
              const customCourse = isCustomCourse(batch, courseOptions);
              const orphanCategory =
                batch.category && !categories.includes(batch.category)
                  ? batch.category
                  : null;

              return (
                <tr
                  key={batch.id}
                  id={`admin-batch-${batch.id}`}
                  className={`scroll-mt-40 border-t border-line align-top transition-colors ${
                    flashId === batch.id ? "bg-gold/10" : "hover:bg-ivory/60"
                  }`}
                >
                  <td className="min-w-[22rem] px-3 py-3">
                    <div className="space-y-2">
                      <select
                        data-batch-course
                        className={fieldClass}
                        value={selectedValue}
                        onChange={(event) =>
                          selectCourse(batch.id, event.target.value)
                        }
                      >
                        <option value="">Select course…</option>
                        <option value={NEW_COURSE_OPTION_VALUE}>
                          + New course
                        </option>
                        {[...coursesByCategory.entries()].map(
                          ([category, options]) => (
                            <optgroup key={category} label={category}>
                              {options.map((option) => (
                                <option key={option.slug} value={option.slug}>
                                  {option.name}
                                </option>
                              ))}
                            </optgroup>
                          ),
                        )}
                      </select>

                      {customCourse ? (
                        <div className="admin-new-course admin-status-enter space-y-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-gold-dark">
                              New Course
                            </p>
                            <span className="rounded-[4px] border border-line bg-white/80 px-1.5 py-0.5 text-[10px] text-ink/55">
                              No page link
                            </span>
                          </div>
                          <label className="block text-xs font-medium text-ink/70">
                            Course title
                            <input
                              className={`${fieldClass} mt-1.5 border-gold/30 bg-white`}
                              placeholder="e.g. Custom leadership workshop"
                              value={batch.course}
                              onChange={(event) =>
                                updateBatch(batch.id, {
                                  course: event.target.value,
                                  courseSlug: undefined,
                                  category: NEW_COURSE_CATEGORY,
                                })
                              }
                            />
                          </label>
                          <p className="text-[11px] leading-relaxed text-ink/55">
                            Appears on the public calendar under “
                            {NEW_COURSE_CATEGORY}”. Add a full training page
                            later if you want it linked.
                          </p>
                        </div>
                      ) : selectedValue ? (
                        <p className="text-[11px] text-ink/40">
                          Links to{" "}
                          <span className="font-medium text-ink/55">
                            /trainings/{selectedValue}
                          </span>
                        </p>
                      ) : (
                        <p className="text-[11px] text-ink/45">
                          Choose a listed course, or add a new one.
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="min-w-[13rem] px-3 py-3">
                    <select
                      className={fieldClass}
                      disabled={customCourse}
                      value={
                        customCourse
                          ? NEW_COURSE_CATEGORY
                          : categories.includes(batch.category)
                            ? batch.category
                            : orphanCategory
                              ? batch.category
                              : ""
                      }
                      onChange={(event) =>
                        updateBatch(batch.id, {
                          category: event.target.value,
                        })
                      }
                    >
                      <option value="">Select category…</option>
                      {orphanCategory ? (
                        <option value={orphanCategory}>{orphanCategory}</option>
                      ) : null}
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    {customCourse ? (
                      <p className="mt-1.5 text-[10px] text-ink/45">
                        Locked to {NEW_COURSE_CATEGORY}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="date"
                      className={fieldClass}
                      value={batch.startDate}
                      onChange={(event) =>
                        updateBatch(batch.id, {
                          startDate: event.target.value,
                        })
                      }
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="date"
                      className={fieldClass}
                      value={batch.endDate}
                      onChange={(event) =>
                        updateBatch(batch.id, { endDate: event.target.value })
                      }
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="time"
                      className={fieldClass}
                      value={batch.startTime}
                      onChange={(event) =>
                        updateBatch(batch.id, {
                          startTime: event.target.value,
                        })
                      }
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="time"
                      className={fieldClass}
                      value={batch.endTime}
                      onChange={(event) =>
                        updateBatch(batch.id, { endTime: event.target.value })
                      }
                    />
                  </td>
                  <td className="px-3 py-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-ink/70">
                      <input
                        type="checkbox"
                        checked={batch.registrationOpen}
                        onChange={(event) =>
                          updateBatch(batch.id, {
                            registrationOpen: event.target.checked,
                          })
                        }
                      />
                      Yes
                    </label>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => removeBatch(batch.id)}
                      className="admin-btn text-xs font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {batches.length === 0 ? (
        <p className="text-sm text-ink/60">
          No batches yet. Add a batch, then save.
        </p>
      ) : null}
    </div>
  );
}
