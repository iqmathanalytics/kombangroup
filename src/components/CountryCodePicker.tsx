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
import type { CountryCode } from "@/data/content";

type CountryCodePickerProps = {
  value: string;
  options: CountryCode[];
  onChange: (value: string) => void;
  labels: {
    selectLabel: string;
    searchPlaceholder: string;
    searchHint: string;
    suggestedLabel: string;
    noResults: string;
  };
  className?: string;
  widthClassName?: string;
};

const SUGGESTED_COUNT = 5;

function filterOptions(options: CountryCode[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return options.filter((option) => {
    const haystack = `${option.label} ${option.value}`.toLowerCase();
    return haystack.includes(q);
  });
}

function shortLabel(label: string) {
  const beforeDot = label.split("·")[0]?.trim();
  return beforeDot || label;
}

export function CountryCodePicker({
  value,
  options,
  onChange,
  labels,
  className = "",
  widthClassName = "w-[11.5rem] sm:w-[14rem]",
}: CountryCodePickerProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = useMemo(
    () => options.find((option) => option.value === value) ?? options[0],
    [options, value],
  );

  const suggested = useMemo(() => {
    const list: CountryCode[] = [];
    const seen = new Set<string>();
    if (selected) {
      list.push(selected);
      seen.add(selected.value);
    }
    for (const option of options) {
      if (seen.has(option.value)) continue;
      list.push(option);
      seen.add(option.value);
      if (list.length >= SUGGESTED_COUNT) break;
    }
    return list;
  }, [options, selected]);

  const results = useMemo(() => {
    if (!query.trim()) return suggested;
    return filterOptions(options, query).slice(0, 40);
  }, [options, query, suggested]);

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

  function selectCode(next: string) {
    onChange(next);
    setOpen(false);
    setQuery("");
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      event.key === "ArrowDown" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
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
      if (option) selectCode(option.value);
    }
  }

  return (
    <div
      ref={rootRef}
      className={`relative shrink-0 ${widthClassName} ${className}`}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={labels.selectLabel}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKeyDown}
        className="flex h-[42px] w-full items-center justify-between gap-2 rounded-[6px] border border-line bg-white px-2 py-2.5 text-left text-sm text-ink transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="truncate">
          {selected ? shortLabel(selected.label) : labels.selectLabel}
        </span>
        <ChevronDown
          aria-hidden
          className={`h-4 w-4 shrink-0 text-ink/50 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div className="absolute left-0 z-40 mt-2 w-[min(100vw-2rem,18rem)] overflow-hidden rounded-[8px] border border-line bg-white shadow-[0_12px_32px_rgba(10,10,10,0.12)] sm:w-[18rem]">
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
            className="max-h-56 overflow-y-auto py-1"
          >
            {results.length === 0 ? (
              <li className="px-3 py-4 text-sm text-ink/50">
                {labels.noResults}
              </li>
            ) : (
              results.map((option, index) => {
                const isSelected = option.value === value;
                const active = index === activeIndex;
                return (
                  <li key={option.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectCode(option.value)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                        active ? "bg-ivory" : "bg-white"
                      } ${isSelected ? "text-ink" : "text-ink/80"}`}
                    >
                      <span className="min-w-0 truncate">{option.label}</span>
                      {isSelected ? (
                        <Check
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-gold-dark"
                        />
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
