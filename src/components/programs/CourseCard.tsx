"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { getPrimaryCardBadge, type Program, type ProgramCardBadge } from "@/data/programs";
import { formatInr } from "@/lib/format";

import { CardIconDuration, CardIconTrack, CardIconWhatsApp, CardLiveDot } from "./card-icons";

const CARD_IMAGE_HEIGHT_PX = 208;

type CourseCardProps = {
  program: Program;
  whatsappHref: string;
};

function CornerBadgePill({
  badge,
  onHero,
  primary,
}: {
  badge: ProgramCardBadge;
  onHero?: boolean;
  primary?: boolean;
}) {
  const subtle = badge.variant === "subtle";
  if (onHero && subtle) {
    return (
      <span className="rounded-full border border-white/35 bg-black/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white shadow-md backdrop-blur-md">
        {badge.label}
      </span>
    );
  }
  if (onHero && !subtle) {
    return (
      <span
        className={
          primary
            ? "rounded-full bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-lg shadow-[var(--primary)]/40 ring-1 ring-white/30"
            : "rounded-full bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white shadow-lg shadow-black/25 ring-1 ring-white/25"
        }
      >
        {badge.label}
      </span>
    );
  }
  return (
    <span
      className={
        subtle
          ? "rounded-full border border-[var(--primary)]/20 bg-white/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-[var(--primary-hover)] shadow-sm backdrop-blur-sm"
          : "rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--primary-hover)] to-[var(--primary-hover)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white shadow-md shadow-[var(--primary)]/20"
      }
    >
      {badge.label}
    </span>
  );
}

export function CourseCard({ program, whatsappHref }: CourseCardProps) {
  const reduce = useReducedMotion();
  const discount =
    program.listPrice > program.salePrice
      ? Math.round((1 - program.salePrice / program.listPrice) * 100)
      : 0;

  const detailHref = `/programs/${program.id}`;
  const primaryBadge = getPrimaryCardBadge(program.cardBadges);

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
  const livePart = livePartRaw ?? "Live Mentorship";

  return (
    <motion.article
      className="group/card relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white shadow-[0_10px_28px_rgba(123,41,121,0.08)] transition-all duration-300 ease-out hover:border-[rgba(123,41,121,0.16)] hover:shadow-[0_16px_44px_rgba(123,41,121,0.14)]"
      whileHover={cardMotion}
      initial={false}
    >
      <Link
        href={detailHref}
        tabIndex={-1}
        className="absolute inset-0 z-[1] rounded-2xl"
        aria-label={`${program.title} - view program page`}
      />

      <div className="pointer-events-none relative z-[2] flex h-full w-full flex-1 flex-col">
        <div
          className="relative w-full shrink-0 overflow-hidden rounded-t-2xl"
          style={{ height: CARD_IMAGE_HEIGHT_PX }}
        >
          <Image
            src={program.cardImageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
            className={`object-cover object-center transition-transform duration-300 ease-out ${
              reduce ? "" : "group-hover/card:scale-105"
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
            aria-hidden
          />

          <div className="pointer-events-none absolute left-3 right-3 top-3 z-10 flex min-h-[1.75rem] items-start justify-between gap-4">
            <div className="flex min-w-0 max-w-[58%] flex-col items-start">
              {primaryBadge ? (
                <CornerBadgePill badge={primaryBadge} onHero primary />
              ) : null}
              {program.cardChips?.length ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {program.cardChips.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/25 bg-black/35 px-2 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
            {discount > 0 ? (
              <span className="shrink-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-md shadow-black/25 ring-1 ring-white/25">
                {discount}% off
              </span>
            ) : null}
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col px-6 pb-5 pt-5 sm:px-7 sm:pt-6">
          <h2
            className="card-title min-w-0 text-lg font-semibold leading-[1.3] tracking-tight text-[#0F172A] transition-colors duration-200 group-hover/card:text-[var(--primary)] sm:text-xl sm:leading-[1.3]"
            title={program.title}
          >
            {program.title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#6b7280]">
            <span className="inline-flex items-center gap-1.5">
              <CardIconTrack />
              {program.tag}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CardIconDuration />
              {durationPart}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CardLiveDot />
              {livePart}
            </span>
          </div>

          <div className="mt-5 border-t border-[rgba(0,0,0,0.06)] pt-4">
            <p className="text-[11px] font-medium text-[#9ca3af]">Launch Cohort Pricing</p>
            <div className="mt-2 flex flex-wrap items-baseline">
              <span className="text-[22px] font-semibold tabular-nums tracking-tight text-[#111827]">
                {formatInr(program.salePrice)}
              </span>
              {program.listPrice > program.salePrice && (
                <span className="ml-2 text-sm font-normal tabular-nums text-[#9ca3af] line-through">
                  {formatInr(program.listPrice)}
                </span>
              )}
            </div>
          </div>

          <p
            className="mt-4 line-clamp-2 min-w-0 text-sm font-normal leading-normal text-[#0F172A]/70"
            title={program.cardSummary}
          >
            {program.cardSummary}
          </p>

          {(program.nextBatch || program.seatsLeft) && (
            <div className="mt-4 space-y-1 text-xs font-medium text-[#0F172A]/65">
              {program.nextBatch ? <p>{program.nextBatch}</p> : null}
              {program.seatsLeft ? <p className="text-[var(--primary)]">{program.seatsLeft}</p> : null}
            </div>
          )}
        </div>

        <div className="relative z-[3] shrink-0 border-t border-[rgba(0,0,0,0.06)] bg-white px-6 pb-4 pt-4 sm:px-7">
          <Link
            href={detailHref}
            className="group/cta pointer-events-auto mx-auto flex w-[85%] items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-[18px] py-[10px] text-center text-base font-semibold text-white shadow-[0_4px_10px_rgba(74, 15, 94, 0.18)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-[2px] hover:brightness-105 hover:shadow-[0_10px_22px_rgba(74, 15, 94, 0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]/40"
          >
            <span>Enroll Now</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto mt-4 inline-flex w-full items-center justify-center gap-2 text-[13px] font-medium text-[#374151] transition-colors hover:text-[#1a1a1a]"
          >
            <CardIconWhatsApp className="h-4 w-4 shrink-0 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
          <p className="mt-1.5 text-center text-xs font-medium text-[#6b7280]">Get instant guidance before enrolling</p>
        </div>
      </div>
    </motion.article>
  );
}

