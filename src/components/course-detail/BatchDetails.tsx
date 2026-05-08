import { Reveal } from "@/components/ui";

const batchItems = [
  { label: "Batch Start Date", value: "Starts Soon" },
  { label: "Duration", value: "30 Days" },
  { label: "Learning Mode", value: "Live Online" },
  { label: "Session Language", value: "English + Tamil Support" },
  { label: "Seat Availability", value: "Limited Seats" },
];

export function BatchDetails() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="batch-details-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-[var(--primary)]/15 bg-[rgba(74,15,94,0.08)] px-3.5 py-1 text-xs font-semibold tracking-[0.08em] text-[var(--primary)]">
            Next Cohort Open
          </span>
          <h2 id="batch-details-heading" className="mt-4 heading-section-title">
            Upcoming Batch Details
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {batchItems.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.04}>
              <article className="card-premium h-full p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(0,0,0,0.09)]">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7280]">{item.label}</p>
                <p className="mt-3 text-base font-semibold text-[#1a1a1a]">{item.value}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
