"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type InternshipCardProps = {
  href: string;
};

export function InternshipCard({ href }: InternshipCardProps) {
  const reduce = useReducedMotion();

  const cardMotion = reduce
    ? {}
    : {
        y: -2,
        scale: 1.008,
        transition: { type: "spring" as const, stiffness: 420, damping: 28 },
      };

  return (
    <motion.article
      className="group/card relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:border-[rgba(0,0,0,0.08)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
      whileHover={cardMotion}
      initial={false}
    >
      <div className="relative h-44 w-full overflow-hidden rounded-t-2xl">
        <Image
          src="/hero-image.jpg"
          alt="Clinical Data Management Internship"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
          className={`object-cover object-center transition-transform duration-500 ease-out ${
            reduce ? "" : "group-hover/card:scale-[1.02]"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/20" aria-hidden />
        <span className="absolute left-3 top-3 rounded-full border border-white/35 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-md">
          Internship
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-5 pt-5 sm:px-7 sm:pt-6">
        <h3 className="text-lg font-semibold leading-[1.3] tracking-tight text-[#0F172A] sm:text-xl">
          Clinical Data Management Internship
        </h3>
        <p className="mt-3 text-sm font-medium text-[#6b7280]">15-day / 30-day tracks</p>
        <p className="mt-4 text-sm leading-normal text-[#0F172A]/70">
          Guided practical internship with mentor support, sample project work, and certificate on completion.
        </p>
      </div>

      <div className="shrink-0 border-t border-[rgba(0,0,0,0.06)] bg-white px-6 pb-4 pt-4 sm:px-7">
        <Link
          href={href}
          className="mx-auto flex w-[85%] items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-[18px] py-[10px] text-center text-base font-semibold text-white shadow-[0_4px_10px_rgba(74, 15, 94, 0.18)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-[2px] hover:brightness-105 hover:shadow-[0_10px_22px_rgba(74, 15, 94, 0.26)]"
        >
          <span>View Internship</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
        </Link>
      </div>
    </motion.article>
  );
}

