"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/ui";

type EligibilityItem = {
  icon: "pharmacy" | "life" | "bioinfo" | "healthcare" | "data";
  title: string;
  items: string[];
};

const eligibilityItems: EligibilityItem[] = [
  { icon: "pharmacy", title: "Pharmacy", items: ["B.Pharm", "M.Pharm", "Pharm.D"] },
  {
    icon: "life",
    title: "Life Sciences",
    items: ["Biotechnology", "Microbiology", "Biochemistry", "Genetics", "Zoology", "Botany"],
  },
  {
    icon: "bioinfo",
    title: "Biotechnology & Bioinformatics",
    items: ["Bioinformatics", "Genomics", "Biotechnology Engineering"],
  },
  {
    icon: "healthcare",
    title: "Healthcare & Allied Sciences",
    items: ["Nursing", "Physiotherapy", "Medical Laboratory Technology", "Allied Health Sciences"],
  },
  {
    icon: "data",
    title: "Computer Science & Data Enthusiasts",
    items: ["Computer Science", "Information Technology", "Biomedical Engineering", "Career Transition Learners"],
  },
];

function EligibilityIcon({ icon }: { icon: EligibilityItem["icon"] }) {
  const cls = "h-5 w-5 text-[#7b2979]";
  switch (icon) {
    case "pharmacy":
      return <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden><path d="M8 4h8v4H8V4Zm-3 6h14v10H5V10Zm3 3h8v2H8v-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
    case "life":
      return <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden><path d="M12 20c5-2 8-6.2 8-12-5.8 0-8 2.9-8 6.6C12 10.9 9.8 8 4 8c0 5.8 3 10 8 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
    case "bioinfo":
      return <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden><path d="M7 5v14m10-14v14M7 9h10M7 15h10M10 5v14m4-14v14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
    case "healthcare":
      return <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden><path d="M12 21s-7-3.8-7-9.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7 3.5C19 17.2 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" /><path d="M12 10v4m-2-2h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
    default:
      return <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden><path d="M7 8h10M7 12h6m-6 4h10M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
  }
}

export function WhoCanJoin({ intro, note }: { intro?: string; note?: string }) {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="who-can-join-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="who-can-join-heading" className="heading-section-title font-extrabold">
            Eligibility &amp; Ideal Candidates
          </h2>
          <p className="mt-3 text-lg text-[#374151]">
            {intro ??
              "Designed for students, freshers, graduates, and professionals from life science, healthcare, and data-driven backgrounds."}
          </p>
          {note ? <p className="mt-3 text-sm leading-6 text-[#6b7280]">{note}</p> : null}
        </Reveal>

        <div className="mx-auto mt-12 max-w-5xl space-y-4">
          {eligibilityItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <article
                  className={`overflow-hidden rounded-[18px] border bg-white shadow-[0_14px_34px_rgba(20,16,28,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(20,16,28,0.12)] ${
                    isOpen ? "border-[rgba(123,41,121,0.42)]" : "border-[rgba(17,24,39,0.14)] hover:border-[rgba(123,41,121,0.28)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`eligibility-panel-${index}`}
                    id={`eligibility-trigger-${index}`}
                    className={`group relative flex w-full items-center gap-4 px-5 py-5 text-left transition-all duration-300 hover:bg-[rgba(123,41,121,0.05)] sm:px-6 ${
                      isOpen ? "bg-[linear-gradient(180deg,#ffffff_0%,#fcf8fd_100%)]" : ""
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-0 h-full w-[5px] rounded-r ${
                        isOpen ? "bg-[#7b2979]" : "bg-transparent"
                      }`}
                      aria-hidden
                    />
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(123,41,121,0.28)] bg-[rgba(123,41,121,0.12)]">
                      <EligibilityIcon icon={item.icon} />
                    </span>
                    <span className="min-w-0 flex-1 pr-2 text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#140f1d] sm:text-[1.4rem]">
                      {item.title}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#7b2979] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`eligibility-panel-${index}`}
                        role="region"
                        aria-labelledby={`eligibility-trigger-${index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[rgba(123,41,121,0.2)] px-6 py-5 sm:px-7 sm:py-6">
                          <ul className="grid gap-x-8 gap-y-2.5 text-sm text-[#1f2937] sm:grid-cols-2 sm:text-[15px]">
                            {item.items.map((entry) => (
                              <li key={entry} className="flex items-start gap-2.5 leading-6">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7b2979]" aria-hidden />
                                <span>{entry}</span>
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
