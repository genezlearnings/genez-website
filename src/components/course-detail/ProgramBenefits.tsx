"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpenCheck, BriefcaseBusiness, ChevronDown, FlaskConical, Users } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/ui";

type ValueItem = {
  title: string;
  description: string;
  points: string[];
  icon: "career" | "learning" | "mentor" | "curriculum";
};

function getItems(combinedCourse: boolean): ValueItem[] {
  return [
    {
      title: "Career Readiness",
      description: "Build confidence for hiring rounds with proof, positioning, and support.",
      points: ["Resume Guidance", "Interview Preparation", "Career Support", "Certificate"],
      icon: "career",
    },
    {
      title: "Hands-On Learning",
      description: combinedCourse
        ? "Practice EDC exercises, query work, and a capstone that follows a clinical study workflow."
        : "Practice with real-world style tasks that mirror CDM team workflows.",
      points: ["Practical Assignments", "Case Studies", "Exercises", "Industry Scenarios"],
      icon: "learning",
    },
    {
      title: "Expert Mentorship",
      description: "Get guided learning support that keeps momentum high throughout the program.",
      points: ["Live Sessions", "Mentor Guidance", "WhatsApp Support", "Doubt Clarification"],
      icon: "mentor",
    },
    {
      title: "Industry-Focused Curriculum",
      description: combinedCourse
        ? "Cover clinical research and clinical data management, from trial fundamentals and GCP through EDC and query work."
        : "Learn what matters most in Clinical Data Management with a structured path.",
      points: combinedCourse
        ? ["Clinical Research", "Clinical Data Management", "Structured 12-Week Path"]
        : ["CDM Workflow", "Industry-Relevant Concepts", "Structured Learning Path"],
      icon: "curriculum",
    },
  ];
}

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  const cls = "h-7 w-7 text-[#f3e8ff]";
  if (icon === "career") return <BriefcaseBusiness className={cls} />;
  if (icon === "learning") return <FlaskConical className={cls} />;
  if (icon === "mentor") return <Users className={cls} />;
  return <BookOpenCheck className={cls} />;
}

export function ProgramBenefits({ combinedCourse = false }: { combinedCourse?: boolean }) {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);
  const items = getItems(combinedCourse);

  return (
    <section className="bg-[#FAFAFC] py-16 sm:py-20" aria-labelledby="program-benefits-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="program-benefits-heading" className="heading-section-title font-extrabold">
            Why Students Choose GeneZ
          </h2>
          <p className="mt-3 text-lg font-medium text-[#374151]">
            {combinedCourse
              ? "Built for learners from pharmacy, life sciences, healthcare, and related backgrounds who want practical clinical research and clinical data management skills."
              : "Built to help life science graduates gain practical Clinical Data Management skills and become industry-ready."}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-5xl space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="overflow-hidden rounded-[20px] border border-white/12 bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] shadow-[0_16px_38px_rgba(74,15,94,0.26)] transition-all duration-300 hover:border-[#b96ab7] hover:shadow-[0_22px_48px_rgba(123,41,121,0.38)]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-expanded={isOpen}
                    aria-controls={`benefits-panel-${index}`}
                    id={`benefits-trigger-${index}`}
                    className="group relative flex w-full items-center gap-4 px-5 py-5 text-left transition-all duration-300 hover:bg-white/[0.04] sm:px-6"
                  >
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/18 bg-white/[0.1] backdrop-blur-md transition-all duration-300 group-hover:bg-white/[0.14]">
                      <ValueIcon icon={item.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[1.16rem] font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-[1.24rem]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[0.95rem] font-medium leading-6 text-white/78">
                        {item.description}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#e9d5ff] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`benefits-panel-${index}`}
                        role="region"
                        aria-labelledby={`benefits-trigger-${index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/14 px-6 py-5 sm:px-7 sm:py-6">
                          <ul className="grid gap-x-8 gap-y-2.5 text-sm font-medium text-white/84 sm:grid-cols-2 sm:text-[15px]">
                            {item.points.map((point) => (
                              <li key={point} className="flex items-start gap-2.5 leading-6">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8b4fe]" aria-hidden />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
