import { MoneyText } from "@/components/MoneyText";
import type { CourseDetailContent } from "@/data/course-pages/types";
import type { ResolvedCoursePrice } from "@/lib/pricing-resolve";

type DiscountPriceProps = {
  pricing: ResolvedCoursePrice | null;
  enquiry: CourseDetailContent["enquiry"];
};

export function DiscountPrice({ pricing, enquiry }: DiscountPriceProps) {
  if (!pricing) {
    return (
      <p className="font-heading text-[1.75rem] font-bold leading-none tracking-tight text-ink/30">—</p>
    );
  }

  const originalAmount = pricing.originalAmount;
  const originalLabel = pricing.originalAmountLabel;
  const discounted =
    originalAmount != null &&
    originalLabel &&
    originalAmount > pricing.amount;

  if (!discounted) {
    return (
      <MoneyText
        as="p"
        className="font-heading text-[1.75rem] font-bold leading-none tracking-tight text-ink"
      >
        {pricing.amountLabel}
      </MoneyText>
    );
  }

  const percent = Math.round(((originalAmount - pricing.amount) / originalAmount) * 100);

  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
      <p className="detail-price-was relative font-heading text-lg font-semibold leading-none text-ink/45">
        <span className="sr-only">{enquiry.originalPriceLabel}: </span>
        <MoneyText>{originalLabel}</MoneyText>
        <span aria-hidden className="detail-price-strike absolute inset-x-[-2px] top-1/2 h-[2px] rounded-full bg-gold-dark" />
      </p>
      <MoneyText
        as="p"
        className="detail-price-now font-heading text-[1.75rem] font-bold leading-none tracking-tight text-ink"
      >
        {pricing.amountLabel}
      </MoneyText>
      <span className="detail-price-save rounded-[4px] bg-black px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-light">
        {enquiry.saveLabel} {percent}%
      </span>
    </div>
  );
}
