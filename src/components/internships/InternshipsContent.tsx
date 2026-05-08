import Link from "next/link";

import { SectionHeading } from "@/components/ui";
import { whatsappInquiry } from "@/lib/site";

const applyHref = whatsappInquiry(
  "Hi, I'd like to apply for the Clinical Data Management internship program.",
);

const durationOptions = [
  {
    days: 15,
    title: "15-day sprint",
    blurb: "Perfect if you want a fast, structured taste of real CDM work alongside college or a job.",
    highlights: ["Daily micro-goals & check-ins", "One guided mini deliverable", "Certificate of completion"],
    bestFor: "Students & busy beginners",
    featured: false,
  },
  {
    days: 30,
    title: "30-day internship",
    blurb: "Our recommended track — deeper practice, stronger portfolio story, and more mentor feedback.",
    highlights: ["Full project lifecycle exposure", "Weekly review calls", "Certificate + LOR eligibility*"],
    bestFor: "Career starters & switchers",
    featured: true,
  },
];

const activities = [
  {
    title: "Study setup & CRF thinking",
    text: "Understand protocols and case report forms the way DM teams actually use them.",
    icon: "📋",
  },
  {
    title: "EDC-style data cleaning",
    text: "Work through listings, discrepancies, and simple edit-check scenarios in guided exercises.",
    icon: "🧹",
  },
  {
    title: "Queries that close",
    text: "Draft, track, and resolve queries with clear, professional wording.",
    icon: "✉️",
  },
  {
    title: "Documentation habits",
    text: "Build audit-friendly notes and handoffs — small details recruiters notice.",
    icon: "📝",
  },
  {
    title: "Weekly read-outs",
    text: "Practice summarizing status, risks, and next steps like a short stand-up.",
    icon: "🎤",
  },
];

const testimonials = [
  {
    quote: "I had no idea what CDM meant on Day 1. By the end I could explain my tasks in an interview without freezing.",
    name: "Harini R.",
    meta: "B.Sc · 30-day track",
  },
  {
    quote: "The 15-day option fit my semester. Still felt like real work, not random assignments.",
    name: "Mohamed A.",
    meta: "Engineering student · 15-day",
  },
  {
    quote: "LOR was the push I needed for my first DM screening. Team was patient with my Tamil + English mix.",
    name: "Lakshmi T.",
    meta: "Career break return · 30-day",
  },
];

