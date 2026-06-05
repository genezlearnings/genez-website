 "use client";

import Image from "next/image";
import { useState } from "react";

import { Reveal } from "@/components/ui";

const certificateBenefits = [
  "Issued by GeneZ Learnings LLP",
  "Shareable on LinkedIn",
  "Useful for resumes and portfolios",
  "Demonstrates practical learning",
  "Downloadable digital certificate",
  "Verifiable achievement",
];

const trustBadges = ["Digital Certificate", "LinkedIn Ready", "Resume Friendly", "Verifiable Achievement"];

export function CertificateSection() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      className="section-surface border-t border-[rgba(0,0,0,0.06)] py-14 sm:py-18"
      aria-labelledby="certificate-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <div className="group relative mx-auto w-full max-w-2xl">
              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                aria-label={flipped ? "Click to view certificate front" : "Click to flip certificate"}
                className="relative block w-full cursor-pointer rounded-[24px] bg-transparent p-0 text-left transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_26px_58px_rgba(123,41,121,0.28)]"
                style={{ perspective: "1500px" }}
              >
                <div
                  className={`relative aspect-[1.42/1] w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                    flipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                  style={{ willChange: "transform" }}
                >
                  <div
                    className="absolute inset-0 overflow-hidden rounded-[24px] border border-[rgba(123,41,121,0.2)] bg-transparent shadow-[0_20px_52px_rgba(55,26,67,0.16)]"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  >
                    <Image
                      src="/certificate_front.png"
                      alt="GeneZ certificate front"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      priority
                    />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-[24px] border border-[rgba(123,41,121,0.2)] bg-transparent shadow-[0_20px_52px_rgba(55,26,67,0.16)] [transform:rotateY(180deg)]"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  >
                    <Image
                      src="/certificate_back.png"
                      alt="GeneZ certificate back"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[rgba(34,0,51,0.62)] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(34,0,51,0.3)] backdrop-blur-sm">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden>
                      <path d="M4.5 10a5.5 5.5 0 1 0 1.6-3.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      <path d="M2.8 3.9h3.8v3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {flipped ? "Click to View Front" : "Click to Flip"}
                  </span>
                </div>
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div>
              <h2 id="certificate-heading" className="heading-section-title text-left font-extrabold">
                Earn Your GeneZ Certificate
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {trustBadges.map((badge) => (
                  <span key={badge} className="rounded-full border border-[rgba(123,41,121,0.18)] bg-[rgba(123,41,121,0.08)] px-3 py-1 text-xs font-semibold text-[#7b2979]">
                    {badge}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-3">
                {certificateBenefits.map((point) => (
                  <li key={point} className="flex gap-3 text-sm font-medium leading-relaxed text-[#374151] sm:text-base">
                    <span className="mt-[3px] inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgba(123,41,121,0.1)] text-[#7b2979]">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
