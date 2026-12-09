"use client";

import { useEffect, useState } from "react";
import { MoneyText } from "@/components/MoneyText";
import type { ResolvedCoursePrice } from "@/lib/pricing-resolve";

type CoursePriceProps = {
  slug: string;
};

const PRICE_TIMEOUT_MS = 4000;

export function CoursePrice({ slug }: CoursePriceProps) {
  const [pricing, setPricing] = useState<ResolvedCoursePrice | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), PRICE_TIMEOUT_MS);

    fetch(`/api/pricing?course=${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const payload = (await response.json()) as {
          ok?: boolean;
          pricing?: ResolvedCoursePrice | null;
        };
        return payload.ok ? (payload.pricing ?? null) : null;
      })
      .then((next) => {
        if (next) setPricing(next);
      })
      .catch(() => {
        // The course page stays usable when pricing is slow or unavailable.
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [slug]);

  if (!pricing) return null;

  return (
    <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-7">
      <MoneyText
        as="p"
        className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]"
      >
        {pricing.amountLabel}
      </MoneyText>
      {pricing.note ? (
        <p className="text-sm text-ink/55">{pricing.note}</p>
      ) : null}
    </div>
  );
}
