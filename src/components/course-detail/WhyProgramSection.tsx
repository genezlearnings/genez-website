"use client";

import type { Program, WhyProgramContent } from "@/data/programs";
import { Reveal } from "@/components/ui";
import { useInView } from "framer-motion";
import { useRef } from "react";

import {
  BioinformaticsMarketIllustration,
  GrowthIllustration,
  SkillsGainIllustration,
} from "./why-program-illustrations";

const BRAND = "#7b2979";

const darkCardClass =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,#1A0B2A_0%,#2A1240_52%,#3A1454_100%)] shadow-[0_24px_64px_rgba(123,41,121,0.24)]";

const lightCardClass =
  "relative overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white shadow-[0_10px_36px_rgba(0,0,0,0.06)]";

type WhyProgramSectionProps = {
  program: Program;
};

function FeaturedCard({ card }: { card: WhyProgramContent["feature"] }) {
  const chartWrapRef = useRef<HTMLDivElement | null>(null);
  const isChartInView = useInView(chartWrapRef, {
    amount: 0.45,
    once: false,
    margin: "0px 0px -8% 0px",
  });
  const isMarketChart = card.visual === "bioinformatics-market";

  return (
    <article className={`${darkCardClass} flex h-full min-h-[440px] flex-col sm:min-h-[520px]`}>
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[80px]"
        style={{ backgroundColor: `${BRAND}55` }}
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col px-5 pt-6 pb-4 sm:px-7 sm:pt-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c084fc]">
          {card.chartLabel}
        </p>
        <div ref={chartWrapRef} className="mt-1 flex min-h-[280px] flex-1 items-center sm:min-h-[320px]">
          {isMarketChart ? (
            <BioinformaticsMarketIllustration
              key={isChartInView ? "market-in-view" : "market-out-of-view"}
              className="h-full w-full"
              animated={isChartInView}
              metric={card.metric}
              cagr={card.cagr}
              points={card.points}
            />
          ) : (
            <GrowthIllustration
              key={isChartInView ? "graph-in-view" : "graph-out-of-view"}
              className="h-full w-full"
              animated={isChartInView}
              metric={card.metric}
            />
          )}
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-4 sm:px-7 sm:py-5">
        <h3 className="text-base font-semibold tracking-[-0.02em] text-white sm:text-lg">{card.title}</h3>
        <p className="mt-1 text-xs text-white/55 sm:text-[13px]">{card.description}</p>
        {card.source ? (
          <p className="mt-2.5 text-[10px] leading-relaxed text-white/40 sm:text-[11px]">{card.source}</p>
        ) : null}
      </div>
    </article>
  );
}

function OutcomeCard({ card }: { card: WhyProgramContent["outcome"] }) {
  return (
    <article className={`${lightCardClass} flex h-full min-h-[180px] flex-col justify-center p-5 sm:p-6`}>
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: BRAND }}
          >
            {card.sectionTitle}
          </p>
          <h3 className="mt-2 text-base font-semibold leading-snug tracking-[-0.025em] text-[#0F172A] sm:text-lg">
            {card.heading}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{card.description}</p>
        </div>
        <SkillsGainIllustration className="hidden h-[88px] w-[88px] shrink-0 sm:block" />
      </div>
    </article>
  );
}

function SkillsCard({ card }: { card: WhyProgramContent["skills"] }) {
  return (
    <article className={`${lightCardClass} flex h-full flex-col p-5 sm:p-6`}>
      <p
        className="text-[10px] font-semibold uppercase tracking-[0.16em]"
        style={{ color: BRAND }}
      >
        {card.sectionTitle}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex w-auto rounded-full border border-[rgba(123,41,121,0.14)] bg-[#faf8fc] px-3.5 py-1.5 text-xs font-semibold text-[#374151] transition-[transform,box-shadow,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[rgba(123,41,121,0.28)] hover:bg-white hover:shadow-[0_4px_14px_rgba(123,41,121,0.1)] sm:text-[13px]"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export function WhyProgramSection({ program }: WhyProgramSectionProps) {
  const content = program.whyProgram;
  if (!content) return null;

  return (
    <section
      className="border-t border-[rgba(0,0,0,0.06)] bg-[#f8f7fa] py-14 sm:py-16"
      aria-labelledby="why-program-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="why-program-heading" className="heading-section-title text-balance">
            {content.sectionTitle}
          </h2>
          <p className="mt-3 text-sm text-[#6b7280] sm:text-base">{content.sectionSubtitle}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:grid-rows-2 lg:gap-5">
          <Reveal delay={0.04} className="lg:row-span-2">
            <FeaturedCard card={content.feature} />
          </Reveal>
          <Reveal delay={0.08}>
            <OutcomeCard card={content.outcome} />
          </Reveal>
          <Reveal delay={0.12}>
            <SkillsCard card={content.skills} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
