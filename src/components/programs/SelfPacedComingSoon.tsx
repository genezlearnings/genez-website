"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { PremiumLink } from "@/components/ui";
import { whatsappInquiry } from "@/lib/site";

const BRAND_GLOW = "#7b2979";

const ROADMAP = [
  "Clinical Data Management",
  "Medical Coding",
  "Applied Genomics & Bioinformatics",
  "Clinical Research",
] as const;

const FEATURES = [
  "Expert-Led Video Modules",
  "Industry Case Studies",
  "Practice Projects",
  "Lifetime Access",
] as const;

const EARLY_ACCESS_HREF = whatsappInquiry(
  "Hi, I'd like to get early access to GeneZ Learnings self-paced courses.",
);

const PARTICLES = [
  { x: "8%", y: "18%", size: 6, delay: 0 },
  { x: "88%", y: "22%", size: 4, delay: 0.4 },
  { x: "14%", y: "72%", size: 5, delay: 0.8 },
  { x: "78%", y: "68%", size: 7, delay: 1.2 },
  { x: "52%", y: "12%", size: 3, delay: 0.6 },
  { x: "92%", y: "48%", size: 4, delay: 1.6 },
  { x: "6%", y: "44%", size: 3, delay: 1.0 },
] as const;

function FloatingParticle({
  x,
  y,
  size,
  delay,
  reduce,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.span
      className="pointer-events-none absolute rounded-full bg-white/20"
      style={{ left: x, top: y, width: size, height: size }}
      aria-hidden
      initial={{ opacity: 0.25, y: 0 }}
      animate={
        reduce
          ? { opacity: 0.35 }
          : {
              opacity: [0.2, 0.55, 0.2],
              y: [0, -10, 0],
              scale: [1, 1.15, 1],
            }
      }
      transition={
        reduce
          ? undefined
          : {
              duration: 5 + delay,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }
      }
    />
  );
}

export function SelfPacedComingSoon() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative mx-auto mt-5 max-w-4xl px-1 sm:px-0"
      aria-labelledby="self-paced-launch-heading"
    >
      <div
        className="relative overflow-hidden rounded-[1.75rem] border border-[rgba(123,41,121,0.22)] px-6 py-12 shadow-[0_24px_64px_rgba(123,41,121,0.18)] backdrop-blur-xl sm:px-10 sm:py-16 lg:px-14 lg:py-[4.5rem]"
        style={{
          background:
            "linear-gradient(145deg, rgba(26,11,42,0.97) 0%, rgba(42,18,64,0.94) 48%, rgba(58,20,84,0.92) 100%)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full blur-[80px]"
          style={{ background: `radial-gradient(circle, ${BRAND_GLOW}55 0%, transparent 70%)` }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full blur-[90px]"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 68%)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden
        />

        {PARTICLES.map((particle, index) => (
          <FloatingParticle key={index} {...particle} reduce={reduce} />
        ))}

        {/* Under development indicator */}
        <div className="absolute right-5 top-5 sm:right-7 sm:top-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${reduce ? "" : "animate-ping"}`}
                style={{ backgroundColor: BRAND_GLOW }}
                aria-hidden
              />
              <span
                className="relative inline-flex h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: BRAND_GLOW }}
                aria-hidden
              />
            </span>
            Under Development
          </span>
        </div>

        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-[#c084fc]" strokeWidth={2} aria-hidden />
            Self-Paced Learning
          </span>

          <h2
            id="self-paced-launch-heading"
            className="mt-6 text-balance text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.035em] text-white sm:text-4xl lg:text-[2.65rem]"
          >
            Learn Anytime.
            <span className="mt-1 block bg-gradient-to-r from-white via-[#e9d5ff] to-[#c084fc] bg-clip-text text-transparent">
              Launching Soon.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-white/68 sm:text-base sm:leading-7">
            We&apos;re building a premium recorded learning library for Clinical Data Management,
            Medical Coding, Applied Genomics & Bioinformatics, and Clinical Research. Designed for flexible learning
            without fixed live schedules.
          </p>

          {/* Program roadmap */}
          <div className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Program Roadmap
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {ROADMAP.map((track, index) => (
                <li key={track}>
                  <motion.span
                    className="inline-flex cursor-default items-center rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-[border-color,background-color,box-shadow,transform] duration-300 hover:border-[rgba(123,41,121,0.55)] hover:bg-[rgba(123,41,121,0.18)] hover:shadow-[0_8px_24px_rgba(123,41,121,0.28)] sm:px-4 sm:text-[13px]"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * index, duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                    whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                  >
                    {track}
                  </motion.span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature grid */}
          <ul className="mx-auto mt-10 grid max-w-lg gap-3 text-left sm:grid-cols-2 sm:gap-x-5 sm:gap-y-3.5">
            {FEATURES.map((feature, index) => (
              <motion.li
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3.5 py-3 text-sm font-medium text-white/85 backdrop-blur-sm transition-colors duration-300 hover:border-white/14 hover:bg-white/[0.07]"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + index * 0.06, duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${BRAND_GLOW}33`, color: "#e9d5ff" }}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* Status pill */}
          <div className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-[rgba(123,41,121,0.45)] bg-[rgba(123,41,121,0.22)] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_32px_rgba(123,41,121,0.25)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full ring-2 ring-[rgba(123,41,121,0.45)]"
              style={{ backgroundColor: "#c084fc" }}
              aria-hidden
            />
            Self-Paced Library in Development
          </div>

          {/* CTA */}
          <div className="mt-10">
            <PremiumLink
              href={EARLY_ACCESS_HREF}
              variant="primary"
              external
              className="group min-h-12 gap-2 px-10 shadow-[0_12px_36px_rgba(123,41,121,0.38)] transition-[transform,box-shadow] duration-300 hover:shadow-[0_16px_44px_rgba(123,41,121,0.48)]"
            >
              Get Early Access
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </PremiumLink>
          </div>
        </div>
      </div>
    </section>
  );
}
