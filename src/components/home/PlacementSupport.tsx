import { PremiumLink, Reveal, SectionHeading } from "@/components/ui";

type SupportItem = {
  title: string;
};

const items: SupportItem[] = [
  { title: "Resume Building" },
  { title: "Mock Interviews" },
  { title: "1:1 Career Guidance" },
  { title: "Job Referrals" },
];

export function PlacementSupport() {
  return (
    <section className="section-surface-warm py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Placement support"
              title="We Don’t Just Teach. We Get You Placed."
              description="From learning to interviews — we guide you with structured mentorship, real projects, and placement-focused support."
            />

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "100+ Students Trained",
                "Placed in CROs & Pharma",
                "Interview-ready support",
              ].map((stat) => (
                <div
                  key={stat}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#111111] shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                    <span aria-hidden>✓</span>
                  </span>
                  <span className="whitespace-nowrap">{stat}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="w-full lg:w-1/2">
            <div className="rounded-[20px] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-6 text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
              <ul className="flex flex-col gap-3">
              {items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06}>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                      <span aria-hidden>✓</span>
                    </span>
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-white">{it.title}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
              </ul>

              <div className="mt-6">
                <PremiumLink
                  href="#join"
                  variant="ghost"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-px hover:border-white/30 hover:bg-white/15 hover:shadow-[0_16px_44px_rgba(0,0,0,0.22)] sm:w-auto"
                >
                  Talk to Advisor
                </PremiumLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


