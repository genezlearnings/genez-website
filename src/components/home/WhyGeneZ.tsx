"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal, SectionHeading } from "@/components/ui";

const reasons = [
  {
    title: "Live training",
    description: "Live mentors. Faster learning.",
    backTitle: "Learn faster",
    backDescription: "Ask doubts and get instant feedback.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Real projects",
    description: "Projects that prove your skills.",
    backTitle: "Build proof",
    backDescription: "Add real work to your portfolio.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Career support",
    description: "Resume + mock interviews.",
    backTitle: "Get hired",
    backDescription: "Clear stories for every interview.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Industry tools",
    description: "Tools and workflows you’ll use.",
    backTitle: "Use the tools",
    backDescription: "Confidence with real processes.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function SmallFlipCard({
  title,
  description,
  icon,
  backTitle,
  backDescription,
  reduce,
  flipped,
  onToggle,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  backTitle: string;
  backDescription: string;
  reduce: boolean | null;
  flipped: boolean;
  onToggle: () => void;
}) {
  const lockRef = useRef<number | null>(null);

  const toggle = useCallback(() => {
    if (lockRef.current) return;
    onToggle();
    lockRef.current = window.setTimeout(() => {
      lockRef.current = null;
    }, 620);
  }, [onToggle]);

  return (
    <motion.div
      className={`flip-card-sm ${flipped ? "is-flipped" : ""} hover-enabled`}
      whileHover={reduce ? undefined : { y: -6 }}
      whileTap={reduce ? undefined : { scale: 0.99 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onClick={() => toggle()}
      style={{ touchAction: "manipulation" }}
      role="button"
      tabIndex={0}
      aria-label={`Flip card: ${title}`}
      aria-pressed={flipped}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="flip-card-sm-inner">
        <div className="flip-card-sm-face">
          <div className="group relative h-full rounded-[16px] border border-[#f1f5f9] bg-white p-6 shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
            <span className="pointer-events-none absolute right-3 top-3 text-[11px] font-semibold text-[var(--primary)]/50" aria-hidden>
              ↻
            </span>
            <div className="relative flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3e8ff] text-[var(--primary)]">
                <span className="[&_svg]:h-7 [&_svg]:w-7">{icon}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-[#111827]">{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#6b7280] sm:text-[15px]">{description}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flip-card-sm-face flip-card-sm-back">
          <div className="relative flex h-full flex-col justify-center rounded-[16px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-6 text-center text-white shadow-[0_20px_50px_rgba(74, 15, 94, 0.30)]">
            <h4 className="text-xl font-semibold tracking-tight text-white">{backTitle}</h4>
            <p className="mt-2 text-sm leading-[1.5] text-white/80">{backDescription}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function WhyGeneZ() {
  const reduce = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const flipLockRef = useRef<number | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(hover: hover)");
    const apply = () => setCanHover(Boolean(mql.matches));
    apply();

    // Safari <= 13 uses addListener/removeListener.
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", apply);
      return () => mql.removeEventListener("change", apply);
    }
    mql.addListener(apply);
    return () => mql.removeListener(apply);
  }, []);

  const toggleFlip = useCallback(() => {
    if (flipLockRef.current) return;
    setFlipped((v) => !v);
    // Prevent double-tap during the 3D rotation (matches CSS 0.6s).
    flipLockRef.current = window.setTimeout(() => {
      flipLockRef.current = null;
    }, 620);
  }, []);

  const handleSmallFlip = useCallback(
    (index: number) => {
      if (canHover) return;
      setActiveCard((prev) => (prev === index ? null : index));
    },
    [canHover],
  );

  return (
    <section id="why-gene-z" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionHeading
            eyebrow="Our approach"
            title="Why GeneZ"
            description="Premium, outcome-first training designed to get you hired — with clarity, confidence, and proof of work."
          />
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-5">
            <motion.div
              className={`flip-card h-full ${canHover ? "hover-enabled" : ""} ${flipped ? "is-flipped" : ""}`}
              whileHover={reduce ? undefined : { y: -6 }}
              whileTap={reduce ? undefined : { scale: 0.99 }}
              animate={reduce ? undefined : { y: flipped ? -6 : 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={() => {
                if (canHover) return;
                toggleFlip();
              }}
              style={{ touchAction: "manipulation" }}
              role="button"
              tabIndex={0}
              aria-label="Flip card to see more"
              aria-pressed={flipped}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip();
                }
              }}
            >
              <div className="flip-card-inner">
                <div className="flip-card-face">
                  <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-9 shadow-[0_20px_60px_rgba(74, 15, 94, 0.25)] sm:p-10">
                    <span className="pointer-events-none absolute right-4 top-4 text-[11px] font-semibold text-white/50" aria-hidden>
                      ↻
                    </span>
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">Featured</p>
                      <h3 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.15rem]">
                        Built for Real Career Outcomes
                      </h3>
                      <ul className="mt-5 space-y-2 text-sm text-white/75 sm:text-[15px]">
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Live mentor-led training</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Real project experience</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Interview readiness</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flip-card-face flip-card-back">
                  <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-9 shadow-[0_20px_60px_rgba(74, 15, 94, 0.28)] sm:p-10">
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                        WHAT YOU WALK AWAY WITH
                      </p>
                      <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                        Experience you can prove — not just learn
                      </h3>
                      <ul className="mt-6 space-y-3 text-sm text-white/75 sm:text-[15px]">
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Portfolio projects for real interviews</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Mentor feedback that improves execution</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9D5FF]">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                              <path
                                fillRule="evenodd"
                                d="M16.704 5.29a1 1 0 01.006 1.414l-7.11 7.18a1 1 0 01-1.42.004L3.296 8.99a1 1 0 011.408-1.42l3.17 3.144 6.404-6.467a1 1 0 011.426.044z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>Clear interview answers — not memorized scripts</span>
                        </li>
                      </ul>
                      <p className="mt-6 text-sm leading-relaxed text-white/70">Speak like you’ve worked in it.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-7">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={0.05 + i * 0.05}>
                <SmallFlipCard
                  title={r.title}
                  description={r.description}
                  icon={r.icon}
                  backTitle={r.backTitle}
                  backDescription={r.backDescription}
                  reduce={reduce}
                  flipped={activeCard === i}
                  onToggle={() => handleSmallFlip(i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

