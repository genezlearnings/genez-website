import type { LucideIcon } from "lucide-react";
import { Award, ClipboardCheck, Users, Video } from "lucide-react";

import type {
  Program,
  ProgramOverviewContent,
  ProgramOverviewFeature,
  ProgramOverviewFeatureIcon,
} from "@/data/programs";
import { Reveal } from "@/components/ui";

const BRAND = "#7b2979";

const FEATURE_ICONS: Record<ProgramOverviewFeatureIcon, LucideIcon> = {
  live: Video,
  mentor: Users,
  assignments: ClipboardCheck,
  certificate: Award,
};

type ProgramOverviewProps = {
  program: Program;
};

function FeatureCard({ feature }: { feature: ProgramOverviewFeature }) {
  const Icon = FEATURE_ICONS[feature.icon];

  return (
    <article className="group flex flex-col gap-3 rounded-xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[rgba(123,41,121,0.14)] hover:shadow-[0_8px_28px_rgba(123,41,121,0.1)] sm:p-4.5">
      <div
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(123,41,121,0.1)] bg-[linear-gradient(145deg,#faf8fc_0%,#f3edf7_100%)] text-[var(--primary)] transition-colors duration-200 group-hover:border-[rgba(123,41,121,0.2)] group-hover:bg-[linear-gradient(145deg,#ffffff_0%,#f8f2fa_100%)]"
        aria-hidden
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
      </div>
      <h3 className="text-sm font-semibold leading-snug tracking-[-0.02em] text-[#0F172A] sm:text-[15px]">
        {feature.title}
      </h3>
    </article>
  );
}

function PremiumOverview({ overview }: { overview: ProgramOverviewContent }) {
  return (
    <Reveal delay={0.04}>
      <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="min-w-0">
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: BRAND }}
          >
            {overview.sectionTitle}
          </p>
          <h2
            id="program-overview-heading"
            className="mt-2 text-balance text-[clamp(1.35rem,3vw,1.75rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-[#0F172A]"
          >
            {overview.heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#64748b] sm:text-[15px]">
            {overview.description}
          </p>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2.5">
            {overview.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: BRAND }}
                  aria-hidden
                />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-3.5" aria-label="Program features">
          {overview.features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function DefaultOverview({ program }: { program: Program }) {
  return (
    <>
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 id="program-overview-heading" className="heading-section-title">
          Program Overview
        </h2>
        <p className="mt-3 text-lg text-[#6b7280]">
          Industry-oriented learning designed for life science students and freshers.
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="card-premium mt-12 p-6 sm:p-8 lg:p-10">
          <p className="text-sm leading-relaxed text-[#4b5563] sm:text-base">{program.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="glass-card-light rounded-full border-[rgba(0,0,0,0.06)] px-4 py-2 text-xs font-semibold tracking-[0.02em] text-[var(--primary)] shadow-[0_4px_14px_rgba(0,0,0,0.05)] sm:text-sm">
              {program.duration}
            </span>
            <span className="glass-card-light rounded-full border-[rgba(0,0,0,0.06)] px-4 py-2 text-xs font-semibold tracking-[0.02em] text-[var(--primary)] shadow-[0_4px_14px_rgba(0,0,0,0.05)] sm:text-sm">
              {program.level}
            </span>
          </div>
        </div>
      </Reveal>
    </>
  );
}

export function ProgramOverview({ program }: ProgramOverviewProps) {
  return (
    <section className="section-surface py-7 sm:py-9" aria-labelledby="program-overview-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {program.overview ? (
          <PremiumOverview overview={program.overview} />
        ) : (
          <DefaultOverview program={program} />
        )}
      </div>
    </section>
  );
}
