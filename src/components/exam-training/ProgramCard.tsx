import Link from "next/link";
import type { TrainingProgram } from "@/data/content";
import { content } from "@/data/content";
import { buildEnquireHref } from "@/lib/enquire";

type ProgramCardProps = {
  program: TrainingProgram;
};

export function ProgramCard({ program }: ProgramCardProps) {
  const { examTraining } = content;
  const knowMoreHref = program.slug
    ? `/trainings/${program.slug}`
    : buildEnquireHref(program.name);

  return (
    <article className="flex h-full flex-col rounded-[8px] border border-line bg-white p-5 sm:p-6">
      {program.inDemand ? (
        <span className="inline-flex w-fit rounded-[4px] bg-gold px-2.5 py-1 text-[11px] font-medium text-white">
          {examTraining.inDemandLabel}
        </span>
      ) : null}

      <h3
        className={`font-heading text-lg font-semibold text-ink sm:text-xl ${
          program.inDemand ? "mt-3" : ""
        }`}
      >
        {program.name}
      </h3>

      {program.description ? (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">
          {program.description}
        </p>
      ) : (
        <div className="flex-1" />
      )}

      <div className="mt-5">
        <Link
          href={knowMoreHref}
          className="inline-flex h-10 items-center justify-center rounded-[6px] border border-transparent bg-black px-4 text-sm font-medium text-white transition-colors duration-200 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {examTraining.knowMoreLabel}
        </Link>
      </div>
    </article>
  );
}
