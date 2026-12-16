"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { CountryCodePicker } from "@/components/CountryCodePicker";
import { MoneyText } from "@/components/MoneyText";
import {
  formatBatchRange,
  useCourseRegister,
} from "@/components/course-detail/CourseRegisterProvider";
import { content } from "@/data/content";
import { DiscountPrice } from "@/components/course-detail/DiscountPrice";
import { useReadingProgress } from "@/components/course-detail/useSectionSpy";
import type { CourseDetailContent, CourseDetailNavItem } from "@/data/course-pages/types";
import { dialFromSelectValue } from "@/data/country-codes";
import { isBatchRegistrationOpen } from "@/data/training-calendar";

type EnquiryCardProps = {
  enquiry: CourseDetailContent["enquiry"];
  heroId: string;
  navItems: CourseDetailNavItem[];
};

type FormState = {
  firstName: string;
  lastName: string;
  countryCode: string;
  phone: string;
  email: string;
  persona: string;
  mode: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldBase =
  "w-full rounded-[6px] border bg-white px-3 py-2 text-sm text-ink outline-none transition-colors duration-200 focus:border-gold";

function isValidEmail(value: string) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function EnquiryCard({ enquiry, heroId, navItems }: EnquiryCardProps) {
  const { contact, footer } = content;
  const {
    courseTitle,
    batches,
    pricing,
    selectedBatchId,
    setSelectedBatchId,
    registerCardFocus,
  } = useCourseRegister();
  const defaultCountry = contact.countryCodes[0]?.value ?? "+91";
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollInnerRef = useRef<HTMLDivElement>(null);
  const progress = useReadingProgress(
    navItems[0]?.id ?? "",
    navItems[navItems.length - 1]?.id ?? "",
  );

  const [compact, setCompact] = useState(false);
  const [fade, setFade] = useState({ top: false, bottom: false });
  const [flash, setFlash] = useState(false);
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    countryCode: defaultCountry,
    phone: "",
    email: "",
    persona: contact.personas[0]?.value ?? "individual",
    mode: enquiry.modes[0] ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const openBatches = batches.filter((batch) => isBatchRegistrationOpen(batch));
  const nextBatch = openBatches[0];

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCompact(!entry?.isIntersecting),
      { rootMargin: "-120px 0px 0px 0px", threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  const updateFade = useCallback(() => {
    const node = scrollRef.current;
    if (!node) return;
    const top = node.scrollTop > 4;
    const bottom = node.scrollTop + node.clientHeight < node.scrollHeight - 4;
    setFade((current) =>
      current.top === top && current.bottom === bottom ? current : { top, bottom },
    );
  }, []);

  useEffect(() => {
    const node = scrollRef.current;
    const inner = scrollInnerRef.current;
    if (!node || !inner) return;
    const observer = new ResizeObserver(() => updateFade());
    observer.observe(node);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [updateFade]);

  useEffect(() => {
    let timer = 0;
    registerCardFocus(() => {
      cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      firstFieldRef.current?.focus({ preventScroll: true });
      setFlash(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFlash(false), 1400);
    });
    return () => {
      registerCardFocus(null);
      window.clearTimeout(timer);
    };
  }, [registerCardFocus]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError("");
  }

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.firstName.trim()) next.firstName = contact.form.errors.firstName;
    if (!values.lastName.trim()) next.lastName = contact.form.errors.lastName;
    if (!isValidPhone(values.phone)) next.phone = contact.form.errors.phone;
    if (!isValidEmail(values.email)) next.email = contact.form.errors.email;
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");
    const batch = batches.find((item) => item.id === selectedBatchId);

    try {
      const dialCode = dialFromSelectValue(form.countryCode);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "course-register",
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          countryCode: dialCode,
          phone: `${dialCode} ${form.phone.trim()}`,
          email: form.email.trim(),
          persona: form.persona,
          program: contact.programOptions[0],
          requirements: [
            `Course: ${courseTitle}`,
            `${enquiry.modeLabel}: ${form.mode}`,
            `${enquiry.batchLabel}: ${
              batch ? formatBatchRange(batch.startDate, batch.endDate) : enquiry.batchUnsure
            }`,
          ].join("\n"),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setIsSuccess(true);
    } catch {
      setSubmitError(contact.form.errors.submit);
    } finally {
      setIsSubmitting(false);
    }
  }

  const phones = contact.locations.flatMap((location) => location.phones);

  return (
    <div
      ref={cardRef}
      className={`detail-card relative overflow-hidden rounded-[8px] border bg-white transition-[box-shadow,border-color] duration-500 ${
        flash ? "border-gold shadow-[0_0_0_4px_rgba(201,162,39,0.18)]" : compact ? "border-black/80" : "border-line"
      } ${compact ? "detail-dock shadow-[0_22px_50px_-12px_rgba(10,10,10,0.28)]" : "shadow-[0_24px_64px_rgba(10,10,10,0.18)]"}`}
    >
      <div aria-hidden className="relative h-[3px] w-full bg-gold/15">
        <div
          className="absolute inset-0 origin-left bg-gold-gradient transition-transform duration-200 ease-out"
          style={{ transform: `scaleX(${compact ? progress : 1})` }}
        />
      </div>

      <div
        className={`relative px-5 transition-[background-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact ? "bg-black py-3.5" : "bg-white pb-0 pt-5"
        }`}
      >
        <div aria-hidden className={`detail-hero-grid absolute inset-0 transition-opacity duration-500 ${compact ? "opacity-60" : "opacity-0"}`} />
        <div className="relative grid">
          <p
            className={`col-start-1 row-start-1 text-[11px] font-medium uppercase tracking-[0.18em] text-gold transition-[opacity,transform] duration-500 ${
              compact && nextBatch ? "-translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
            aria-hidden={compact && Boolean(nextBatch)}
          >
            {enquiry.eyebrow}
          </p>
          {nextBatch ? (
            <p
              className={`col-start-1 row-start-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-light transition-[opacity,transform] duration-500 ${
                compact ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
              aria-hidden={!compact}
            >
              <span aria-hidden className="detail-pulse h-1.5 w-1.5 rounded-full bg-gold" />
              {enquiry.nextBatchLabel} · {formatBatchRange(nextBatch.startDate, nextBatch.endDate)}
            </p>
          ) : null}
        </div>
        <div className="relative mt-1.5 flex items-end justify-between gap-3">
          <h2
            className={`font-heading text-lg font-semibold leading-snug transition-colors duration-500 ${
              compact ? "text-white" : "text-ink"
            }`}
          >
            {enquiry.title}
          </h2>
          {pricing?.amountLabel ? (
            <MoneyText
              as="p"
              className={`shrink-0 font-heading text-base font-bold transition-[opacity,transform] duration-500 ${
                compact
                  ? "text-gold-gradient translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1 text-ink opacity-0"
              }`}
              aria-hidden={!compact}
            >
              {pricing.amountLabel}
            </MoneyText>
          ) : null}
        </div>
      </div>

      <div className="relative">
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-white to-transparent transition-opacity duration-300 ${
            fade.top ? "opacity-100" : "opacity-0"
          }`}
        />
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-white to-transparent transition-opacity duration-300 ${
            fade.bottom ? "opacity-100" : "opacity-0"
          }`}
        />
      <div
        ref={scrollRef}
        onScroll={updateFade}
        className="detail-scroll-hidden max-h-[calc(100vh-12.5rem)] overflow-y-auto overscroll-contain"
      >
        <div ref={scrollInnerRef}>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            compact ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          }`}
          aria-hidden={compact}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="px-5 pt-4">
              <DiscountPrice pricing={pricing} enquiry={enquiry} />
              <p className="mt-2 text-xs text-ink/55">{enquiry.priceNote}</p>
              {nextBatch ? (
                <p className="mt-4 rounded-[6px] border border-line bg-ivory px-3 py-2 text-[13px] text-ink/75">
                  <span className="font-medium text-ink">{enquiry.nextBatchLabel}:</span>{" "}
                  {formatBatchRange(nextBatch.startDate, nextBatch.endDate)}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="px-5 pb-5 pt-4">
          {isSuccess ? (
            <div role="status" className="detail-success rounded-[6px] border border-gold/40 bg-ivory p-4">
              <p className="font-heading text-base font-semibold text-ink">
                {contact.form.successTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                {contact.form.successMessage}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div
                role="radiogroup"
                aria-label={enquiry.personaLabel}
                className="relative grid grid-cols-2 rounded-[6px] border border-line bg-ivory p-0.5"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[5px] bg-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform:
                      form.persona === contact.personas[1]?.value
                        ? "translateX(100%)"
                        : "translateX(0)",
                  }}
                />
                {contact.personas.map((persona) => {
                  const active = form.persona === persona.value;
                  return (
                    <button
                      key={persona.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => updateField("persona", persona.value)}
                      className={`relative z-10 h-8 rounded-[5px] text-xs font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold ${
                        active ? "text-white" : "text-ink/60 hover:text-ink"
                      }`}
                    >
                      {persona.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block text-xs font-medium text-ink">
                  {contact.form.firstNameLabel}
                  <input
                    ref={firstFieldRef}
                    className={`mt-1 ${fieldBase} ${errors.firstName ? "border-red-500" : "border-line"}`}
                    value={form.firstName}
                    onChange={(event) => updateField("firstName", event.target.value)}
                    autoComplete="given-name"
                    aria-invalid={Boolean(errors.firstName)}
                  />
                  {errors.firstName ? (
                    <span className="mt-1 block text-[11px] text-red-600">{errors.firstName}</span>
                  ) : null}
                </label>
                <label className="block text-xs font-medium text-ink">
                  {contact.form.lastNameLabel}
                  <input
                    className={`mt-1 ${fieldBase} ${errors.lastName ? "border-red-500" : "border-line"}`}
                    value={form.lastName}
                    onChange={(event) => updateField("lastName", event.target.value)}
                    autoComplete="family-name"
                    aria-invalid={Boolean(errors.lastName)}
                  />
                  {errors.lastName ? (
                    <span className="mt-1 block text-[11px] text-red-600">{errors.lastName}</span>
                  ) : null}
                </label>
              </div>

              <div className="text-xs font-medium text-ink">
                <span id="detail-phone-label">{contact.form.phoneLabel}</span>
                <div className="mt-1 flex gap-2">
                  <CountryCodePicker
                    value={form.countryCode}
                    options={contact.countryCodes}
                    onChange={(next) => updateField("countryCode", next)}
                    labels={contact.form.countryCode}
                    widthClassName="w-[7.5rem]"
                  />
                  <input
                    aria-labelledby="detail-phone-label"
                    className={`min-w-0 flex-1 ${fieldBase} ${errors.phone ? "border-red-500" : "border-line"}`}
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    inputMode="tel"
                    autoComplete="tel-national"
                    aria-invalid={Boolean(errors.phone)}
                  />
                </div>
                {errors.phone ? (
                  <span className="mt-1 block text-[11px] text-red-600">{errors.phone}</span>
                ) : null}
              </div>

              <label className="block text-xs font-medium text-ink">
                {contact.form.emailLabel}
                <input
                  type="email"
                  className={`mt-1 ${fieldBase} ${errors.email ? "border-red-500" : "border-line"}`}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <span className="mt-1 block text-[11px] text-red-600">{errors.email}</span>
                ) : null}
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block text-xs font-medium text-ink">
                  {enquiry.modeLabel}
                  <select
                    className={`mt-1 ${fieldBase} border-line`}
                    value={form.mode}
                    onChange={(event) => updateField("mode", event.target.value)}
                  >
                    {enquiry.modes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs font-medium text-ink">
                  {enquiry.batchLabel}
                  <select
                    className={`mt-1 ${fieldBase} border-line`}
                    value={selectedBatchId}
                    onChange={(event) => setSelectedBatchId(event.target.value)}
                  >
                    <option value="">{enquiry.batchUnsure}</option>
                    {openBatches.map((batch) => (
                      <option key={batch.id} value={batch.id}>
                        {formatBatchRange(batch.startDate, batch.endDate)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {submitError ? (
                <p className="text-xs text-red-600" role="alert">
                  {submitError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex h-11 w-full items-center justify-center overflow-hidden rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold-gradient transition-transform duration-300 group-hover:scale-x-100"
                />
                {isSubmitting ? enquiry.submittingLabel : enquiry.submitLabel}
              </button>
              <p className="text-[11px] leading-relaxed text-ink/45">{enquiry.privacyNote}</p>
            </form>
          )}
        </div>

        <div className="border-t border-line bg-ivory px-5 py-3.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50">
            {enquiry.talkLabel}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
            {phones.slice(0, 1).map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-[4px] text-ink/80 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Phone aria-hidden className="h-3.5 w-3.5 text-gold" />
                {phone}
              </a>
            ))}
            <a
              href={`mailto:${footer.email}`}
              className="inline-flex items-center gap-1.5 rounded-[4px] text-ink/80 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Mail aria-hidden className="h-3.5 w-3.5 text-gold" />
              {footer.email}
            </a>
          </div>
        </div>
        </div>
      </div>
      </div>
    </div>
  );
}
