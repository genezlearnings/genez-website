"use client";

import { useState } from "react";

import { Reveal } from "@/components/ui";

type EligibilityCard = {
  icon: string;
  title: string;
  gradient: string;
  degrees: string[];
  specializations: string[];
  domains: string[];
  audience: string[];
};

const eligibilityCards: EligibilityCard[] = [
  {
    icon: "PH",
    title: "Pharmacy",
    gradient: "from-[#6a2169] to-[#7b2979]",
    degrees: ["B.Pharm", "M.Pharm", "Pharm D", "D.Pharm"],
    specializations: ["Pharmacy", "Clinical Pharmacy", "Hospital Pharmacy", "Pharmaceutical Sciences"],
    domains: ["Clinical Data Management", "Clinical Research", "Pharmacovigilance", "Medical Coding"],
    audience: ["Freshers", "Final Year Students", "Career Switchers"],
  },
  {
    icon: "LS",
    title: "Life Sciences",
    gradient: "from-[#4f2570] to-[#6d2a87]",
    degrees: ["B.Sc", "M.Sc"],
    specializations: ["Microbiology", "Biochemistry", "Zoology", "Life Sciences"],
    domains: ["Clinical Research", "Healthcare Operations", "Medical Documentation"],
    audience: ["Freshers", "Healthcare Learners"],
  },
  {
    icon: "BB",
    title: "Biotechnology & Bioinformatics",
    gradient: "from-[#58245f] to-[#7b2979]",
    degrees: ["B.Sc", "M.Sc", "B.Tech"],
    specializations: ["Biotechnology", "Bioinformatics", "Genetic Engineering"],
    domains: ["Clinical Research", "Data Management", "Healthcare Analytics"],
    audience: ["Final Year Students", "Career Switchers"],
  },
  {
    icon: "HA",
    title: "Healthcare & Allied Sciences",
    gradient: "from-[#462766] to-[#6a2d83]",
    degrees: ["MBBS", "BDS", "BPT", "Allied Health Sciences"],
    specializations: ["Nursing", "Physiotherapy", "Medical Lab Technology"],
    domains: ["Clinical Operations", "Medical Coding", "Healthcare Documentation"],
    audience: ["Freshers", "Healthcare Professionals"],
  },
  {
    icon: "ET",
    title: "Engineering & Technology",
    gradient: "from-[#52256f] to-[#7b2979]",
    degrees: ["B.Tech", "B.E"],
    specializations: ["Biomedical Engineering", "Biotechnology", "Bioinformatics", "Computer Science", "Information Technology"],
    domains: ["Healthcare Technology", "Clinical SaaS", "Healthcare Analytics"],
    audience: ["Tech Learners", "Career Switchers"],
  },
];

function Label({ text }: { text: string }) {
  return <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">{text}</p>;
}

function Chip({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-purple-100 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700">
      {text}
    </span>
  );
}

export function WhoCanJoin() {
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  const toggleCard = (title: string) => {
    setOpenCards((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="who-can-join-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="who-can-join-heading" className="heading-section-title">
            Who Is This Program For?
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">
            Designed for students, freshers, and healthcare learners from life science and healthcare backgrounds.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eligibilityCards.map((card, i) => {
            const isOpen = !!openCards[card.title];
            return (
              <Reveal key={card.title} delay={i * 0.04}>
                <article
                  className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-b from-purple-50/60 to-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-purple-100/70 ring-inset" />
                  <div className="pointer-events-none absolute -right-8 -top-8 h-16 w-16 rounded-full bg-purple-100/45 blur-2xl transition-all duration-300 group-hover:scale-105" />

                  <div className="relative p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-100 bg-purple-50 text-[10px] font-semibold tracking-[0.08em] text-purple-700">
                          {card.icon}
                        </span>
                        <h3 className="text-[15px] font-semibold tracking-[-0.15px] text-zinc-900">{card.title}</h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCard(card.title)}
                        aria-expanded={isOpen}
                        aria-label={`Toggle eligibility details for ${card.title}`}
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-purple-50 text-base text-purple-700 transition-all duration-200 hover:scale-[1.03] hover:bg-purple-100 ${isOpen ? "bg-purple-100" : "bg-purple-50"}`}
                      >
                        <span className={`leading-none transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>⌄</span>
                      </button>
                    </div>

                    <div className={`grid transition-all duration-300 ease-out ${isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-90"}`}>
                      <div className="overflow-hidden">
                        <div className="space-y-4 border-t border-purple-100 pt-4">
                          <div>
                            <Label text="Eligible Degrees" />
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {card.degrees.map((item) => (
                                <Chip key={item} text={item} />
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-purple-100 pt-4">
                            <Label text="Specializations" />
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {card.specializations.map((item) => (
                                <Chip key={item} text={item} />
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-purple-100 pt-4">
                            <Label text="Eligible Domains" />
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {card.domains.map((item) => (
                                <Chip key={item} text={item} />
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-purple-100 pt-4">
                            <Label text="Suitable For" />
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {card.audience.map((item) => (
                                <Chip key={item} text={item} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
