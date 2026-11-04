"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { useId, useMemo, useState, type CSSProperties } from "react";

import type { CurriculumModule } from "@/data/programs";

const BRAND = "#7b2979";

const NAV_GRADIENT = "linear-gradient(135deg, #160021 0%, #2a083d 45%, #3b1052 100%)";

/** Circle track column width in the desktop nav grid. */
const TRACK_COL_PX = 40;

type CurriculumAccordionProps = {
  modules: CurriculumModule[];
  /** e.g. "15 weeks" — shown in section subtitle when provided. */
  durationLabel?: string;
  /** Optional section heading override. */
  heading?: string;
  /** Optional section subtitle override. */
  subtitle?: string;
};

function normalizeModules(modules: CurriculumModule[]) {
  return modules.map((mod, index) => ({
    module: mod.module ?? index + 1,
    duration: mod.duration ?? "",
    title: mod.title,
    bullets: mod.bullets ?? [],
  }));
}

export function CurriculumAccordion({
  modules,
  durationLabel,
  heading = "Curriculum",
  subtitle,
}: CurriculumAccordionProps) {
  const baseId = useId();
  const reduce = useReducedMotion();
  const [activeModule, setActiveModule] = useState(0);

  const normalized = useMemo(() => normalizeModules(modules), [modules]);

  const safeActive = useMemo(() => {
    if (!normalized.length) return 0;
    return Math.min(Math.max(activeModule, 0), normalized.length - 1);
  }, [activeModule, normalized.length]);

  const active = normalized[safeActive];
  const totalModules = normalized.length;
  const progressPct = totalModules > 1 ? ((safeActive + 1) / totalModules) * 100 : 100;

  const sectionLead =
    subtitle ??
    (durationLabel
      ? `Complete ${durationLabel} roadmap across ${totalModules} modules.`
      : `Explore ${totalModules} modules in the program roadmap.`);

  return (
    <section
      id="curriculum"
      className="scroll-mt-24 border-y border-[rgba(0,0,0,0.06)] bg-[#f8f7fa] py-12 sm:py-16"
      aria-labelledby="curriculum-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="curriculum-heading" className="heading-section-title">
            {heading}
          </h2>
          <p className="mt-3 text-sm text-[#6b7280] sm:text-base">{sectionLead}</p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl sm:mt-10">
          {/* Progress bar — full width above roadmap */}
          <div className="mb-4 flex items-center justify-between gap-3 px-1 sm:mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              Module {safeActive + 1} of {totalModules}
            </p>
            <p className="text-xs font-medium text-[#64748b]">
              {Math.round(progressPct)}% explored
            </p>
          </div>
          <div
            className="mb-5 h-1 overflow-hidden rounded-full bg-[rgba(123,41,121,0.1)] sm:mb-6"
            role="progressbar"
            aria-valuenow={safeActive + 1}
            aria-valuemin={1}
            aria-valuemax={totalModules}
            aria-label="Curriculum progress"
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${BRAND} 0%, #9d4a9b 100%)` }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.4, 0, 0.2,  1] }}
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_12px_40px_rgba(123,41,121,0.08)]">
            <div className="grid lg:grid-cols-[minmax(0,240px)_1fr] xl:grid-cols-[minmax(0,280px)_1fr]">
              {/* Left: vertical module navigation */}
              <nav
                className="relative overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r lg:border-white/10"
                style={{ background: NAV_GRADIENT }}
                aria-label="Curriculum modules"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-[72px]"
                  style={{ backgroundColor: `${BRAND}44` }}
                  aria-hidden
                />

                {/* Mobile: horizontal scroll */}
                <div className="relative flex gap-2 overflow-x-auto p-3 lg:hidden">
                  {normalized.map((mod, index) => {
                    const isOn = index === safeActive;
                    return (
                      <button
                        key={`mobile-${mod.module}-${mod.title}`}
                        type="button"
                        onClick={() => setActiveModule(index)}
                        aria-current={isOn ? "step" : undefined}
                        className={`flex shrink-0 flex-col rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 ${
                          isOn
                            ? "bg-white text-[#0F172A] shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                            : "border border-white/15 bg-white/5 text-white/70 hover:border-white/25 hover:bg-white/10 hover:text-white/90"
                        }`}
                      >
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.1em] ${
                            isOn ? "text-[var(--primary)]" : "opacity-80"
                          }`}
                        >
                          Module {mod.module}
                        </span>
                        <span className="mt-0.5 max-w-[9rem] truncate text-xs font-semibold">
                          {mod.duration || mod.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Desktop: vertical module nav */}
                <ol className="relative hidden py-4 pl-5 pr-3 lg:block">
                  {normalized.map((mod, index) => {
                    const isOn = index === safeActive;
                    const tabId = `${baseId}-tab-${index}`;
                    const panelId = `${baseId}-panel`;

                    return (
                      <li
                        key={`desktop-${mod.module}-${mod.title}`}
                        className="group relative grid grid-cols-[var(--curriculum-track-col)_minmax(0,1fr)] items-start gap-x-3.5 py-1.5"
                        style={{ "--curriculum-track-col": `${TRACK_COL_PX}px` } as CSSProperties}
                      >
                        {/* Module number */}
                        <div className="flex justify-center pt-2.5">
                          <span
                            className={`relative z-20 flex shrink-0 items-center justify-center rounded-full font-bold transition-all duration-200 ${
                              isOn
                                ? "h-10 w-10 translate-x-0.5 border-0 bg-white text-sm text-[var(--primary)] shadow-[0_4px_18px_rgba(0,0,0,0.28),0_0_0_3px_rgba(255,255,255,0.12)]"
                                : "h-8 w-8 border-2 border-white/25 bg-white/[0.1] text-xs text-white/80 group-hover:border-white/40 group-hover:bg-white/[0.14] group-hover:text-white"
                            }`}
                            aria-hidden
                          >
                            {mod.module}
                          </span>
                        </div>

                        <button
                          id={tabId}
                          type="button"
                          role="tab"
                          aria-selected={isOn}
                          aria-controls={panelId}
                          onClick={() => setActiveModule(index)}
                          className={`min-w-0 rounded-xl text-left transition-all duration-200 ${
                            isOn
                              ? "relative z-10 -ml-2 bg-white py-3 pl-3.5 pr-3 shadow-[0_10px_36px_rgba(0,0,0,0.26)] ring-1 ring-white/25"
                              : "py-2.5 pl-0.5 hover:bg-white/[0.06]"
                          }`}
                        >
                          <span className="flex items-start gap-2">
                            <span className="min-w-0 flex-1">
                              {mod.duration ? (
                                <span
                                  className={`block text-[10px] font-semibold uppercase tracking-[0.1em] ${
                                    isOn
                                      ? "text-[var(--primary)]"
                                      : "text-white/50 group-hover:text-white/65"
                                  }`}
                                >
                                  {mod.duration}
                                </span>
                              ) : null}
                              <span
                                className={`mt-0.5 block text-sm font-semibold leading-snug tracking-[-0.02em] ${
                                  isOn
                                    ? "text-[#0F172A]"
                                    : "text-white/70 group-hover:text-white/90"
                                }`}
                              >
                                {mod.title}
                              </span>
                            </span>

                            <ChevronRight
                              className={`mt-0.5 h-4 w-4 shrink-0 transition-all duration-200 ${
                                isOn
                                  ? "translate-x-0 text-[var(--primary)] opacity-100"
                                  : "text-white/0 group-hover:text-white/35"
                              }`}
                              aria-hidden
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Right: module preview */}
              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${safeActive}`}
                className="relative min-h-[320px] overflow-hidden p-5 sm:p-7 lg:p-8"
              >
                <AnimatePresence mode="wait">
                  {active ? (
                    <motion.div
                      key={safeActive}
                      initial={reduce ? false : { opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? undefined : { opacity: 0, x: -12 }}
                      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center rounded-full border border-[rgba(123,41,121,0.14)] bg-[rgba(123,41,121,0.06)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]"
                          style={{ color: BRAND }}
                        >
                          Module {active.module}
                        </span>
                        {active.duration ? (
                          <span className="inline-flex items-center rounded-full border border-[rgba(0,0,0,0.06)] bg-[#f8f7fa] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#64748b]">
                            {active.duration}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 text-balance text-xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-2xl">
                        {active.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#64748b]">
                        {active.bullets.length} topics covered in live mentor-led sessions
                      </p>

                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-4">
                        {active.bullets.map((topic, topicIndex) => (
                          <motion.li
                            key={topic}
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.25,
                              delay: reduce ? 0 : 0.04 + topicIndex * 0.04,
                              ease: "easeOut",
                            }}
                            className="flex items-start gap-2.5 rounded-lg border border-transparent px-1 py-1 text-sm text-[#374151] transition-colors hover:border-[rgba(123,41,121,0.08)] hover:bg-[rgba(123,41,121,0.03)]"
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(123,41,121,0.08)] text-[var(--primary)]"
                              aria-hidden
                            >
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                            <span className="leading-snug">{topic}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : (
                    <p className="text-sm text-[#6b7280]">No modules yet.</p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
