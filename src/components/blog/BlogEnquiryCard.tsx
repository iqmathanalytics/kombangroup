"use client";

import { FormEvent, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { CountryCodePicker } from "@/components/CountryCodePicker";
import { blogIndex } from "@/data/blog";
import { content } from "@/data/content";
import { dialFromSelectValue } from "@/data/country-codes";

type BlogEnquiryCardProps = {
  articleTitle: string;
};

type FormState = {
  firstName: string;
  lastName: string;
  countryCode: string;
  phone: string;
  email: string;
  persona: string;
  mode: string;
  program: string;
  requirements: string;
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

export function BlogEnquiryCard({ articleTitle }: BlogEnquiryCardProps) {
  const { contact, footer } = content;
  const enquiry = blogIndex.enquiry;
  const defaultCountry = contact.countryCodes[0]?.value ?? "+91";

  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    countryCode: defaultCountry,
    phone: "",
    email: "",
    persona: contact.personas[0]?.value ?? "individual",
    mode: enquiry.modes[0] ?? "",
    program: contact.programOptions[0] ?? "",
    requirements: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

    try {
      const dialCode = dialFromSelectValue(form.countryCode);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "blog-enquiry",
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          countryCode: dialCode,
          phone: `${dialCode} ${form.phone.trim()}`,
          email: form.email.trim(),
          persona: form.persona,
          program: form.program,
          requirements: [
            `Article: ${articleTitle}`,
            `${enquiry.modeLabel}: ${form.mode}`,
            form.requirements.trim()
              ? `${enquiry.requirementsLabel}: ${form.requirements.trim()}`
              : null,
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

  const phones = contact.locations.flatMap((location) => location.phones);

  return (
    <div className="overflow-hidden rounded-[8px] border border-line bg-white shadow-[0_24px_64px_rgba(10,10,10,0.12)]">
      <div aria-hidden className="h-[3px] w-full bg-gold-gradient" />

      <div className="border-b border-line px-5 pb-4 pt-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
          {enquiry.eyebrow}
        </p>
        <h2 className="mt-1.5 font-heading text-lg font-semibold leading-snug text-ink">
          {enquiry.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{enquiry.lead}</p>
      </div>

      <div className="px-5 py-5">
        {isSuccess ? (
          <div
            role="status"
            className="rounded-[6px] border border-gold/40 bg-ivory p-4"
          >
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
                  className={`mt-1 ${fieldBase} ${
                    errors.firstName ? "border-red-500" : "border-line"
                  }`}
                  value={form.firstName}
                  onChange={(event) =>
                    updateField("firstName", event.target.value)
                  }
                  autoComplete="given-name"
                  aria-invalid={Boolean(errors.firstName)}
                />
                {errors.firstName ? (
                  <span className="mt-1 block text-[11px] text-red-600">
                    {errors.firstName}
                  </span>
                ) : null}
              </label>
              <label className="block text-xs font-medium text-ink">
                {contact.form.lastNameLabel}
                <input
                  className={`mt-1 ${fieldBase} ${
                    errors.lastName ? "border-red-500" : "border-line"
                  }`}
                  value={form.lastName}
                  onChange={(event) =>
                    updateField("lastName", event.target.value)
                  }
                  autoComplete="family-name"
                  aria-invalid={Boolean(errors.lastName)}
                />
                {errors.lastName ? (
                  <span className="mt-1 block text-[11px] text-red-600">
                    {errors.lastName}
                  </span>
                ) : null}
              </label>
            </div>

            <div className="text-xs font-medium text-ink">
              <span id="blog-phone-label">{contact.form.phoneLabel}</span>
              <div className="mt-1 flex gap-2">
                <CountryCodePicker
                  value={form.countryCode}
                  options={contact.countryCodes}
                  onChange={(next) => updateField("countryCode", next)}
                  labels={contact.form.countryCode}
                  widthClassName="w-[7.5rem]"
                />
                <input
                  aria-labelledby="blog-phone-label"
                  className={`min-w-0 flex-1 ${fieldBase} ${
                    errors.phone ? "border-red-500" : "border-line"
                  }`}
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  inputMode="tel"
                  autoComplete="tel-national"
                  aria-invalid={Boolean(errors.phone)}
                />
              </div>
              {errors.phone ? (
                <span className="mt-1 block text-[11px] text-red-600">
                  {errors.phone}
                </span>
              ) : null}
            </div>

            <label className="block text-xs font-medium text-ink">
              {contact.form.emailLabel}
              <input
                type="email"
                className={`mt-1 ${fieldBase} ${
                  errors.email ? "border-red-500" : "border-line"
                }`}
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? (
                <span className="mt-1 block text-[11px] text-red-600">
                  {errors.email}
                </span>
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
                {enquiry.programLabel}
                <select
                  className={`mt-1 ${fieldBase} border-line`}
                  value={form.program}
                  onChange={(event) =>
                    updateField("program", event.target.value)
                  }
                >
                  {contact.programOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs font-medium text-ink">
              {enquiry.requirementsLabel}
              <textarea
                rows={3}
                className={`mt-1 resize-y ${fieldBase} border-line`}
                value={form.requirements}
                onChange={(event) =>
                  updateField("requirements", event.target.value)
                }
              />
            </label>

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
            <p className="text-[11px] leading-relaxed text-ink/45">
              {enquiry.privacyNote}
            </p>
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
  );
}
