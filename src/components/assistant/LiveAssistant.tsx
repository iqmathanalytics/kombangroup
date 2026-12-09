"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  GraduationCap,
  MessageCircle,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  assistantContent,
  type AssistantFlowId,
} from "@/data/assistant";
import { content } from "@/data/content";
import {
  countryDialCodes,
  defaultCountryDial,
  dialFromSelectValue,
} from "@/data/country-codes";

type Step =
  | "home"
  | "persona"
  | "teamSize"
  | "program"
  | "consulting"
  | "details"
  | "success";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  notes: string;
};

const FLOW_ICONS = {
  training: GraduationCap,
  corporate: Building2,
  consulting: Briefcase,
} as const;

const STEP_PROGRESS: Record<Step, number> = {
  home: 8,
  persona: 28,
  teamSize: 28,
  program: 55,
  consulting: 55,
  details: 85,
  success: 100,
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const PANEL_CLOSE_MS = 220;

export function LiveAssistant() {
  const [open, setOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [panelVisible, setPanelVisible] = useState(false);
  const [flow, setFlow] = useState<AssistantFlowId | null>(null);
  const [step, setStep] = useState<Step>("home");
  const [persona, setPersona] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [program, setProgram] = useState("");
  const [consultingFocus, setConsultingFocus] = useState("");
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: defaultCountryDial,
    phone: "",
    notes: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<FormData>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryOptions = useMemo(
    () => [
      ...content.examTraining.categories.map((category) => ({
        id: category.id,
        title: category.title,
        description: category.description,
      })),
      {
        id: "not-sure",
        title: assistantContent.notSureCategory,
        description: "Tell us your goals and we will recommend the best fit.",
      },
    ],
    [],
  );

  const progress = STEP_PROGRESS[step];

  useEffect(() => {
    let cancelled = false;

    if (open) {
      setPanelMounted(true);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) setPanelVisible(true);
        });
      });
      return () => {
        cancelled = true;
      };
    }

    setPanelVisible(false);
    const timeout = window.setTimeout(() => {
      if (!cancelled) setPanelMounted(false);
    }, PANEL_CLOSE_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function reset() {
    setFlow(null);
    setStep("home");
    setPersona("");
    setTeamSize("");
    setProgram("");
    setConsultingFocus("");
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      countryCode: defaultCountryDial,
      phone: "",
      notes: "",
    });
    setFieldErrors({});
    setSubmitError("");
    setIsSubmitting(false);
  }

  function selectFlow(id: AssistantFlowId) {
    setFlow(id);
    if (id === "training") setStep("persona");
    else if (id === "corporate") setStep("teamSize");
    else setStep("consulting");
  }

  function goBack() {
    if (step === "persona" || step === "teamSize" || step === "consulting") {
      setStep("home");
      setFlow(null);
      return;
    }
    if (step === "program") {
      setStep(flow === "corporate" ? "teamSize" : "persona");
      return;
    }
    if (step === "details") {
      if (flow === "consulting") setStep("consulting");
      else setStep("program");
      return;
    }
    if (step === "success") reset();
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const errors: Partial<FormData> = {};
    if (!form.firstName.trim()) errors.firstName = assistantContent.errors.firstName;
    if (!form.lastName.trim()) errors.lastName = assistantContent.errors.lastName;
    if (!isValidEmail(form.email.trim())) errors.email = assistantContent.errors.email;
    if (!isValidPhone(form.phone)) errors.phone = assistantContent.errors.phone;
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setIsSubmitting(true);
    setSubmitError("");

    const interest =
      flow === "consulting"
        ? consultingFocus
        : program || "General training interest";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "live-assistant",
          flow,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          countryCode: dialFromSelectValue(form.countryCode),
          phone: form.phone.trim(),
          persona: persona || (flow === "corporate" ? "corporate" : ""),
          teamSize,
          program: interest,
          consultingFocus,
          requirements: [
            `Assistant flow: ${flow}`,
            persona ? `Persona: ${persona}` : null,
            teamSize ? `Team size: ${teamSize}` : null,
            program ? `Training category: ${program}` : null,
            consultingFocus ? `Consulting focus: ${consultingFocus}` : null,
            form.notes.trim() || null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      if (!response.ok) throw new Error("submit failed");
      setStep("success");
    } catch {
      setSubmitError(assistantContent.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  const optionButtonClass =
    "w-full rounded-[8px] border border-line bg-white p-3.5 text-left transition-colors duration-200 hover:border-gold hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex justify-end p-4 sm:p-6">
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {panelMounted ? (
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="komban-assistant-title"
            className={`assistant-panel flex max-h-[min(640px,calc(100vh-6.5rem))] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-[12px] border border-line bg-white shadow-[0_18px_50px_rgba(10,10,10,0.18)] ${
              panelVisible ? "is-open" : "is-closing"
            }`}
          >
            <header className="bg-gold-gradient px-4 py-3 text-black">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-black"
                  >
                    <Image
                      src="/logo.png"
                      alt=""
                      width={36}
                      height={36}
                      className="h-8 w-8 object-contain"
                    />
                  </span>
                  <div>
                    <h2
                      id="komban-assistant-title"
                      className="font-heading text-sm font-semibold tracking-wide text-black"
                    >
                      {assistantContent.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-black/70">
                      {assistantContent.statusLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-[6px] px-2 py-1 text-xs text-black/70 transition-colors hover:bg-black/10 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {assistantContent.closeLabel}
                </button>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-black/55">
                  <span>{assistantContent.flowLabel}</span>
                  <span>{progress}%</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-black/20">
                  <div
                    className="h-full bg-black transition-[width] duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto bg-ivory px-4 py-4">
              {step !== "home" && step !== "success" ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="mb-3 inline-flex items-center gap-1 text-xs font-medium text-ink/60 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  {assistantContent.backLabel}
                </button>
              ) : null}

              {step === "home" ? (
                <div>
                  <span className="inline-flex rounded-[4px] bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                    {assistantContent.startBadge}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
                    {assistantContent.startHeadline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {assistantContent.startDescription}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {assistantContent.flows.map((item) => {
                      const Icon = FLOW_ICONS[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectFlow(item.id)}
                          className={optionButtonClass}
                        >
                          <span className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-black text-gold">
                              <Icon className="h-4 w-4" aria-hidden />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-ink">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-xs leading-relaxed text-ink/60">
                                {item.description}
                              </span>
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/45">
                      {assistantContent.quickLinksLabel}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {assistantContent.quickLinks.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex rounded-[6px] border border-line bg-white px-2.5 py-1 text-xs text-ink/70 transition-colors hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}

              {step === "persona" ? (
                <ChoiceStep
                  title={assistantContent.steps.persona.title}
                  description={assistantContent.steps.persona.description}
                  options={assistantContent.personas}
                  onSelect={(id) => {
                    setPersona(id);
                    setStep("program");
                  }}
                  buttonClass={optionButtonClass}
                />
              ) : null}

              {step === "teamSize" ? (
                <ChoiceStep
                  title={assistantContent.steps.teamSize.title}
                  description={assistantContent.steps.teamSize.description}
                  options={assistantContent.teamSizes}
                  onSelect={(id) => {
                    setTeamSize(id);
                    setStep("program");
                  }}
                  buttonClass={optionButtonClass}
                />
              ) : null}

              {step === "consulting" ? (
                <ChoiceStep
                  title={assistantContent.steps.consulting.title}
                  description={assistantContent.steps.consulting.description}
                  options={assistantContent.consultingFocus}
                  onSelect={(id) => {
                    setConsultingFocus(id);
                    setStep("details");
                  }}
                  buttonClass={optionButtonClass}
                />
              ) : null}

              {step === "program" ? (
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {assistantContent.steps.program.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65">
                    {assistantContent.steps.program.description}
                  </p>
                  <div className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
                    {categoryOptions.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => {
                          setProgram(category.title);
                          setStep("details");
                        }}
                        className={optionButtonClass}
                      >
                        <span className="block text-sm font-semibold text-ink">
                          {category.title}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-ink/60">
                          {category.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {step === "details" ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {assistantContent.steps.details.title}
                  </h3>
                  <p className="text-sm text-ink/65">
                    {flow === "consulting"
                      ? assistantContent.steps.detailsConsulting.description
                      : flow === "corporate"
                        ? assistantContent.steps.detailsCorporate.description
                        : assistantContent.steps.details.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Field
                      label={assistantContent.fields.firstName}
                      value={form.firstName}
                      error={fieldErrors.firstName}
                      onChange={(value) =>
                        setForm((current) => ({ ...current, firstName: value }))
                      }
                    />
                    <Field
                      label={assistantContent.fields.lastName}
                      value={form.lastName}
                      error={fieldErrors.lastName}
                      onChange={(value) =>
                        setForm((current) => ({ ...current, lastName: value }))
                      }
                    />
                  </div>
                  <Field
                    label={assistantContent.fields.email}
                    type="email"
                    value={form.email}
                    error={fieldErrors.email}
                    onChange={(value) =>
                      setForm((current) => ({ ...current, email: value }))
                    }
                  />
                  <div>
                    <label className="text-xs font-medium text-ink/70">
                      {assistantContent.fields.phone}
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <select
                        value={form.countryCode}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            countryCode: event.target.value,
                          }))
                        }
                        className="w-[9.5rem] shrink-0 rounded-[6px] border border-line bg-white px-2 py-2.5 text-sm outline-none focus:border-gold"
                        aria-label={assistantContent.fields.countryCode}
                      >
                        {countryDialCodes.map((code) => (
                          <option
                            key={code.selectValue}
                            value={code.selectValue}
                          >
                            {code.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            phone: event.target.value,
                          }))
                        }
                        className="min-w-0 flex-1 rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-gold"
                      />
                    </div>
                    {fieldErrors.phone ? (
                      <p className="mt-1 text-xs text-red-600">
                        {fieldErrors.phone}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className="text-xs font-medium text-ink/70">
                      {assistantContent.fields.notes}
                    </label>
                    <textarea
                      value={form.notes}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          notes: event.target.value,
                        }))
                      }
                      rows={3}
                      placeholder={assistantContent.fields.notesPlaceholder}
                      className="mt-1.5 w-full resize-none rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-gold"
                    />
                  </div>
                  {submitError ? (
                    <p className="text-xs text-red-600">{submitError}</p>
                  ) : null}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-transparent bg-black text-sm font-medium text-white transition-colors hover:border-gold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {isSubmitting
                      ? assistantContent.submittingLabel
                      : assistantContent.submitLabel}
                  </button>
                </form>
              ) : null}

              {step === "success" ? (
                <div className="py-2 text-center">
                  <div
                    aria-hidden
                    className="mx-auto h-0.5 w-12 bg-gold-gradient"
                  />
                  <h3 className="mt-4 font-heading text-xl font-semibold text-ink">
                    {assistantContent.successTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">
                    {assistantContent.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-[6px] border border-black bg-white px-4 text-sm font-medium text-black transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {assistantContent.restartLabel}
                  </button>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="komban-assistant-title"
          aria-label={
            open ? assistantContent.closeLabel : assistantContent.launcherLabel
          }
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-black shadow-[0_10px_30px_rgba(10,10,10,0.22)] ring-1 ring-gold-dark/40 transition-transform duration-200 hover:scale-[1.03] hover:ring-2 hover:ring-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark"
        >
          <MessageCircle
            className={`assistant-launcher-icon absolute h-5 w-5 ${
              open ? "is-hidden" : "is-visible"
            }`}
            aria-hidden
          />
          <X
            className={`assistant-launcher-icon absolute h-5 w-5 ${
              open ? "is-visible" : "is-hidden"
            }`}
            aria-hidden
          />
        </button>
      </div>
    </div>
  );
}

function ChoiceStep({
  title,
  description,
  options,
  onSelect,
  buttonClass,
}: {
  title: string;
  description: string;
  options: { id: string; label: string }[];
  onSelect: (id: string) => void;
  buttonClass: string;
}) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink/65">{description}</p>
      <div className="mt-4 space-y-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className={buttonClass}
          >
            <span className="text-sm font-medium text-ink">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-ink/70">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
