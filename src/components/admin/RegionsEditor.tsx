"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PRICING_COUNTRY_OPTIONS,
  createRegionId,
} from "@/data/pricing-defaults";
import type { PricingRegion } from "@/data/pricing-defaults";
import { AdminLoading } from "@/components/admin/AdminShell";

const fieldClass =
  "w-full rounded-[6px] border border-line bg-white px-2.5 py-2 text-sm text-ink outline-none transition-colors focus:border-gold";

export function RegionsEditor() {
  const router = useRouter();
  const [regions, setRegions] = useState<PricingRegion[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [queries, setQueries] = useState<Record<string, string>>({});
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
        const response = await fetch("/api/admin/pricing/regions");
        const data = (await response.json()) as {
          ok?: boolean;
          regions?: PricingRegion[];
          error?: string;
        };
        if (!response.ok || !data.ok || !data.regions) {
          throw new Error(data.error || "Failed to load regions");
        }
        if (!cancelled) setRegions(data.regions);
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
  }, [router]);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    const id = pendingFocusId.current;
    if (!id) return;
    if (!regions.some((region) => region.id === id)) return;

    pendingFocusId.current = null;
    const frame = window.requestAnimationFrame(() => {
      const card = document.getElementById(`admin-region-${id}`);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      const nameInput = card.querySelector<HTMLInputElement>(
        "input[data-region-name]",
      );
      nameInput?.focus({ preventScroll: true });
      nameInput?.select();
    });

    const clearFlash = window.setTimeout(() => setFlashId(null), 1600);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(clearFlash);
    };
  }, [regions]);

  const takenElsewhere = useMemo(() => {
    const map = new Map<string, string>();
    for (const region of regions) {
      if (region.isRestOfWorld) continue;
      for (const code of region.countryCodes) {
        map.set(code, region.id);
      }
    }
    return map;
  }, [regions]);

  const hasRow = regions.some((region) => region.isRestOfWorld);

  function focusNewRegion(id: string) {
    pendingFocusId.current = id;
    setFlashId(id);
  }

  function updateRegion(id: string, patch: Partial<PricingRegion>) {
    setRegions((current) =>
      current.map((region) =>
        region.id === id ? { ...region, ...patch } : region,
      ),
    );
    setMessage("");
    setError("");
  }

  function addCountry(regionId: string, code: string) {
    const upper = code.toUpperCase();
    setRegions((current) =>
      current.map((region) => {
        if (region.id !== regionId || region.isRestOfWorld) return region;
        if (region.countryCodes.includes(upper)) return region;
        return {
          ...region,
          countryCodes: [...region.countryCodes, upper],
        };
      }),
    );
    setQueries((current) => ({ ...current, [regionId]: "" }));
    setMessage("");
    setError("");
  }

  function removeCountry(regionId: string, code: string) {
    setRegions((current) =>
      current.map((region) => {
        if (region.id !== regionId || region.isRestOfWorld) return region;
        return {
          ...region,
          countryCodes: region.countryCodes.filter((c) => c !== code),
        };
      }),
    );
    setMessage("");
    setError("");
  }

  function addRegion() {
    const id = createRegionId();
    const taken = new Set<string>();
    for (const region of regions) {
      if (region.isRestOfWorld) continue;
      for (const code of region.countryCodes) taken.add(code);
    }
    const free =
      PRICING_COUNTRY_OPTIONS.find((option) => !taken.has(option.code))
        ?.code ?? "NZ";
    focusNewRegion(id);
    setRegions((current) => [
      ...current.filter((r) => !r.isRestOfWorld),
      {
        id,
        name: `Region ${current.filter((r) => !r.isRestOfWorld).length + 1}`,
        countryCodes: [free],
      },
      ...current.filter((r) => r.isRestOfWorld),
    ]);
    setMessage("");
    setError("");
  }

  function addRowRegion() {
    if (hasRow) return;
    focusNewRegion("row");
    setRegions((current) => [
      ...current,
      {
        id: "row",
        name: "ROW (Rest of the World)",
        countryCodes: [],
        isRestOfWorld: true,
      },
    ]);
    setMessage("");
    setError("");
  }

  function removeRegion(id: string) {
    setRegions((current) => current.filter((region) => region.id !== id));
    setMessage("");
    setError("");
  }

  async function save() {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/pricing/regions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regions }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        regions?: PricingRegion[];
        error?: string;
      };
      if (!response.ok || !data.ok || !data.regions) {
        throw new Error(data.error || "Save failed");
      }
      setRegions(data.regions);
      setMessage("Regions saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <AdminLoading label="Loading regions…" />;
  }

  return (
    <div className="space-y-6">
      <div className="admin-toolbar">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl text-sm text-ink/65">
            Group countries into regions. India is always separate. Rest of the
            World covers every country not listed elsewhere. Course prices for
            each region are entered in USD and shown to visitors in their local
            currency. A country can only belong to one region.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addRegion}
              className="admin-btn inline-flex h-10 items-center justify-center rounded-[6px] border border-line bg-white px-4 text-sm font-medium text-ink hover:border-gold"
            >
              Add region
            </button>
            {!hasRow ? (
              <button
                type="button"
                onClick={addRowRegion}
                className="admin-btn inline-flex h-10 items-center justify-center rounded-[6px] border border-line bg-white px-4 text-sm font-medium text-ink hover:border-gold"
              >
                Add Rest of World
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="admin-btn inline-flex h-10 items-center justify-center rounded-[6px] bg-black px-5 text-sm font-medium text-white hover:bg-ink disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save regions"}
            </button>
          </div>
        </div>
      </div>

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

      <div className="space-y-5">
        {regions.map((region) => {
          const query = (queries[region.id] ?? "").trim().toLowerCase();
          const suggestions = PRICING_COUNTRY_OPTIONS.filter((option) => {
            if (takenElsewhere.get(option.code) === region.id) return false;
            if (takenElsewhere.has(option.code)) return false;
            if (!query) return true;
            return (
              option.code.toLowerCase().includes(query) ||
              option.name.toLowerCase().includes(query) ||
              option.currency.toLowerCase().includes(query)
            );
          }).slice(0, 8);

          return (
            <article
              key={region.id}
              id={`admin-region-${region.id}`}
              className={`admin-card scroll-mt-36 rounded-[8px] border border-line bg-white p-5 sm:p-6 ${
                flashId === region.id ? "is-flash" : ""
              }`}
            >
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                    {region.isRestOfWorld ? "Catch-all" : "Region"}
                  </p>
                  <p className="mt-1 text-xs text-ink/40">{region.id}</p>
                </div>
                {regions.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeRegion(region.id)}
                    className="admin-btn text-sm text-ink/50 hover:text-ink"
                  >
                    Remove
                  </button>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 flex-1 space-y-3">
                  <div>
                    <label className="text-xs font-medium text-ink/60">
                      Region name
                    </label>
                    <input
                      data-region-name
                      className={`${fieldClass} mt-1.5`}
                      value={region.name}
                      onChange={(event) =>
                        updateRegion(region.id, { name: event.target.value })
                      }
                    />
                  </div>
                  <p className="rounded-[6px] border border-line bg-ivory px-3 py-2 text-xs leading-relaxed text-ink/60">
                    Prices for this region are entered in{" "}
                    <span className="font-medium text-ink">USD ($)</span> on the
                    Course prices page.
                  </p>
                </div>

                <div className="min-w-0 flex-[1.2] space-y-3">
                  {region.isRestOfWorld ? (
                    <p className="rounded-[6px] border border-line bg-ivory px-3 py-3 text-sm leading-relaxed text-ink/65">
                      This region automatically includes every country that is
                      not India and not listed in any other region.
                    </p>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-ink/60">
                        Countries in this region ({region.countryCodes.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {region.countryCodes.map((code) => (
                          <span
                            key={code}
                            className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-ivory px-2 py-1 text-xs text-ink transition-colors"
                          >
                            {code}
                            <button
                              type="button"
                              onClick={() => removeCountry(region.id, code)}
                              className="admin-btn text-ink/40 hover:text-ink"
                              aria-label={`Remove ${code}`}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>

                      <div>
                        <label className="text-xs font-medium text-ink/60">
                          Add country
                        </label>
                        <input
                          className={`${fieldClass} mt-1.5`}
                          placeholder="Search country or code…"
                          value={queries[region.id] ?? ""}
                          onChange={(event) =>
                            setQueries((current) => ({
                              ...current,
                              [region.id]: event.target.value,
                            }))
                          }
                        />
                        {(queries[region.id] ?? "").trim() ? (
                          <ul className="admin-status-enter mt-2 max-h-40 overflow-y-auto rounded-[6px] border border-line bg-white shadow-sm">
                            {suggestions.length === 0 ? (
                              <li className="px-3 py-2 text-xs text-ink/45">
                                No matching free countries
                              </li>
                            ) : (
                              suggestions.map((option) => (
                                <li key={option.code}>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      addCountry(region.id, option.code)
                                    }
                                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors hover:bg-ivory"
                                  >
                                    <span>
                                      {option.name}{" "}
                                      <span className="text-ink/45">
                                        ({option.code})
                                      </span>
                                    </span>
                                    <span className="text-xs text-ink/45">
                                      {option.currency}
                                    </span>
                                  </button>
                                </li>
                              ))
                            )}
                          </ul>
                        ) : (
                          <p className="mt-1.5 text-[11px] text-ink/45">
                            Type to search and add countries
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
