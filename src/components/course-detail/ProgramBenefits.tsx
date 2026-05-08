import { Reveal } from "@/components/ui";

const benefits = [
  { icon: "•", title: "Live Interactive Sessions" },
  { icon: "•", title: "Industry-Oriented Training" },
  { icon: "•", title: "Practical Assignments" },
  { icon: "•", title: "Mentor Support" },
  { icon: "•", title: "Career Guidance" },
  { icon: "•", title: "Flexible Learning" },
  { icon: "•", title: "WhatsApp Support" },
  { icon: "•", title: "Program Completion Certificate" },
];

export function ProgramBenefits() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="program-benefits-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="program-benefits-heading" className="heading-section-title">
            Why Choose This Program
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.04}>
              <article className="card-premium group flex h-full items-start gap-3 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(0,0,0,0.09)]">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[rgba(74,15,94,0.09)] text-[var(--primary)]">
                  {benefit.icon}
                </span>
                <h3 className="text-sm font-semibold leading-relaxed text-[#1a1a1a] sm:text-base">{benefit.title}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
