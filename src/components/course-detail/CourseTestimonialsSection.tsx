import type { ProgramTestimonial } from "@/data/programs";
import { Reveal } from "@/components/ui";

type CourseTestimonialsSectionProps = {
  testimonials: ProgramTestimonial[];
};

export function CourseTestimonialsSection({ testimonials }: CourseTestimonialsSectionProps) {
  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="course-reviews-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="course-reviews-heading" className="heading-section-title">
            Student wins
          </h2>
          <p className="mt-3 text-lg text-[#6b7280]">Recent feedback from learners in this track.</p>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + t.quote.slice(0, 24)} delay={i * 0.05}>
              <blockquote className="card-premium flex flex-col p-8">
                <p className="flex-1 text-lg leading-relaxed text-[#1a1a1a]/88">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 border-t border-[var(--primary)]/10 pt-6">
                  <cite className="not-italic">
                    <span className="font-semibold text-[#1a1a1a]">{t.name}</span>
                    <span className="mt-1 block text-sm text-[#6b7280]">{t.credential}</span>
                  </cite>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

