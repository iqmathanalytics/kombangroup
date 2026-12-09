"use client";

import { Check, ChevronDown, Search } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  filterTimezoneOptions,
  formatTimezoneLabel,
  getAllTimezoneOptions,
  type TimezoneOption,
} from "@/lib/timezone";

type TimezonePickerProps = {
  value: string;
  onChange: (timeZone: string) => void;
  suggested: string[];
  labels: {
    selectLabel: string;
    searchPlaceholder: string;
    searchHint: string;
    noResults: string;
    suggestedLabel: string;
  };
};

export function TimezonePicker({
  value,
  onChange,
  suggested,
  labels,
}: TimezonePickerProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const allOptions = useMemo(() => getAllTimezoneOptions(), []);

  const suggestedOptions = useMemo(() => {
    const seen = new Set<string>();
    const list: TimezoneOption[] = [];
    for (const zone of suggested) {
      if (!zone || seen.has(zone)) continue;
      seen.add(zone);
      const match = allOptions.find((option) => option.value === zone);
      list.push(
        match ?? {
          value: zone,
          label: zone,
          offset: "",
          searchText: zone.toLowerCase(),
        },
      );
    }
    return list;
  }, [allOptions, suggested]);

  const results = useMemo(() => {
    if (!query.trim()) return suggestedOptions;
    return filterTimezoneOptions(allOptions, query);
  }, [allOptions, query, suggestedOptions]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function selectZone(zone: string) {
    onChange(zone);
    setOpen(false);
    setQuery("");
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setQuery("");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length === 0 ? 0 : Math.min(current + 1, results.length - 1),
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const option = results[activeIndex];
      if (option) selectZone(option.value);
    }
  }

  return (
    <div ref={rootRef} className="relative w-full min-w-[14rem] sm:max-w-xs">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={labels.selectLabel}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKeyDown}
        className="flex w-full items-center justify-between gap-2 rounded-[6px] border border-line bg-white px-3 py-2.5 text-left text-sm text-ink transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="truncate">{formatTimezoneLabel(value)}</span>
        <ChevronDown
          aria-hidden
          className={`h-4 w-4 shrink-0 text-ink/50 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div className="absolute right-0 z-30 mt-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-[8px] border border-line bg-white shadow-[0_12px_32px_rgba(10,10,10,0.12)] sm:w-full sm:min-w-[22rem]">
          <div className="border-b border-line p-2">
            <label className="relative block">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
              />
              <span className="sr-only">{labels.searchPlaceholder}</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onSearchKeyDown}
                placeholder={labels.searchPlaceholder}
                autoComplete="off"
                className="w-full rounded-[6px] border border-line bg-ivory py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-gold"
              />
            </label>
            <p className="mt-2 px-1 text-[11px] text-ink/45">
              {query.trim() ? labels.searchHint : labels.suggestedLabel}
            </p>
          </div>

          <ul
            id={listId}
            role="listbox"
            aria-label={labels.selectLabel}
            className="max-h-64 overflow-y-auto py-1"
          >
            {results.length === 0 ? (
              <li className="px-3 py-4 text-sm text-ink/50">{labels.noResults}</li>
            ) : (
              results.map((option, index) => {
                const selected = option.value === value;
                const active = index === activeIndex;
                return (
                  <li key={option.value} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectZone(option.value)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                        active ? "bg-ivory" : "bg-white"
                      } ${selected ? "text-ink" : "text-ink/80"}`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-ink/45">
                          {option.offset || formatTimezoneLabel(option.value).split(" • ")[1]}
                        </span>
                      </span>
                      {selected ? (
                        <Check aria-hidden className="h-4 w-4 shrink-0 text-gold-dark" />
                      ) : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
