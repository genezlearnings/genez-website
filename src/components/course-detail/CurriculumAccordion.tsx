"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";

import type { CurriculumModule } from "@/data/programs";

type CurriculumAccordionProps = {
  modules: CurriculumModule[];
  /** Optional CTA for syllabus download (e.g. WhatsApp link). */
  downloadHref?: string;
};

export function CurriculumAccordion({ modules, downloadHref }: CurriculumAccordionProps) {
  const baseId = useId();
  const [activeModule, setActiveModule] = useState(0);

  const safeActive = useMemo(() => {
    if (!modules.length) return 0;
    return Math.min(Math.max(activeModule, 0), modules.length - 1);
  }, [activeModule, modules.length]);

  const active = modules[safeActive];

  return (
    <section
      id="curriculum"
      className="section-surface scroll-mt-24 border-y border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] py-16 sm:py-20"
      aria-labelledby="curriculum-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="curriculum-heading" className="heading-section-title">
            Curriculum
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">Pick a module to preview what you’ll learn in live sessions.</p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-[24px] border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[260px_1fr] lg:gap-8">
              {/* Left: module tabs (mobile = horizontal scroll) */}
              <div className="min-w-0">
                <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  {modules.map((mod, index) => {
                    const isOn = index === safeActive;
                    const tabId = `${baseId}-tab-${index}`;
                    const panelId = `${baseId}-panel`;
                    return (
                      <button
                        key={mod.title}
                        id={tabId}
                        type="button"
                        role="tab"
                        aria-selected={isOn}
                        aria-controls={panelId}
                        onClick={() => setActiveModule(index)}
                        className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                          isOn
                            ? "bg-[var(--primary)] text-white shadow-[0_8px_24px_rgba(74, 15, 94, 0.2)]"
                            : "border border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] text-[#6b7280] hover:border-[rgba(0,0,0,0.1)] hover:bg-white"
                        }`}
                      >
                        <span className="block min-w-[14rem] lg:min-w-0">{mod.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: content panel */}
              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${safeActive}`}
                className="min-w-0 rounded-[20px] border border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] p-6 sm:p-7"
              >
                {active ? (
                  <>
                    <h3 className="text-xl font-semibold tracking-[-0.5px] text-[#1a1a1a] sm:text-2xl">{active.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {active.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm leading-relaxed text-[#6b7280] sm:text-[15px]">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgba(74, 15, 94, 0.08)] text-[var(--primary)]">
                            ✔
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {downloadHref ? (
                      <div className="mt-7">
                        <Link
                          href={downloadHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--primary-hover)] to-[var(--primary-hover)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_55px_rgba(74, 15, 94, 0.28)] transition-transform duration-200 hover:scale-[1.01] hover:shadow-[0_26px_78px_rgba(74, 15, 94, 0.32)] sm:w-auto"
                        >
                          Download Syllabus
                        </Link>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <p className="text-sm text-[#6b7280]">No modules yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

