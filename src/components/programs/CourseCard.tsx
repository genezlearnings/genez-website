"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { type Program } from "@/data/programs";
import { formatInr } from "@/lib/format";

import { CardIconDuration, CardIconTrack, CardIconWhatsApp, CardLiveDot } from "./card-icons";

type CourseCardProps = {
  program: Program;
  whatsappHref: string;
};

export function CourseCard({ program, whatsappHref }: CourseCardProps) {
  const reduce = useReducedMotion();

  const detailHref = `/programs/${program.id}`;

  const cardMotion = reduce
    ? {}
    : {
        y: -5,
        scale: 1.02,
        transition: { type: "spring" as const, stiffness: 380, damping: 26 },
      };

  const imageAlt = program.cardImageAlt ?? `${program.title} - preview`;
  const [durationPartRaw, livePartRaw] = program.duration.split("·").map((s) => s.trim());
  const durationPart = durationPartRaw
    ? durationPartRaw.replace(/\b(days|day|weeks|week)\b/i, (m) => m[0].toUpperCase() + m.slice(1).toLowerCase())
    : program.duration;
  const livePart = livePartRaw ?? (program.comingSoon ? "" : "Live Mentorship");
  const showPrice = program.salePrice > 0;

  return (
    <motion.article
      className={`group/card relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white shadow-[0_10px_28px_rgba(123,41,121,0.08)] transition-all duration-300 ease-out hover:border-[rgba(123,41,121,0.16)] hover:shadow-[0_16px_44px_rgba(123,41,121,0.14)] ${
        program.comingSoon ? "" : "cursor-pointer"
      }`}
      whileHover={cardMotion}
      initial={false}
    >
      {program.comingSoon ? null : (
        <Link
          href={detailHref}
          tabIndex={-1}
          className="absolute inset-0 z-[1] rounded-2xl"
          aria-label={`${program.title} - view program page`}
        />
      )}

      <div className="pointer-events-none relative z-[2] flex h-full w-full min-h-0 flex-1 flex-col">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-2xl">
          <Image
            src={program.cardImageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover object-center transition-transform duration-300 ease-out ${
              reduce ? "" : "group-hover/card:scale-105"
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
            aria-hidden
          />
        </div>

        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col px-5 pb-4 pt-5 sm:px-6 sm:pt-5">
          <h2 className="min-w-0 text-[17px] font-semibold leading-[1.45] tracking-tight text-[#0F172A] transition-colors duration-200 group-hover/card:text-[var(--primary)]">
            {program.title}
          </h2>

          {program.comingSoon ? (
            <p className="mt-3 text-xs font-medium leading-snug text-[#6b7280]">Coming Soon</p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium leading-snug text-[#6b7280]">
            <span className="inline-flex items-center gap-1.5">
              <CardIconTrack />
              {program.tag}
            </span>
            {durationPart ? (
              <span className="inline-flex items-center gap-1.5">
                <CardIconDuration />
                {durationPart}
              </span>
            ) : null}
            {livePart ? (
              <span className="inline-flex items-center gap-1.5">
                <CardLiveDot />
                {livePart}
              </span>
            ) : null}
          </div>

          {showPrice ? (
            <div className="mt-4 border-t border-[rgba(0,0,0,0.06)] pt-3">
              <p className="text-[11px] font-medium leading-snug text-[#9ca3af]">Course fee</p>
              <div className="mt-1.5 flex flex-wrap items-baseline">
                <span className="text-[22px] font-semibold tabular-nums tracking-tight text-[#111827]">
                  {formatInr(program.salePrice)}
                </span>
              </div>
            </div>
          ) : null}

          <p
            className="mt-3 line-clamp-3 min-w-0 text-sm font-normal leading-relaxed text-[#0F172A]/70"
            title={program.cardSummary}
          >
            {program.cardSummary}
          </p>

          {(program.nextBatch || program.seatsLeft) && !program.comingSoon && (
            <div className="mt-3 space-y-1 text-xs font-medium leading-snug text-[#0F172A]/65">
              {program.nextBatch ? <p>{program.nextBatch}</p> : null}
              {program.seatsLeft ? <p className="text-[var(--primary)]">{program.seatsLeft}</p> : null}
            </div>
          )}
        </div>

        <div className="relative z-[3] mt-auto shrink-0 border-t border-[rgba(0,0,0,0.06)] bg-white px-5 pb-4 pt-4 sm:px-6">
          {program.comingSoon ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto mx-auto flex w-full max-w-[14.5rem] items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-[18px] py-[10px] text-center text-base font-semibold text-white shadow-[0_4px_10px_rgba(74,15,94,0.18)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-[2px] hover:brightness-105 hover:shadow-[0_10px_22px_rgba(74,15,94,0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]/40"
            >
              <span>Pre-Book Now</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
            </a>
          ) : (
            <Link
              href={detailHref}
              className="group/cta pointer-events-auto mx-auto flex w-full max-w-[14.5rem] items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-[18px] py-[10px] text-center text-base font-semibold text-white shadow-[0_4px_10px_rgba(74,15,94,0.18)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-[2px] hover:brightness-105 hover:shadow-[0_10px_22px_rgba(74,15,94,0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]/40"
            >
              <span>Enroll Now</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          )}
          {program.comingSoon ? (
            program.interestNote ? (
              <p className="mt-3 pb-8 text-center text-xs font-medium leading-snug text-[#6b7280]">
                {program.interestNote}
              </p>
            ) : null
          ) : (
            <>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto mt-3 inline-flex w-full items-center justify-center gap-2 text-[13px] font-medium text-[#374151] transition-colors hover:text-[#1a1a1a]"
              >
                <CardIconWhatsApp className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="mt-1.5 text-center text-xs font-medium leading-snug text-[#6b7280]">
                Get instant guidance before enrolling
              </p>
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}
