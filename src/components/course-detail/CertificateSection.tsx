import Link from "next/link";

import { Reveal } from "@/components/ui";

const certificatePoints = [
  "Completion certificate from GeneZ Learnings LLP",
  "Shareable achievement",
  "Industry-oriented learning validation",
  "Useful for resumes and LinkedIn",
];

export function CertificateSection() {
  return (
    <section className="section-surface border-t border-[rgba(0,0,0,0.06)] py-16 sm:py-20" aria-labelledby="certificate-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <div className="card-premium relative overflow-hidden p-6 sm:p-8">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[rgba(74,15,94,0.08)] blur-2xl" aria-hidden />
              <div className="relative rounded-2xl border border-[rgba(74,15,94,0.18)] bg-gradient-to-br from-white to-[#f8f5fc] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">GeneZ Learnings LLP</p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.4px] text-[#1a1a1a] sm:text-2xl">Program Completion Certificate</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6b7280]">Awarded to learners who complete the program successfully.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div>
              <h2 id="certificate-heading" className="heading-section-title text-left">
                Program Completion Certificate
              </h2>
              <ul className="mt-6 space-y-3">
                {certificatePoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#6b7280] sm:text-base">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgba(74,15,94,0.08)] text-[var(--primary)]">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_42px_rgba(74,15,94,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_52px_rgba(74,15,94,0.3)]"
                >
                  View Sample Certificate
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
