"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  INDIA_CURRENCY,
  REGION_PRICE_CURRENCY,
  type CoursePricing,
  type PricingRegion,
} from "@/data/pricing-defaults";
import { AdminLoading } from "@/components/admin/AdminShell";

const fieldClass =
  "w-full rounded-[6px] border border-line bg-white px-2.5 py-2 text-sm text-ink outline-none transition-colors focus:border-gold";

function CurrencyAmountInput({
  currency,
  value,
  onChange,
}: {
  currency: "INR" | "USD";
  value: number;
  onChange: (value: number) => void;
}) {
  const prefix = currency === "INR" ? "₹" : "$";
  return (
    <div className="relative mt-1.5">
      <span
        className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm font-medium text-ink/55"
        style={
          currency === "INR"
            ? { fontFamily: 'Arial, "Helvetica Neue", "Segoe UI", Roboto, sans-serif' }
            : undefined
        }
      >
        {prefix}
      </span>
      <input
        type="number"
        min={0}
        step="1"
        inputMode="numeric"
        className={`${fieldClass} pl-7 pr-12`}
        value={Number.isFinite(value) ? value : 0}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw === "") {
            onChange(0);
            return;
          }
          const next = Number(raw);
          if (Number.isFinite(next) && next >= 0) onChange(next);
        }}
        aria-label={`Amount in ${currency}`}
      />
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium uppercase tracking-wide text-ink/40">
        {currency}
      </span>
    </div>
  );
}

export type CoursePriceOption = {
  slug: string;
  title: string;
};

function emptyRow(slug: string, regions: PricingRegion[]): CoursePricing {
  const regionPrices: Record<string, number> = {};
  for (const region of regions) {
    regionPrices[region.id] = 0;
  }
  return {
    courseSlug: slug,
    india: 0,
    indiaOriginal: 0,
    regionPrices,
    note: "",
    enabled: false,
  };
}

function withRegionKeys(
  row: CoursePricing,
  regions: PricingRegion[],
): CoursePricing {
  const regionPrices = { ...row.regionPrices };
  for (const region of regions) {
    if (regionPrices[region.id] == null) regionPrices[region.id] = 0;
  }
  return { ...row, regionPrices };
}

type CoursePricesEditorProps = {
  courseOptions: CoursePriceOption[];
};

