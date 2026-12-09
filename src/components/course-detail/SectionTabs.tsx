"use client";

import { useEffect, useRef, useState } from "react";
import { useActiveSection, useReadingProgress } from "@/components/course-detail/useSectionSpy";
import type { CourseDetailNavItem } from "@/data/course-pages/types";

type SectionTabsProps = {
  items: CourseDetailNavItem[];
  label: string;
  className?: string;
};

export function SectionTabs({ items, label, className = "" }: SectionTabsProps) {
  const activeId = useActiveSection(items.map((item) => item.id));
  const progress = useReadingProgress(items[0]?.id ?? "", items[items.length - 1]?.id ?? "");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const link = linkRefs.current[activeId];
    const list = listRef.current;
    if (!link || !list) return;
    setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
    const target = link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [activeId]);

  return (
    <nav
      aria-label={label}
      className={`sticky top-16 z-30 -mx-4 border-b border-line bg-white/95 backdrop-blur-sm sm:top-[72px] sm:-mx-6 md:-mx-8 lg:top-20 lg:mx-0 ${className}`}
    >
      <ul
        ref={listRef}
        className="detail-tabs relative flex gap-1 overflow-x-auto px-4 sm:px-6 md:px-8 lg:px-0"
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="shrink-0">
              <a
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`block whitespace-nowrap rounded-[4px] px-3 py-3.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold ${
                  active ? "text-ink" : "text-ink/50 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
        <li
          aria-hidden
          className="pointer-events-none absolute bottom-0 h-0.5 bg-gold transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
      </ul>
      <div aria-hidden className="absolute inset-x-0 -bottom-px h-px">
        <div
          className="h-full origin-left bg-gold-gradient"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </nav>
  );
}
