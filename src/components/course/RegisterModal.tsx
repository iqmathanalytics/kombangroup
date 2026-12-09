"use client";

import {
  FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";
import { CountryCodePicker } from "@/components/CountryCodePicker";
import { content } from "@/data/content";
import { dialFromSelectValue } from "@/data/country-codes";

type RegisterModalProps = {
  open: boolean;
  courseTitle: string;
  onClose: () => void;
};

type FormState = {
  firstName: string;
  lastName: string;
  countryCode: string;
  phone: string;
  email: string;
  persona: string;
  program: string;
  requirements: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldClass =
  "mt-2 w-full rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-200 focus:border-gold";
const errorFieldClass =
  "mt-2 w-full rounded-[6px] border border-red-500 bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-200 focus:border-red-500";

function isValidEmail(value: string) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function initialForm(defaultCountry: string): FormState {
  return {
    firstName: "",
    lastName: "",
    countryCode: defaultCountry,
    phone: "",
    email: "",
    persona: "",
    program: "Training and certification",
    requirements: "",
  };
}

export function RegisterModal({
  open,
  courseTitle,
  onClose,
}: RegisterModalProps) {
  const { contact } = content;
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const defaultCountry = contact.countryCodes[0]?.value ?? "+91";

  const [form, setForm] = useState(() => initialForm(defaultCountry));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) {
      setVisible(false);
      return;
    }

    previousFocus.current = document.activeElement as HTMLElement | null;
    const frame = window.requestAnimationFrame(() => setVisible(true));
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 40);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setForm(initialForm(defaultCountry));
      setErrors({});
      setSubmitError("");
      setIsSuccess(false);
      setIsSubmitting(false);
    }
  }, [open, defaultCountry]);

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
    if (!values.persona) next.persona = contact.form.errors.persona;
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const dialCode = dialFromSelectValue(form.countryCode);
      const details = form.requirements.trim();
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
          program: form.program,
          requirements: [
            `Course: ${courseTitle}`,
            details ? details : null,
          ]
            .filter(Boolean)
            .join("\n"),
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close registration form"
        className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[12px] border border-line bg-white shadow-[0_24px_64px_rgba(10,10,10,0.28)] transition-all duration-300 sm:rounded-[8px] ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.98] opacity-0"
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              Register
            </p>
            <h2
              id={titleId}
              className="mt-1 font-heading text-lg font-semibold text-ink sm:text-xl"
            >
              {courseTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-line text-ink/60 transition-colors hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {isSuccess ? (
            <div role="status">
              <p className="font-heading text-xl font-semibold text-ink">
                {contact.form.successTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {contact.form.successMessage}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-[6px] bg-black px-5 text-sm font-medium text-white transition-colors hover:border-gold"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-ink">
                  {contact.form.firstNameLabel}
                  <input
                    ref={firstFieldRef}
                    className={errors.firstName ? errorFieldClass : fieldClass}
                    value={form.firstName}
                    onChange={(event) =>
                      updateField("firstName", event.target.value)
                    }
                    autoComplete="given-name"
                  />
                  {errors.firstName ? (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.firstName}
                    </span>
                  ) : null}
                </label>
                <label className="block text-sm font-medium text-ink">
                  {contact.form.lastNameLabel}
                  <input
                    className={errors.lastName ? errorFieldClass : fieldClass}
                    value={form.lastName}
                    onChange={(event) =>
                      updateField("lastName", event.target.value)
                    }
                    autoComplete="family-name"
                  />
                  {errors.lastName ? (
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.lastName}
                    </span>
                  ) : null}
                </label>
              </div>

              <label className="block text-sm font-medium text-ink">
                {contact.form.phoneLabel}
                <div className="mt-2 flex gap-2">
                  <CountryCodePicker
                    value={form.countryCode}
                    options={contact.countryCodes}
                    onChange={(next) => updateField("countryCode", next)}
                    labels={contact.form.countryCode}
                  />
                  <input
                    className={`min-w-0 flex-1 rounded-[6px] border px-3 py-2.5 text-sm outline-none transition-colors focus:border-gold ${
                      errors.phone ? "border-red-500" : "border-line"
                    }`}
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    inputMode="tel"
                    autoComplete="tel-national"
                  />
                </div>
                {errors.phone ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {errors.phone}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm font-medium text-ink">
                {contact.form.emailLabel}
                <input
                  type="email"
                  className={errors.email ? errorFieldClass : fieldClass}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  autoComplete="email"
                />
                {errors.email ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {errors.email}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm font-medium text-ink">
                {contact.form.personaLabel}
                <select
                  className={errors.persona ? errorFieldClass : fieldClass}
                  value={form.persona}
                  onChange={(event) =>
                    updateField("persona", event.target.value)
                  }
                >
                  <option value="">Select…</option>
                  {contact.personas.map((persona) => (
                    <option key={persona.value} value={persona.value}>
                      {persona.label}
                    </option>
                  ))}
                </select>
                {errors.persona ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {errors.persona}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm font-medium text-ink">
                {contact.form.programLabel}
                <select
                  className={fieldClass}
                  value={form.program}
                  onChange={(event) =>
                    updateField("program", event.target.value)
                  }
                >
                  {contact.programOptions.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <p className="text-sm font-medium text-ink">Course</p>
                <p className="mt-2 rounded-[6px] border border-line bg-ivory px-3 py-2.5 text-sm text-ink/75">
                  {courseTitle}
                </p>
              </div>

              <label className="block text-sm font-medium text-ink">
                {contact.form.requirementsLabel}
                <textarea
                  rows={3}
                  className={fieldClass}
                  value={form.requirements}
                  onChange={(event) =>
                    updateField("requirements", event.target.value)
                  }
                />
              </label>

              {submitError ? (
                <p className="text-sm text-red-600" role="alert">
                  {submitError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {isSubmitting ? "Submitting…" : "Submit registration"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
