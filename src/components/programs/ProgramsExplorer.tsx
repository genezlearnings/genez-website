"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { getPublishedPrograms, programInquiryMessage } from "@/data/programs";
import { whatsappInquiry } from "@/lib/site";

import { CourseCard } from "./CourseCard";
import { SelfPacedComingSoon } from "./SelfPacedComingSoon";

type CatalogKind = "live" | "self-paced";

export function ProgramsExplorer() {
  const [catalogKind, setCatalogKind] = useState<CatalogKind>("live");
  const reduce = useReducedMotion();
  const livePrograms = getPublishedPrograms();

  return (
    <div>
      <div className="container-controls container-controls--tabs-only w-full">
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
        <motion.div
          key={catalogKind}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="mt-7 sm:mt-8"
        >
          {catalogKind === "live" ? (
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {livePrograms.map((program) => (
                <li key={program.id} className="flex h-full min-h-0 w-full">
                  <CourseCard
                    program={program}
                    whatsappHref={whatsappInquiry(programInquiryMessage(program))}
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
