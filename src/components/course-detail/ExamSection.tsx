import { Reveal } from "@/components/Reveal";
import { CountStat } from "@/components/course-detail/CountStat";
import { DetailIcon } from "@/components/course-detail/DetailIcon";
import { DetailSection } from "@/components/course-detail/DetailSection";
import type { CourseDetailContent } from "@/data/course-pages/types";

export function ExamSection({ exam }: { exam: CourseDetailContent["exam"] }) {
  return (
    <DetailSection id="exam" heading={exam}>
      <Reveal>
        <div className="grid gap-6 rounded-[8px] border border-line bg-ivory px-6 py-7 @xl:grid-cols-3 @xl:divide-x @xl:divide-line @xl:px-0">
          {exam.stats.map((stat) => (
            <div key={stat.label} className="@xl:px-8">
              <CountStat
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="mt-6 overflow-hidden rounded-[8px] border border-line">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">{exam.tableCaption}</caption>
            <thead className="bg-black text-white">
              <tr>
                {exam.columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exam.rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-line transition-colors duration-200 odd:bg-white even:bg-ivory/60 hover:bg-[color-mix(in_srgb,var(--gold-light)_14%,white)]"
                >
                  <th scope="row" className="w-[42%] px-5 py-3.5 font-medium text-ink/60">
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 font-medium text-ink">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 @xl:grid-cols-2">
        {exam.notes.map((note, index) => (
          <Reveal key={note.title} delayMs={index * 100}>
            <div className="detail-card flex h-full gap-4 rounded-[8px] border border-line bg-white p-5">
              {note.icon ? (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-black text-gold-light">
                  <DetailIcon name={note.icon} />
                </span>
              ) : null}
              <div>
                <h3 className="font-heading text-sm font-semibold text-ink">{note.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{note.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </DetailSection>
  );
}
