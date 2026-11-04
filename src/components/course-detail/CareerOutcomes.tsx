"use client";

import type { CareerOutcome } from "@/data/programs";
import { Reveal } from "@/components/ui";
import { useEffect, useRef, useState } from "react";

type CareerOutcomesProps = {
  outcomes?: CareerOutcome[];
  summary?: string;
};

type Opportunity = {
  role: string;
  salary: string;
  level?: string;
};

const defaultOpportunities: Opportunity[] = [
  { role: "Clinical Data Management Trainee", salary: "₹3–5 LPA*", level: "Entry-Level Role" },
  { role: "Clinical Data Associate", salary: "₹4–7 LPA*", level: "Entry-Level Role" },
  { role: "Senior Clinical Data Associate", salary: "₹6–10 LPA*", level: "Mid-Level Role" },
  { role: "Clinical Data Manager", salary: "₹10+ LPA*", level: "Leadership Role" },
  { role: "Clinical Trial Assistant", salary: "₹3–5 LPA*", level: "Entry-Level Role" },
  { role: "Clinical Research Coordinator", salary: "₹4–8 LPA*", level: "Mid-Level Role" },
];

export function CareerOutcomes(props: CareerOutcomesProps) {
  const outcomes = props.outcomes?.map((item) => ({
    role: item.role,
    salary: item.salaryRange,
    level: item.level ?? item.note,
  })) ?? defaultOpportunities;

  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const visibleRatiosRef = useRef<Map<number, number>>(new Map());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");

    const update = () => {
      setIsMobileView(media.matches);
      if (!media.matches) setActiveIndex(0);
    };

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobileView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.index ?? -1);
          if (index < 0) continue;
          if (entry.isIntersecting) visibleRatiosRef.current.set(index, entry.intersectionRatio);
          else visibleRatiosRef.current.delete(index);
        }

        let bestIndex = 0;
        let bestRatio = -1;
        for (const [index, ratio] of visibleRatiosRef.current) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIndex = index;
          }
        }

        if (bestRatio >= 0) {
          setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -25% 0px",
        threshold: [0.1, 0.25, 0.4, 0.6, 0.8],
      },
    );

    for (const card of cardRefs.current) {
      if (card) observer.observe(card);
    }

    return () => {
      observer.disconnect();
      visibleRatiosRef.current.clear();
    };
  }, [isMobileView]);

  return (
    <section
      className="section-surface border-t border-[rgba(0,0,0,0.06)] py-16 sm:py-20"
      aria-labelledby="career-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="career-heading" className="heading-section-title font-extrabold">
            Career Opportunities After Completion
          </h2>
          <p className="mt-3 text-lg font-medium text-[#4b5563]">
            {props.summary ??
              "Explore potential roles you can pursue after completing the Clinical Data Management program."}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item, i) => {
              const mobileActive = isMobileView && activeIndex === i;

              return (
                <Reveal key={item.role} delay={i * 0.05}>
                  <div
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    data-index={i}
                    className={`career-card relative h-full overflow-hidden rounded-[18px] border px-5 py-5 transition-all duration-300 ${mobileActive ? "career-card-active" : ""}`}
                  >
                    <div className="career-card-overlay pointer-events-none absolute inset-0 z-0" aria-hidden />
                    <div className="relative z-10">
                      <h3 className="career-card-title text-[1.02rem] font-bold leading-6">{item.role}</h3>
                      <p className="career-card-salary mt-2 text-[1.12rem] font-extrabold leading-none">{item.salary}</p>
                      {item.level ? (
                        <p className="career-card-level mt-2 text-xs font-semibold uppercase tracking-[0.08em]">{item.level}</p>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-6 text-sm font-medium leading-6 text-[#5b6472]">
            *Indicative salary ranges in India. Actual compensation depends on education, experience, location,
            company, and interview performance.
          </p>
        </div>
      </div>
    </section>
  );
}
