import { Reveal } from "@/components/ui";

type WhatYouLearnProps = {
  items: string[];
};

export function WhatYouLearn({ items }: WhatYouLearnProps) {
  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="learn-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="learn-heading" className="heading-section-title">
            What you&apos;ll learn
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">
            Outcomes you can speak to in interviews — not a generic topic list.
          </p>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:gap-5">
          {items.map((item, i) => (
            <Reveal key={item} delay={i * 0.04}>
              <li className="card-premium flex gap-4 p-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(74, 15, 94, 0.08)] text-sm font-semibold text-[var(--primary)]">
                  ✓
                </span>
                <span className="pt-0.5 text-base leading-relaxed text-[#374151]">{item}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

