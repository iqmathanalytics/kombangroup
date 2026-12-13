"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ProgramCard } from "@/components/exam-training/ProgramCard";
import { TabSwitcher } from "@/components/exam-training/TabSwitcher";
import { content } from "@/data/content";
import { hasCourseDetailTemplate } from "@/data/course-pages";

const PANEL_ID = "training-category-panel";

export function ExamTraining() {
  const { examTraining } = content;
  const defaultCategoryId =
    examTraining.categories.find((category) => category.id === "project-management")
      ?.id ?? examTraining.categories[0]?.id ?? "";
  const [activeTab, setActiveTab] = useState(defaultCategoryId);

  const tabs = useMemo(
    () =>
      examTraining.categories.map((category) => ({
        id: category.id,
        label: category.title,
      })),
    [examTraining.categories],
  );

  const activeCategory = useMemo(
    () =>
      examTraining.categories.find((category) => category.id === activeTab) ??
      examTraining.categories[0],
    [activeTab, examTraining.categories],
  );

  const orderedPrograms = useMemo(() => {
    if (!activeCategory) return [];
    return [...activeCategory.programs].sort((a, b) => {
      const aNew = a.slug ? hasCourseDetailTemplate(a.slug) : false;
      const bNew = b.slug ? hasCourseDetailTemplate(b.slug) : false;
      if (aNew === bNew) return 0;
      return aNew ? -1 : 1;
    });
  }, [activeCategory]);

  if (!activeCategory) return null;

  return (
    <section
      id="exam-training"
      className="bg-ivory py-10 sm:py-12 md:py-16 lg:py-20"
      aria-labelledby="exam-training-heading"
    >
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {examTraining.eyebrow}
            </p>
            <h2
              id="exam-training-heading"
              className="mt-3 font-heading text-2xl font-bold text-ink sm:mt-4 sm:text-3xl md:text-4xl"
            >
              {examTraining.title}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-gold-gradient sm:mt-6" />
            <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base lg:text-lg">
              {examTraining.description}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60} className="mt-8 sm:mt-10 lg:mt-12">
          <TabSwitcher
            tabs={tabs}
            activeId={activeTab}
            onChange={setActiveTab}
            panelId={PANEL_ID}
          />

          <div
            id={PANEL_ID}
            role="tabpanel"
            aria-labelledby={`training-tab-${activeCategory.id}`}
            className="mt-6 rounded-[8px] border border-line bg-white/70 p-5 sm:mt-8 sm:p-7"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.18em]">
              {activeCategory.title}
            </p>
            <h3 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {activeCategory.title}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/70 sm:text-base">
              {activeCategory.description}
            </p>
          </div>
        </Reveal>

        {orderedPrograms.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-3">
            {orderedPrograms.map((program) => (
              <ProgramCard key={program.slug ?? program.name} program={program} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-[8px] border border-line bg-white p-5 text-sm text-ink/60 sm:mt-10">
            {examTraining.emptyProgramsMessage}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
          <Link
            href={examTraining.calendarCta.href}
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {examTraining.calendarCta.label}
          </Link>
          <Link
            href={examTraining.contactCta.href}
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-black bg-white px-6 text-sm font-medium text-black transition-colors duration-200 hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {examTraining.contactCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
