import type { ReactNode } from "react";

type CourseHeroProps = {
  title: string;
  data: {
    description: string;
    cta: string;
  };
};

export function CourseHero({ title, data }: CourseHeroProps) {
  return (
    <section
      className="hero-page-shell relative overflow-hidden border-b border-white/10"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#e6c77a]/20 blur-[90px]" aria-hidden />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[var(--primary)]/40 blur-[80px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-white/75" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href="/courses" className="transition-colors hover:text-[#f3ead1]">
                Courses
              </a>
            </li>
            <li className="text-white/40" aria-hidden>
              /
            </li>
            <li className="line-clamp-2 font-medium text-white/95">{title}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          <div className="lg:pt-4">
            <span className="inline-block rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              Course
            </span>
            <h1 className="mt-4 text-balance text-[2.25rem] font-semibold leading-[1.2] tracking-[-0.5px] text-white sm:text-[2.35rem] md:text-[2.5rem] lg:leading-[1.2]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">{data.description}</p>

            <div className="mt-6">
              <button className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(74, 15, 94, 0.25)] transition-transform duration-200 hover:-translate-y-px">
                {data.cta}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5-5m5 5H6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="lg:pt-4">
            <div className="mt-6 max-w-xl rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-sm">
              <p className="text-sm font-semibold text-white">After enrollment:</p>
              <ul className="mt-3 space-y-2 text-sm text-white/78">
                <li className="flex items-start gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6c77a]" aria-hidden />
                  <span>Instant confirmation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6c77a]" aria-hidden />
                  <span>Batch details shared on WhatsApp</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6c77a]" aria-hidden />
                  <span>Training access within 24 hours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div id="course-hero-sentinel" className="pointer-events-none h-px w-full shrink-0" aria-hidden tabIndex={-1} />
      </div>
    </section>
  );
}

