"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Brain, GraduationCap, Puzzle, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

import { Reveal, SectionHeading } from "@/components/ui";

const stepIcons = [GraduationCap, Puzzle, Brain, Rocket] as const;

type Step = {
  title: string;
  description: string;
};

const steps: Step[] = [
  { title: "Learn", description: "Live training with mentors" },
  { title: "Practice", description: "Assignments & real workflow drills" },
  { title: "Prepare", description: "Resume + mock interviews" },
  { title: "Get Placed", description: "Job support & guidance" },
];

export function HowItWorks() {
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (reduce) return;

    let mounted = true;
    const start = window.setTimeout(() => {
      if (!mounted) return;
      setActiveIndex(0);
    }, 500);

    const tick = window.setInterval(() => {
      if (!mounted) return;
      setActiveIndex((i) => (i + 1) % steps.length);
    }, 700);

    return () => {
      mounted = false;
      window.clearTimeout(start);
      window.clearInterval(tick);
    };
  }, [reduce]);

  return (
    <section
      className="flex min-h-[100svh] min-h-[100dvh] flex-col justify-center py-16 sm:py-20 lg:py-24"
      style={{ background: "#f3f4f6" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionHeading
            eyebrow="How it works"
            title="Your Path to a Clinical Career"
            description="A simple, structured journey — designed to take you from beginner to interview-ready."
          />
        </Reveal>

        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          <div className="timeline-wrapper steps-wrapper">
            <motion.div
              className="timeline-line pointer-events-none hidden lg:block"
              aria-hidden
              style={{ transformOrigin: "left center" }}
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={reduce ? undefined : { scaleX: 1 }}
              viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="cards-row flex flex-col gap-5 sm:gap-6 lg:flex-row lg:flex-nowrap lg:items-stretch lg:justify-center lg:gap-8">
              {steps.map((s, i) => {
                const Icon = stepIcons[i];
                return (
                  <Reveal key={s.title} delay={i * 0.2} className="h-full lg:w-[270px]">
                    <div
                      className={[
                        "step-card group relative z-[2] h-full rounded-2xl p-6",
                        !reduce && activeIndex === i ? "active" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="icon-container flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(74,15,94,0.08)] text-[var(--primary)]">
                          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                        </div>
                        <span className="step-number rounded-full border border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] px-2.5 py-1 text-[11px] font-semibold tabular-nums tracking-[0.14em] text-[#6b7280]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="step-title mt-5 text-lg font-semibold text-[#1a1a1a]">{s.title}</h3>
                      <p className="step-desc mt-2 text-sm leading-relaxed text-[#6b7280]">{s.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

