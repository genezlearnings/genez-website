import type { CareerOutcome } from "@/data/programs";
import { Reveal } from "@/components/ui";

type CareerOutcomesProps = {
  outcomes: CareerOutcome[];
};

export function CareerOutcomes({ outcomes }: CareerOutcomesProps) {
  return (
    <section className="section-surface border-t border-[rgba(0,0,0,0.06)] py-16 sm:py-20" aria-labelledby="career-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="career-heading" className="heading-section-title">
            Career outcomes
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">
            Typical titles and salary bands in India — your offer depends on city, education, and proof of work.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {outcomes.map((o, i) => (
            <Reveal key={o.role} delay={i * 0.06}>
              <div className="card-premium flex flex-col bg-white p-6">
                <h3 className="text-lg font-semibold tracking-[-0.5px] text-[#1a1a1a]">{o.role}</h3>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--primary)]">
                  {o.salaryRange}
                </p>
                {o.note && <p className="mt-3 text-sm leading-relaxed text-[#6b7280]">{o.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

