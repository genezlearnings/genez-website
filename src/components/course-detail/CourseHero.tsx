import Link from "next/link";
import type { ReactNode } from "react";

type CourseHeroProps = {
  title: string;
  subtitle: string;
  bullets: readonly string[];
  duration: string;
  level: string;
  discountText?: string;
  price: number;
  originalPrice: number;
  courseName: string;
  categoryLabel?: string;
  formSlot: ReactNode;
};

export function CourseHero({
  title,
  subtitle,
  bullets,
  duration,
  level,
  discountText,
  price,
  originalPrice,
  courseName,
  categoryLabel = "Career",
  formSlot,
}: CourseHeroProps) {
  void price;
  void originalPrice;

  const showPricingDetails =
    courseName === "Clinical Data Management" ||
    courseName === "Clinical Research & Clinical Data Management";
  const trustIndicators = ["Beginner Friendly", "Live Training"];
  const postEnrollmentItems = [
    "Instant confirmation",
    "Batch details shared on WhatsApp",
    "Training access within 24 hours",
  ];

  return (
    <section
      id="course-hero"
      className="hero-page-shell relative overflow-hidden border-b border-white/10"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#e6c77a]/20 blur-[90px]" aria-hidden />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[var(--primary)]/40 blur-[80px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2.5">
            <li>
              <Link
                href="/programs"
                className="text-white transition-opacity duration-200 hover:opacity-80 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
              >
                Programs
              </Link>
            </li>
            <li className="text-white/35" aria-hidden>
              /
            </li>
            <li className="line-clamp-2 font-medium text-white" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          <div className="lg:pt-4">
            <span className="inline-block rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {categoryLabel}
            </span>
            <h1 className="mt-4 text-balance text-[2.25rem] font-semibold leading-[1.2] tracking-[-0.5px] text-white sm:text-[2.35rem] md:text-[2.5rem] lg:leading-[1.2]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">{subtitle}</p>

            {bullets.length > 0 ? (
              <ul className="mt-6 space-y-3 text-sm text-white/88 sm:text-[15px]">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#f3ead1]"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {showPricingDetails ? (
              <>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {trustIndicators.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/16 bg-white/8 px-3 py-1.5 text-xs font-medium text-white/84"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 max-w-xl rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-sm">
                  <p className="text-sm font-semibold text-white">After enrollment:</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/78">
                    {postEnrollmentItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6c77a]" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}

            <ul className="mt-6 flex flex-wrap gap-3 text-sm text-white/90">
              <li className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-sm">
                {duration}
              </li>
              <li className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-sm">
                {level}
              </li>
              {discountText ? (
                <li className="rounded-full border border-[#e6c77a]/35 bg-[#e6c77a]/15 px-3 py-1 font-semibold text-[#f3ead1]">
                  {discountText}
                </li>
              ) : null}
            </ul>
          </div>

          {formSlot}
        </div>

        <div id="course-hero-sentinel" className="pointer-events-none h-px w-full shrink-0" aria-hidden tabIndex={-1} />
      </div>
    </section>
  );
}

