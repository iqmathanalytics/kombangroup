"use client";

import { useEffect, useState } from "react";

/** Id of the last section whose top has passed the reading line. */
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const sections = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(220, window.innerHeight * 0.35);
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section;
        else break;
      }
      setActiveId(current.id);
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
  }, [key]);

  return activeId;
}

/** 0–1 progress from the top of `firstId` to the bottom of `lastId`. */
export function useReadingProgress(firstId: string, lastId: string) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const first = document.getElementById(firstId);
    const last = document.getElementById(lastId);
    if (!first || !last) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const start = first.getBoundingClientRect().top + window.scrollY - 160;
      const end = last.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const span = Math.max(1, end - start);
      setProgress(Math.min(1, Math.max(0, (window.scrollY - start) / span)));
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
  }, [firstId, lastId]);

  return progress;
}
