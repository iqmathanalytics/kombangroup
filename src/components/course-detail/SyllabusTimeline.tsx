"use client";

import { useEffect, useRef, useState } from "react";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function SyllabusTimeline({ syllabus }: { syllabus: CourseDetailContent["syllabus"] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const ratio = (anchor - rect.top) / Math.max(1, rect.height);
      setProgress(Math.min(1, Math.max(0, ratio)));

      let last = -1;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top + 14 <= anchor) last = index;
      });
      setReached(last);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <DetailSection id="syllabus" heading={syllabus}>
      <ol ref={listRef} className="relative ml-1 sm:ml-2">
        <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-line" />
        <span
          aria-hidden
          className="detail-timeline-fill absolute left-[15px] top-4 w-px origin-top bg-[linear-gradient(180deg,#8a6a1f,#f2d35e,#c9a227)]"
          style={{ height: "calc(100% - 2rem)", transform: `scaleY(${progress})` }}
        />
        {syllabus.topics.map((topic, index) => {
          const isReached = index <= reached;
          return (
            <li key={topic} data-step className="relative flex gap-5 py-2.5 sm:gap-6">
              <span
                aria-hidden
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-[background-color,border-color,color,transform] duration-500 ${
                  isReached
                    ? "scale-100 border-gold bg-black text-gold-light"
                    : "scale-90 border-line bg-white text-ink/40"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div
                className={`flex-1 rounded-[8px] border px-4 py-3 transition-[border-color,background-color,transform,opacity] duration-500 sm:px-5 ${
                  isReached
                    ? "translate-x-0 border-line bg-white opacity-100"
                    : "translate-x-2 border-transparent bg-transparent opacity-60"
                }`}
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold-dark">
                  {syllabus.moduleLabel} {index + 1}
                </p>
                <p className="mt-0.5 text-[15px] font-medium text-ink">{topic}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </DetailSection>
  );
}