export function InternshipsContent() {
  return (
    <div className="section-surface">
      <section className="hero-page-shell hero-gradient-internships border-b border-white/10">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#e6c77a]/18 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-[var(--primary)]/35 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/75" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-white/40">/</span>
            <span className="text-white/90">Internships</span>
          </nav>
          <SectionHeading
            tone="inverse"
            align="left"
            className="mt-6 max-w-4xl"
            as="h1"
            eyebrow={
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[2px] text-[#e9d5ff] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Beginner-friendly · Live mentor support
              </span>
            }
            title="Clinical Data Management Internship Program"
            description="A guided, hands-on internship — not passive video watching. Build confidence, complete a sample project, and walk away with proof you can show employers."
          />
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={applyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-hover))] px-8 py-3.5 text-base font-semibold text-white shadow-[0_10px_36px_rgba(0,0,0,0.35),0_8px_28px_rgba(74, 15, 94, 0.5)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Apply Now
            </a>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.25)] bg-transparent px-8 py-3.5 text-base font-semibold text-[rgba(255,255,255,0.85)] transition-colors hover:border-white/40 hover:bg-white/[0.06]"
            >
              View full programs
            </Link>
          </div>
          <ul className="mt-12 flex flex-wrap gap-3 text-sm text-white/90">
            <li className="rounded-full border border-white/20 bg-white/10 px-4 py-2">No prior CDM experience needed</li>
            <li className="rounded-full border border-white/20 bg-white/10 px-4 py-2">Tamil + English support</li>
            <li className="rounded-full border border-white/20 bg-white/10 px-4 py-2">Realistic trial-style tasks</li>
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="what-internship">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 id="what-internship" className="text-3xl text-[#1a1a1a] sm:text-4xl">
                What is this internship?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#6b7280]">
                It&apos;s a <strong className="font-semibold text-[#1a1a1a]">mentor-led practice internship</strong>{" "}
                designed for people who are new to Clinical Data Management. You&apos;ll follow a clear schedule, complete
                small tasks that mirror real study work, and get feedback so you improve every week.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#6b7280]">
                We keep jargon low at the start and layer concepts as you go — so you&apos;re never lost on day one, and
                you still finish with vocabulary that matches job descriptions.
              </p>
            </div>
            <div className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">You&apos;ll leave with</h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Clarity on what CDM teams do day-to-day",
                  "A finished sample project you can discuss",
                  "Templates you can reuse while job searching",
                  "Certificate (and LOR on eligible 30-day completion*)",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[#6b7280]">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgba(74, 15, 94, 0.08)] text-xs font-semibold text-[var(--primary)]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] py-16 sm:py-20" aria-labelledby="duration-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="duration-heading" className="text-3xl text-[#1a1a1a] sm:text-4xl">
              Choose your duration
            </h2>
            <p className="mt-3 text-lg text-[#6b7280]">
              Same caring support — pick the depth that matches your schedule and goals.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {durationOptions.map((opt) => (
              <div
                key={opt.days}
                className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)] ${
                  opt.featured
                    ? "border-[rgba(74, 15, 94, 0.2)] shadow-[0_10px_30px_rgba(74, 15, 94, 0.15)]"
                    : "border-[rgba(0,0,0,0.06)]"
                }`}
              >
                {opt.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-white shadow-md">
                    Most popular
                  </span>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tabular-nums text-[var(--primary)]">{opt.days}</span>
                  <span className="text-lg font-semibold text-[#6b7280]">days</span>
                </div>
                <h3 className="mt-4 text-xl text-[#1a1a1a]">{opt.title}</h3>
                <p className="mt-3 flex-1 text-[#6b7280]">{opt.blurb}</p>
                <ul className="mt-6 space-y-3">
                  {opt.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-[#6b7280]">
                      <span className="text-[var(--primary)]" aria-hidden>
                        ●
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm font-medium text-[var(--primary)]">Best for: {opt.bestFor}</p>
                <a
                  href={applyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-hover))] py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(74, 15, 94, 0.5)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                >
                  Apply for {opt.days}-day track
                </a>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-[#6b7280]">
            *LOR subject to attendance, deliverable quality, and mentor approval. We&apos;ll explain criteria on WhatsApp
            before you pay.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="activities-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="activities-heading" className="text-3xl text-[#1a1a1a] sm:text-4xl">
              What students will do
            </h2>
            <p className="mt-3 text-lg text-[#6b7280]">
              Concrete tasks — each step builds on the last, like a real study timeline in miniature.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
              >
                <span className="text-3xl" aria-hidden>
                  {a.icon}
                </span>
                <h3 className="mt-4 text-lg text-[#1a1a1a]">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b7280]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(0,0,0,0.06)] bg-white py-16 sm:py-20" aria-labelledby="credential-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
            <div className="flex flex-col justify-center">
              <h2 id="credential-heading" className="text-3xl text-[#1a1a1a] sm:text-4xl">
                Certificate + Letter of Recommendation
              </h2>
              <p className="mt-4 text-lg text-[#6b7280]">
                When you complete your track and meet the submission bar, you receive a{" "}
                <strong className="font-semibold text-[#1a1a1a]">verifiable-style certificate</strong> that states your
                internship focus and duration.
              </p>
              <p className="mt-4 text-lg text-[#6b7280]">
                Strong performers on the <strong className="font-semibold text-[#1a1a1a]">30-day internship</strong>{" "}
                may request a <strong className="font-semibold text-[#1a1a1a]">LOR</strong> that highlights your
                reliability, communication, and deliverables — useful for fresher and switcher applications.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                <div className="text-2xl" aria-hidden>
                  🎓
                </div>
                <h3 className="mt-4 text-[#1a1a1a]">Certificate</h3>
                <p className="mt-2 text-sm text-[#6b7280]">Issued on successful completion of your enrolled track.</p>
              </div>
              <div className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                <div className="text-2xl" aria-hidden>
                  ✍️
                </div>
                <h3 className="mt-4 text-[#1a1a1a]">LOR (30-day)</h3>
                <p className="mt-2 text-sm text-[#6b7280]">Mentor-signed, merit-based. Criteria shared upfront.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="sample-project">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="sample-project" className="text-3xl text-[#1a1a1a] sm:text-4xl">
              Sample project (what it feels like)
            </h2>
            <p className="mt-3 text-lg text-[#6b7280]">
              A simplified study so you learn the rhythm — not confidential client data.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:p-10">
            <h3 className="text-xl text-[var(--primary)]">Project: “GLINT-101” phase II diabetes trial (demo)</h3>
            <p className="mt-3 text-[#6b7280]">
              You&apos;ll work with a practice protocol excerpt and dummy subject visits. Your job is to keep the data
              story clean: find issues, log queries, and document decisions like a junior CDM associate would.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                "Kickoff: understand endpoints, visits, and critical dates on the schedule.",
                "Data review: screen visit windows, duplicate vitals patterns, and missing pages.",
                "Query wave: write 8–12 queries with clear questions and due dates.",
                "Reconciliation note: summarize external lab vs local lab mismatches (guided).",
                "Close-out memo: 5-bullet status for mentor sign-off.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(74, 15, 94, 0.08)] text-sm font-semibold text-[var(--primary)]">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[#6b7280]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] py-16 sm:py-20" aria-labelledby="intern-testimonials">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="intern-testimonials" className="text-3xl text-[#1a1a1a] sm:text-4xl">
              Interns who started from zero
            </h2>
            <p className="mt-3 text-lg text-[#6b7280]">Real feedback from beginners who needed structure and patience.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
              >
                <p className="flex-1 text-[#1a1a1a]/88">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 border-t border-[rgba(0,0,0,0.06)] pt-6">
                  <cite className="not-italic">
                    <span className="font-semibold text-[#1a1a1a]">{t.name}</span>
                    <span className="mt-1 block text-sm text-[#6b7280]">{t.meta}</span>
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[rgba(0,0,0,0.06)] bg-white px-8 py-14 text-center shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:px-12 sm:py-16">
            <h2 className="relative text-2xl text-[#1a1a1a] sm:text-3xl">Ready to practice like a real CDM team?</h2>
            <p className="relative mx-auto mt-4 max-w-lg text-lg text-[#6b7280]">
              Tell us 15-day or 30-day, your background, and city — we&apos;ll share the next batch, fee, and syllabus on
              WhatsApp.
            </p>
            <a
              href={applyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-hover))] px-10 py-4 text-base font-semibold text-white shadow-[0_8px_24px_rgba(74, 15, 94, 0.25)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Apply Now
            </a>
            <p className="relative mt-4 text-sm text-[#6b7280]">Typical reply same day · No spam calls</p>
          </div>
        </div>
      </section>
    </div>
  );
}

