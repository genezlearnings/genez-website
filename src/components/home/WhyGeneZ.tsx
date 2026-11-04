"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FlaskConical, MessageSquare, Presentation, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal, SectionHeading } from "@/components/ui";

const reasons: {
  title: string;
  description: string;
  backTitle: string;
  backDescription: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Live, Instructor-Led Learning",
    description: "Learn with guidance",
    backTitle: "Learn with guidance",
    backDescription:
      "Structured live sessions that explain concepts, answer questions, and build understanding.",
    icon: Presentation,
  },
  {
    title: "Practical Learning",
    description: "Apply what you learn",
    backTitle: "Apply what you learn",
    backDescription: "Guided exercises that connect concepts to relevant workflows and realistic scenarios.",
    icon: FlaskConical,
  },
  {
    title: "Relevant Tools & Workflows",
    description: "Explore industry workflows",
    backTitle: "Explore industry workflows",
    backDescription:
      "Get exposure to course-relevant tools, simulated EDC exercises, and practical workflows where included.",
    icon: Workflow,
  },
  {
    title: "Feedback & Progress",
    description: "Keep improving",
    backTitle: "Keep improving",
    backDescription: "Review your work, clarify doubts, and identify areas that need more practice.",
    icon: MessageSquare,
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
  icon: LucideIcon;
  backTitle: string;
  backDescription: string;
  reduce: boolean | null;
  flipped: boolean;
  onToggle: () => void;
}) {
  const Icon = icon;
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
      className={`flip-card-sm h-full min-h-[10.25rem] md:min-h-[12.875rem] lg:min-h-[10.25rem] ${flipped ? "is-flipped" : ""} hover-enabled`}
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
          <div className="group relative flex h-full items-center rounded-[16px] border border-[#f1f5f9] bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
            <span className="pointer-events-none absolute right-3 top-3 text-[11px] font-semibold text-[var(--primary)]/50" aria-hidden>
              ↻
            </span>
            <div className="relative flex w-full items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3e8ff] text-[var(--primary)]">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-balance text-[1.0625rem] font-semibold leading-snug tracking-tight text-[#111827]">{title}</h3>
                <p className="mt-1.5 text-sm leading-snug text-[#6b7280]">{description}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flip-card-sm-face flip-card-sm-back">
          <div className="relative flex h-full flex-col justify-center rounded-[16px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-5 text-center text-white shadow-[0_20px_50px_rgba(74,15,94,0.30)]">
            <h4 className="text-balance text-base font-semibold leading-snug tracking-tight text-white">{backTitle}</h4>
            <p className="mt-1.5 text-sm leading-snug text-white/80">{backDescription}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function WhyGeneZ() {
  const reduce = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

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

        <div className="mt-10 grid items-center gap-8 md:mt-12 md:grid-cols-[minmax(220px,300px)_minmax(0,1fr)] md:gap-6 lg:grid-cols-[minmax(360px,440px)_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(420px,480px)_minmax(0,1fr)] xl:gap-10">
          <div className="mx-auto w-full max-w-[300px] md:mx-0 md:max-w-none">
            <Image
              src="/genez_sticker.png"
              alt=""
              width={1385}
              height={1136}
              sizes="(max-width: 767px) 300px, (max-width: 1023px) 300px, (max-width: 1279px) 440px, 480px"
              className="mx-auto h-auto w-full object-contain"
            />
          </div>

          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} className="h-full" delay={0.05 + i * 0.05}>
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

