"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Key, Play } from "lucide-react";

import type { SelfPacedCourse } from "@/data/programs";
import { formatInr } from "@/lib/format";

import { CardIconDuration, CardIconTrack, CardIconWhatsApp } from "./card-icons";

const CARD_IMAGE_HEIGHT_PX = 176;

const metaIconClass = "h-3.5 w-3.5 shrink-0 text-[#6b7280]";

type SelfPacedCourseCardProps = {
  course: SelfPacedCourse;
  whatsappHref: string;
  contactHref: string;
};

export function SelfPacedCourseCard({ course, whatsappHref, contactHref }: SelfPacedCourseCardProps) {
  const reduce = useReducedMotion();
  const discount =
    course.listPrice > course.salePrice ? Math.round((1 - course.salePrice / course.listPrice) * 100) : 0;

  const cardMotion = reduce
    ? {}
    : {
        y: -2,
        scale: 1.008,
        transition: { type: "spring" as const, stiffness: 420, damping: 28 },
      };

  const imageAlt = course.cardImageAlt ?? `${course.title} — preview`;

  return (
    <motion.article
      className="group/card relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:border-[rgba(0,0,0,0.08)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
      whileHover={cardMotion}
      initial={false}
    >
      <Link
        href={contactHref}
        tabIndex={-1}
        className="absolute inset-0 z-[1] rounded-2xl"
        aria-label={`${course.title} — start learning (contact)`}
      />

      <div className="relative z-[2] flex h-full w-full flex-1 flex-col pointer-events-none">
        <div
          className="relative w-full shrink-0 overflow-hidden rounded-t-2xl"
          style={{ height: CARD_IMAGE_HEIGHT_PX }}
        >
          <Image
            src={course.cardImageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
            className={`object-cover object-center transition-transform duration-500 ease-out ${
              reduce ? "" : "group-hover/card:scale-[1.02]"
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
            aria-hidden
          />

          <div className="pointer-events-none absolute left-3 right-3 top-3 z-10 flex min-h-[1.75rem] items-start justify-between gap-4">
            <div className="flex min-w-0 max-w-[78%] flex-wrap items-start gap-1.5">
              <span className="rounded-full border border-white/35 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-md shadow-black/20 backdrop-blur-md ring-1 ring-white/12">
                SELF-PACED
              </span>
              <span className="rounded-full border border-white/28 bg-black/32 px-2 py-0.5 text-[10px] font-medium text-white/95 shadow-sm backdrop-blur-md">
                Beginner Friendly
              </span>
            </div>
            {discount > 0 ? (
              <span className="shrink-0 rounded-full border border-white/30 bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-md backdrop-blur-sm ring-1 ring-white/10">
                {discount}% off
              </span>
            ) : null}
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col px-6 pb-5 pt-5 sm:px-7 sm:pt-6">
          <h2
            className="card-title min-w-0 text-lg font-semibold leading-[1.3] tracking-[-0.2px] text-[#2a2a2a] transition-colors duration-200 ease-out group-hover/card:text-[var(--primary)] sm:text-xl"
            title={course.title}
          >
            {course.title}
          </h2>
          {course.titleTag ? (
            <p className="mt-2 text-xs font-semibold text-[#6b7280]">{course.titleTag}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#6b7280]">
            <span className="inline-flex items-center gap-1.5">
              <CardIconTrack className={metaIconClass} />
              {course.tag}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CardIconDuration className={metaIconClass} />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Play className={metaIconClass} strokeWidth={1.75} aria-hidden />
              {course.type}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Key className={metaIconClass} strokeWidth={1.75} aria-hidden />
              {course.access}
            </span>
          </div>

          <div className="mt-5 border-t border-[rgba(0,0,0,0.06)] pt-4">
            <p className="text-[11px] font-medium text-[#9ca3af]">Early access price</p>
            <div className="mt-2 flex flex-wrap items-baseline">
              <span className="text-[20px] font-semibold tabular-nums tracking-tight text-[#111827]">
                {formatInr(course.salePrice)}
              </span>
              {course.listPrice > course.salePrice && (
                <span className="ml-2 text-sm font-normal tabular-nums text-[#9ca3af] line-through">
                  {formatInr(course.listPrice)}
                </span>
              )}
            </div>
          </div>

          <p
            className="mt-4 line-clamp-2 min-w-0 text-sm font-normal leading-normal text-[#6b7280]"
            title={course.cardSummary}
          >
            {course.cardSummary}
          </p>
        </div>

        <div className="card-footer relative z-[3] flex shrink-0 flex-col border-t border-[rgba(0,0,0,0.06)] bg-white px-6 pb-5 pt-4 sm:px-7">
          <Link
            href={contactHref}
            className="group/cta pointer-events-auto mx-auto flex w-[85%] items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,var(--primary),var(--primary-hover))] px-[18px] py-[10px] text-center text-base font-semibold leading-[1.4] text-white shadow-[0_4px_10px_rgba(74, 15, 94, 0.18)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-[2px] hover:brightness-105 hover:shadow-[0_10px_22px_rgba(74, 15, 94, 0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]/40"
          >
            <span className="leading-[1.4]">Start Learning</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </Link>
          <div className="mt-4 flex min-w-0 flex-col gap-1.5 leading-[1.4] [&_p]:leading-[1.4] [&_span]:leading-[1.4]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex w-full min-w-0 items-center justify-center gap-2 text-center text-[13px] font-medium leading-[1.4] text-[#374151] transition-colors hover:text-[#1a1a1a]"
            >
              <CardIconWhatsApp className="h-4 w-4 shrink-0 text-[#25D366]" />
              <span className="whatsapp-text whitespace-nowrap leading-[1.4]">Chat on WhatsApp</span>
            </a>
            <p className="helper-text text-center text-[12px] font-normal leading-[1.4] text-[#9ca3af]">
              Get guidance before enrolling
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