export function CoursePricesEditor({ courseOptions }: CoursePricesEditorProps) {
  const router = useRouter();
  const [rows, setRows] = useState<CoursePricing[]>([]);
  const [regions, setRegions] = useState<PricingRegion[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");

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

        const [coursesRes, regionsRes] = await Promise.all([
          fetch("/api/admin/pricing/courses"),
          fetch("/api/admin/pricing/regions"),
        ]);

        const coursesData = (await coursesRes.json()) as {
          ok?: boolean;
          courses?: CoursePricing[];
          error?: string;
        };
        const regionsData = (await regionsRes.json()) as {
          ok?: boolean;
          regions?: PricingRegion[];
        };

        if (!coursesRes.ok || !coursesData.ok || !coursesData.courses) {
          throw new Error(coursesData.error || "Failed to load prices");
        }

        const loadedRegions = regionsData.regions ?? [];
        const bySlug = new Map(
          coursesData.courses.map((row) => [row.courseSlug, row]),
        );
        const merged = courseOptions.map((course) =>
          withRegionKeys(
            bySlug.get(course.slug) ?? emptyRow(course.slug, loadedRegions),
            loadedRegions,
          ),
        );

        if (!cancelled) {
          setRows(merged);
          setRegions(loadedRegions);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
    // courseOptions is server-provided and stable for this page mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [message]);

  const titleBySlug = useMemo(
    () => Object.fromEntries(courseOptions.map((c) => [c.slug, c.title])),
    [courseOptions],
  );

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => {
      const title = titleBySlug[row.courseSlug] ?? "";
      return (
        row.courseSlug.toLowerCase().includes(q) ||
        title.toLowerCase().includes(q)
      );
    });
  }, [filter, rows, titleBySlug]);

  function updateRow(slug: string, patch: Partial<CoursePricing>) {
    setRows((current) =>
      current.map((row) =>
        row.courseSlug === slug ? { ...row, ...patch } : row,
      ),
    );
    setMessage("");
    setError("");
  }

  function updateRegionPrice(slug: string, regionId: string, value: number) {
    setRows((current) =>
      current.map((row) => {
        if (row.courseSlug !== slug) return row;
        return {
          ...row,
          regionPrices: {
            ...row.regionPrices,
            [regionId]: value,
          },
        };
      }),
    );
    setMessage("");
    setError("");
  }

  async function save() {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const invalidOriginal = rows.find((row) => {
        const original = row.indiaOriginal ?? 0;
        return original > 0 && row.india > 0 && original < row.india;
      });
      if (invalidOriginal) {
        const title =
          titleBySlug[invalidOriginal.courseSlug] ??
          invalidOriginal.courseSlug;
        throw new Error(
          `${title}: original India price must be higher than the selling price (or leave original blank / 0).`,
        );
      }

      const payload = rows
        .filter(
          (row) =>
            row.enabled ||
            row.india > 0 ||
            (row.indiaOriginal ?? 0) > 0 ||
            Object.values(row.regionPrices).some((value) => value > 0) ||
            Boolean(row.note?.trim()),
        )
        .map((row) => {
          const indiaOriginal = row.indiaOriginal ?? 0;
          // Equal-to-selling originals are not discounts — drop them on save.
          return {
            ...row,
            indiaOriginal:
              indiaOriginal > row.india ? indiaOriginal : undefined,
            note: row.note?.trim() || undefined,
          };
        });

      const response = await fetch("/api/admin/pricing/courses", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courses: payload }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        courses?: CoursePricing[];
        error?: string;
      };
      if (!response.ok || !data.ok || !data.courses) {
        throw new Error(data.error || "Save failed");
      }

      const bySlug = new Map(data.courses.map((row) => [row.courseSlug, row]));
      setRows(
        courseOptions.map((course) =>
          withRegionKeys(
            bySlug.get(course.slug) ?? emptyRow(course.slug, regions),
            regions,
          ),
        ),
      );
      setMessage("Course prices saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <AdminLoading label="Loading course prices…" />;
  }

  return (
    <div className="space-y-6">
      <div className="admin-toolbar">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm text-ink/65">
              Set India selling and optional original (list) prices in INR (₹).
              When original is higher than selling, the course card shows the
              struck-through original with a save badge. Enter every other
              region price in USD ($); visitors outside India see that amount
              converted to their local currency.
            </p>
            <p className="text-xs text-ink/45">
              India: {INDIA_CURRENCY} (₹) · All regions: {REGION_PRICE_CURRENCY}{" "}
              ($)
            </p>
          </div>
          <button
            type="button"
            onClick={() => void save()}
            disabled={saving}
            className="admin-btn inline-flex h-10 shrink-0 items-center justify-center rounded-[6px] bg-black px-5 text-sm font-medium text-white hover:bg-ink disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save prices"}
          </button>
        </div>
      </div>

      <input
        className={fieldClass}
        placeholder="Filter courses…"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />

      {error ? (
        <p
          className="admin-status-enter rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="admin-status-enter rounded-[6px] border border-line bg-white px-3 py-2 text-sm text-ink/70">
          {message}
        </p>
      ) : null}

      <p className="text-xs text-ink/45">
        Showing {visible.length} of {rows.length} courses
      </p>

      <div className="space-y-4">
        {visible.map((row) => (
          <article
            key={row.courseSlug}
            className="admin-card rounded-[8px] border border-line bg-white p-4 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold text-ink">
                  {titleBySlug[row.courseSlug] ?? row.courseSlug}
                </h3>
                <p className="mt-0.5 text-xs text-ink/45">{row.courseSlug}</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink/75">
                <input
                  type="checkbox"
                  checked={row.enabled}
                  onChange={(event) =>
                    updateRow(row.courseSlug, {
                      enabled: event.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-line accent-black"
                />
                Show price on course page
              </label>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
              <label className="block text-xs font-medium text-ink/60">
                India selling — INR (₹)
                <CurrencyAmountInput
                  currency="INR"
                  value={row.india}
                  onChange={(value) =>
                    updateRow(row.courseSlug, { india: value })
                  }
                />
              </label>
              <label className="block text-xs font-medium text-ink/60">
                India original — INR (₹)
                <CurrencyAmountInput
                  currency="INR"
                  value={row.indiaOriginal ?? 0}
                  onChange={(value) =>
                    updateRow(row.courseSlug, { indiaOriginal: value })
                  }
                />
                <span className="mt-1 block text-[11px] font-normal text-ink/40">
                  Optional. Leave 0 for no strikethrough. Must be higher than
                  selling when set.
                </span>
              </label>
              {regions.map((region) => (
                <label
                  key={region.id}
                  className="block text-xs font-medium text-ink/60"
                >
                  {region.name} — USD ($)
                  <CurrencyAmountInput
                    currency="USD"
                    value={row.regionPrices[region.id] ?? 0}
                    onChange={(value) =>
                      updateRegionPrice(row.courseSlug, region.id, value)
                    }
                  />
                </label>
              ))}
            </div>

            <label className="mt-3 block text-xs font-medium text-ink/60">
              Note (optional)
              <input
                className={`${fieldClass} mt-1.5`}
                placeholder="e.g. Incl. exam voucher"
                value={row.note ?? ""}
                onChange={(event) =>
                  updateRow(row.courseSlug, { note: event.target.value })
                }
              />
            </label>
          </article>
        ))}
      </div>
    </div>
  );
}
