"use client";

import { useEffect, useRef, useState } from "react";

type UseCountUpOptions = {
  end: number;
  durationMs?: number;
  enabled?: boolean;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useCountUp<T extends HTMLElement = HTMLElement>({
  end,
  durationMs = 1400,
  enabled = true,
}: UseCountUpOptions) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let cancelled = false;

    const animate = () => {
      if (cancelled) return;

      if (prefersReducedMotion()) {
        setValue(end);
        return;
      }

      const start = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;

        const progress = Math.min((now - start) / durationMs, 1);
        const eased = 1 - (1 - progress) ** 3;
        setValue(Math.round(end * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        animate();
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [durationMs, enabled, end]);

  return { ref, value };
}
