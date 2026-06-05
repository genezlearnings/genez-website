"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { programs } from "@/data/programs";
import { whatsappInquiry } from "@/lib/site";

import { CourseCard } from "./CourseCard";
import { SelfPacedComingSoon } from "./SelfPacedComingSoon";

type CatalogKind = "live" | "self-paced";

export function ProgramsExplorer() {
  const [catalogKind, setCatalogKind] = useState<CatalogKind>("live");
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="container-controls container-controls--tabs-only mb-5 w-full">
        <div className="tabs tabs--dual" role="tablist" aria-label="Course format">
          <motion.button
            type="button"
            role="tab"
            aria-selected={catalogKind === "live"}
            onClick={() => setCatalogKind("live")}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={`tab tab--dual ${catalogKind === "live" ? "active" : ""}`}
          >
            Live Programs
          </motion.button>
          <motion.button
            type="button"
            role="tab"
            aria-selected={catalogKind === "self-paced"}
            onClick={() => setCatalogKind("self-paced")}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={`tab tab--dual ${catalogKind === "self-paced" ? "active" : ""}`}
          >
            Self-Paced Learning
          </motion.button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={catalogKind}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          className={`mx-auto mt-1.5 max-w-2xl text-center text-sm ${
            catalogKind === "live"
              ? "font-medium text-[#0F172A]/75"
              : "font-normal text-[#0F172A]/58"
          }`}
        >
          {catalogKind === "live"
            ? "Guided, job-ready training with mentorship & placement support"
            : "A premium recorded library for flexible, self-directed career learning"}
        </motion.p>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={catalogKind}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          {catalogKind === "live" ? (
            <ul className="mt-5 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {programs.map((program) => (
                <li key={program.id} className="flex h-full min-h-0 w-full">
                  <CourseCard
                    program={program}
                    whatsappHref={whatsappInquiry(`Hi, I'd like to enroll in: ${program.title}`)}
                  />
                </li>
              ))}
            </ul>
          ) : null}

          {catalogKind === "self-paced" ? <SelfPacedComingSoon /> : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
