"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/Container";
import { CountryCodePicker } from "@/components/CountryCodePicker";
import { content } from "@/data/content";
import { dialFromSelectValue } from "@/data/country-codes";
import { readEnquireProgram } from "@/lib/enquire";

const TRAINING_INTEREST = "Training and certification";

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

const initialForm = (defaultCountry: string): FormState => ({
  firstName: "",
  lastName: "",
  countryCode: defaultCountry,
  phone: "",
  email: "",
  persona: "",
  program: "",
  requirements: "",
});

function isValidEmail(value: string) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const fieldClass =
  "mt-2 w-full rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-200 focus:border-gold";

const errorFieldClass =
  "mt-2 w-full rounded-[6px] border border-red-500 bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-200 focus:border-red-500";

export function Contact() {
  const { contact } = content;
  const searchParams = useSearchParams();
  const defaultCountry = contact.countryCodes[0]?.value ?? "+91";
  const programFromUrl = readEnquireProgram(searchParams.toString());

  const [form, setForm] = useState<FormState>(() => {
    const base = initialForm(defaultCountry);
    if (!programFromUrl) return base;
    return {
      ...base,
      program: TRAINING_INTEREST,
      requirements: `Interested in: ${programFromUrl}`,
    };
  });
  const [prefilledProgram, setPrefilledProgram] = useState(programFromUrl);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const programOptions = useMemo(
    () => contact.programOptions,
    [contact.programOptions],
  );

  // Sync enquire deep-links without an effect (React "adjusting state when a prop changes").
  if (programFromUrl !== prefilledProgram) {
    setPrefilledProgram(programFromUrl);
    if (programFromUrl) {
      setForm((current) => ({
        ...current,
        program: TRAINING_INTEREST,
        requirements: current.requirements.includes(programFromUrl)
          ? current.requirements
          : `Interested in: ${programFromUrl}`,
      }));
    }
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError("");
  }

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};

    if (!values.firstName.trim()) {
      next.firstName = contact.form.errors.firstName;
    }
    if (!values.lastName.trim()) {
      next.lastName = contact.form.errors.lastName;
    }
    if (!isValidPhone(values.phone)) {
      next.phone = contact.form.errors.phone;
    }
    if (!isValidEmail(values.email)) {
      next.email = contact.form.errors.email;
    }
    if (!values.persona) {
      next.persona = contact.form.errors.persona;
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const dialCode = dialFromSelectValue(form.countryCode);
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      countryCode: dialCode,
      phone: `${dialCode} ${form.phone.trim()}`,
      email: form.email.trim(),
      persona: form.persona,
      program: form.program,
      requirements: form.requirements.trim(),
    };

    setIsSubmitting(true);
    setSubmitError("");

    try {
      console.log("[contact form]", payload);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setIsSuccess(true);
      setForm(initialForm(defaultCountry));
    } catch {
      setSubmitError(contact.form.errors.submit);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-line bg-ivory py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="contact-heading"
    >
      <Container className="grid items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
            {contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl"
          >
            {contact.title}{" "}
            <span className="text-gold-gradient">{contact.titleAccent}</span>
          </h2>
          <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
          <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base lg:text-lg">
            {contact.description}
          </p>

          {isSuccess ? (
            <div
              className="mt-10 rounded-[8px] border border-gold/50 bg-white p-6"
              role="status"
            >
              <p className="font-heading text-xl font-semibold text-ink">
                {contact.form.successTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {contact.form.successMessage}
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-[6px] border border-black bg-white px-4 text-sm font-medium text-black transition-colors duration-200 hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {contact.form.sendAnotherLabel}
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-ink">
                    {contact.form.firstNameLabel}{" "}
                    <span className="text-gold-dark">*</span>
                  </span>
                  <input
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(event) =>
                      updateField("firstName", event.target.value)
                    }
                    className={errors.firstName ? errorFieldClass : fieldClass}
                    aria-invalid={Boolean(errors.firstName)}
                  />
                  {errors.firstName ? (
                    <span className="mt-1.5 block text-xs text-red-600">
                      {errors.firstName}
                    </span>
                  ) : null}
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-ink">
                    {contact.form.lastNameLabel}{" "}
                    <span className="text-gold-dark">*</span>
                  </span>
                  <input
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(event) =>
                      updateField("lastName", event.target.value)
                    }
                    className={errors.lastName ? errorFieldClass : fieldClass}
                    aria-invalid={Boolean(errors.lastName)}
                  />
                  {errors.lastName ? (
                    <span className="mt-1.5 block text-xs text-red-600">
                      {errors.lastName}
                    </span>
                  ) : null}
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-ink">
                  {contact.form.phoneLabel}{" "}
                  <span className="text-gold-dark">*</span>
                </span>
                <div className="mt-2 flex gap-2">
                  <CountryCodePicker
                    value={form.countryCode}
                    options={contact.countryCodes}
                    onChange={(next) => updateField("countryCode", next)}
                    labels={contact.form.countryCode}
                  />
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    className={`min-w-0 flex-1 ${
                      errors.phone ? errorFieldClass.replace("mt-2 ", "") : fieldClass.replace("mt-2 ", "")
                    }`}
                    aria-invalid={Boolean(errors.phone)}
                  />
                </div>
                {errors.phone ? (
                  <span className="mt-1.5 block text-xs text-red-600">
                    {errors.phone}
                  </span>
                ) : null}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-ink">
                  {contact.form.emailLabel}
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className={errors.email ? errorFieldClass : fieldClass}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <span className="mt-1.5 block text-xs text-red-600">
                    {errors.email}
                  </span>
                ) : null}
              </label>

              <fieldset>
                <legend className="text-sm font-medium text-ink">
                  {contact.form.personaLabel}{" "}
                  <span className="text-gold-dark">*</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {contact.personas.map((persona) => {
                    const selected = form.persona === persona.value;

                    return (
                      <label
                        key={persona.value}
                        className={`inline-flex cursor-pointer items-center rounded-[6px] border px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                          selected
                            ? "border-black bg-black text-white"
                            : "border-line bg-white text-ink hover:border-gold"
                        }`}
                      >
                        <input
                          type="radio"
                          name="persona"
                          value={persona.value}
                          checked={selected}
                          onChange={() => updateField("persona", persona.value)}
                          className="sr-only"
                        />
                        {persona.label}
                      </label>
                    );
                  })}
                </div>
                {errors.persona ? (
                  <span className="mt-1.5 block text-xs text-red-600">
                    {errors.persona}
                  </span>
                ) : null}
              </fieldset>

              <label className="block">
                <span className="text-sm font-medium text-ink">
                  {contact.form.programLabel}
                </span>
                <select
                  name="program"
                  value={form.program}
                  onChange={(event) =>
                    updateField("program", event.target.value)
                  }
                  className={fieldClass}
                >
                  <option value="">{contact.form.programPlaceholder}</option>
                  {programOptions.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-ink">
                  {contact.form.requirementsLabel}
                </span>
                <textarea
                  name="requirements"
                  rows={4}
                  value={form.requirements}
                  onChange={(event) =>
                    updateField("requirements", event.target.value)
                  }
                  className={`${fieldClass} resize-y`}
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
                className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
              >
                {isSubmitting ? "Sending…" : contact.form.submitLabel}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <aside className="rounded-[8px] bg-black p-6 text-white sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
              {contact.officesLabel}
            </p>
            <ul className="mt-6 space-y-6">
              {contact.locations.map((location) => (
                <li key={location.region}>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {location.region}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {location.address}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {location.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                          className="text-sm font-medium text-gold-light transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </aside>

          <div className="relative p-3">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[8px] border border-gold/50"
            />
            <div className="relative overflow-hidden rounded-[8px] border border-line bg-white">
              <div className="relative aspect-[16/10] w-full sm:aspect-[21/9]">
                <Image
                  src={contact.image.src}
                  alt={contact.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[center_40%]"
                />
                {/* Soft bottom fade only — keeps the photo readable */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="inline-flex border border-gold/50 bg-black/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-light">
                    {contact.imageTag}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
