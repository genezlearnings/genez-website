import { Reveal } from "@/components/ui";

type ToolsCoveredProps = {
  tools: string[];
};

export function ToolsCovered({ tools }: ToolsCoveredProps) {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="tools-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="tools-heading" className="heading-section-title">
            Tools &amp; templates covered
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">
            Practical artifacts you can reuse on the job — not a logo wall of software licenses.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <li
                key={tool}
                className="glass-card-light rounded-full border-[rgba(0,0,0,0.06)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.08)]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

