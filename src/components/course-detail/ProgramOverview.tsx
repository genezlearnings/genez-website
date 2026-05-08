import { Reveal } from "@/components/ui";

const features = [
  {
    icon: "*",
    title: "Beginner Friendly",
    description: "Designed for students and freshers",
  },
  {
    icon: "*",
    title: "Live Interactive Training",
    description: "Guided sessions with mentor support",
  },
  {
    icon: "*",
    title: "Industry-Oriented Learning",
    description: "Focused on practical CDM workflows",
  },
  {
    icon: "*",
    title: "Career Guidance",
    description: "Support for interview preparation and growth",
  },
];

const stats = ["25+ Students Trained", "30 Days Program", "Live Online Sessions", "Certificate Included"];

export function ProgramOverview() {
  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="program-overview-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="program-overview-heading" className="heading-section-title">
            Program Overview
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">
            Industry-oriented learning designed for life science students and freshers.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="card-premium mt-12 overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
              <div>
                <p className="text-sm leading-relaxed text-[#4b5563] sm:text-base">
                  This Clinical Data Management Career Development Program helps learners build practical understanding
                  of clinical trial workflows, CRFs, query management, data review processes, and industry documentation
                  practices used in healthcare and research environments.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#6b7280] sm:text-base">
                  The program focuses on practical exposure, guided learning, and career-oriented skill development to
                  help students gain confidence in industry workflows and interviews.
                </p>
              </div>

              <div className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[rgba(74,15,94,0.08)] text-2xl text-[var(--primary)]">
                  *
                </div>
                <p className="mt-4 text-center text-sm leading-relaxed text-[#6b7280] sm:text-base">
                  Structured, student-focused healthcare training built for real-world readiness.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.04}>
                  <article className="group rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(74,15,94,0.09)] text-[var(--primary)]">
                      {feature.icon}
                    </span>
                    <h3 className="mt-3 text-sm font-semibold text-[#1a1a1a] sm:text-base">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6b7280]">{feature.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {stats.map((stat) => (
                <span
                  key={stat}
                  className="glass-card-light rounded-full border-[rgba(0,0,0,0.06)] px-4 py-2 text-xs font-semibold tracking-[0.02em] text-[var(--primary)] shadow-[0_4px_14px_rgba(0,0,0,0.05)] sm:text-sm"
                >
                  {stat}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
