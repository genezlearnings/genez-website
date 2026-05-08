"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

import { programs, selfPacedCourses, type SelfPacedCourse } from "@/data/programs";
import { whatsappInquiry } from "@/lib/site";

import { CourseCard } from "./CourseCard";
import { InternshipCard } from "./InternshipCard";
import { SelfPacedCourseCard } from "./SelfPacedCourseCard";

type CatalogKind = "live" | "self-paced" | "internship";

function matchesSearch(program: (typeof programs)[0], q: string) {
  if (!q.trim()) return true;
  const s = q.trim().toLowerCase();
  return (
    program.title.toLowerCase().includes(s) ||
    program.description.toLowerCase().includes(s) ||
    program.cardSummary.toLowerCase().includes(s) ||
    program.level.toLowerCase().includes(s) ||
    program.tag.toLowerCase().includes(s) ||
    program.duration.toLowerCase().includes(s) ||
    (program.cardBadges?.some((b) => b.label.toLowerCase().includes(s)) ?? false)
  );
}

function matchesSelfPacedSearch(course: SelfPacedCourse, q: string) {
  if (!q.trim()) return true;
  const s = q.trim().toLowerCase();
  return (
    course.title.toLowerCase().includes(s) ||
    course.cardSummary.toLowerCase().includes(s) ||
    course.tag.toLowerCase().includes(s) ||
    course.duration.toLowerCase().includes(s) ||
    course.access.toLowerCase().includes(s) ||
    course.type.toLowerCase().includes(s)
  );
}

export function ProgramsExplorer() {
  const [catalogKind, setCatalogKind] = useState<CatalogKind>("live");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const filteredLive = useMemo(() => {
    return programs.filter((p) => matchesSearch(p, query));
  }, [query]);

  const filteredSelfPaced = useMemo(() => {
    return selfPacedCourses.filter((c) => matchesSelfPacedSearch(c, query));
  }, [query]);

  const internshipMatchesSearch =
    !query.trim() ||
    "clinical data management internship 15-day 30-day mentor support certificate".includes(
      query.trim().toLowerCase(),
    );

  return (
    <div>
      <div className="container-controls mb-5 w-full items-end justify-between">
        <div className="tabs min-w-0 shrink-0" role="tablist" aria-label="Course format">
          <motion.button
            type="button"
            role="tab"
            aria-selected={catalogKind === "live"}
            onClick={() => setCatalogKind("live")}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={`tab ${catalogKind === "live" ? "active" : ""}`}
          >
            Live Programs
          </motion.button>
          <motion.button
            type="button"
            role="tab"
            aria-selected={catalogKind === "self-paced"}
            onClick={() => setCatalogKind("self-paced")}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={`tab ${catalogKind === "self-paced" ? "active" : ""}`}
          >
            Self-Paced Courses
          </motion.button>
          <motion.button
            type="button"
            role="tab"
            aria-selected={catalogKind === "internship"}
            onClick={() => setCatalogKind("internship")}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={`tab ${catalogKind === "internship" ? "active" : ""}`}
          >
            Internship
          </motion.button>
        </div>

        <div className="relative w-full min-w-0 sm:ml-auto sm:w-auto sm:max-w-[min(100%,20rem)] sm:shrink-0">
          <label htmlFor="program-search" className="sr-only">
            Search programs
          </label>
          <span
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            aria-hidden
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            id="program-search"
            type="search"
            placeholder={
              catalogKind === "live"
                ? "Search programs..."
                : catalogKind === "self-paced"
                  ? "Search self-paced courses..."
                  : "Search internship..."
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-full border border-zinc-200/90 bg-white py-2 pl-10 pr-4 text-sm text-[#0F172A] shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-zinc-300 focus:ring-2 focus:ring-black/[0.06]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={catalogKind}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          className={`mt-1.5 text-sm ${
            catalogKind === "live"
              ? "font-medium text-[#0F172A]/75"
              : catalogKind === "self-paced"
                ? "font-normal text-[#0F172A]/58"
                : "font-medium text-[#0F172A]/70"
          }`}
        >
          {catalogKind === "live"
            ? "Guided, job-ready training with mentorship & placement support"
            : catalogKind === "self-paced"
              ? "Learn at your own pace with lifetime access"
              : "Hands-on mentor-led internship with practical trial-style tasks"}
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
          {catalogKind === "live" && filteredLive.length === 0 ? (
            <div className="card-premium mt-5 border-dashed border-[rgba(0,0,0,0.12)] px-6 py-16 text-center">
              <p className="text-lg font-semibold tracking-[-0.5px] text-[#0F172A]">No programs match your search</p>
              <p className="mt-2 text-sm text-[#0F172A]/55">Try different keywords or clear your search.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="btn-premium-outline-dark mt-6 !px-6 !py-2.5 !text-sm"
              >
                Clear search
              </button>
            </div>
          ) : null}

          {catalogKind === "self-paced" && filteredSelfPaced.length === 0 ? (
            <div className="card-premium mt-5 border-dashed border-[rgba(0,0,0,0.12)] px-6 py-16 text-center">
              <p className="text-lg font-semibold tracking-[-0.5px] text-[#0F172A]">No courses match your search</p>
              <p className="mt-2 text-sm text-[#0F172A]/55">Try different keywords or clear your search.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="btn-premium-outline-dark mt-6 !px-6 !py-2.5 !text-sm"
              >
                Clear search
              </button>
            </div>
          ) : null}

          {catalogKind === "internship" && !internshipMatchesSearch ? (
            <div className="card-premium mt-5 border-dashed border-[rgba(0,0,0,0.12)] px-6 py-16 text-center">
              <p className="text-lg font-semibold tracking-[-0.5px] text-[#0F172A]">No internship match found</p>
              <p className="mt-2 text-sm text-[#0F172A]/55">Try different keywords or clear your search.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="btn-premium-outline-dark mt-6 !px-6 !py-2.5 !text-sm"
              >
                Clear search
              </button>
            </div>
          ) : null}

          {catalogKind === "live" && filteredLive.length > 0 ? (
            <ul className="mt-5 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredLive.map((program) => (
                <li key={program.id} className="flex h-full min-h-0 w-full">
                  <CourseCard
                    program={program}
                    whatsappHref={whatsappInquiry(`Hi, I'd like to enroll in: ${program.title}`)}
                  />
                </li>
              ))}
            </ul>
          ) : null}

          {catalogKind === "self-paced" && filteredSelfPaced.length > 0 ? (
            <ul className="mt-5 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSelfPaced.map((course) => (
                <li key={course.id} className="flex h-full min-h-0 w-full">
                  <SelfPacedCourseCard
                    course={course}
                    contactHref={`/contact?course=${encodeURIComponent(course.id)}`}
                    whatsappHref={whatsappInquiry(`Hi, I'm interested in the self-paced course: ${course.title}`)}
                  />
                </li>
              ))}
            </ul>
          ) : null}

          {catalogKind === "internship" && internshipMatchesSearch ? (
            <ul className="mt-5 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              <li className="flex h-full min-h-0 w-full">
                <InternshipCard href="/internships" />
              </li>
            </ul>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
