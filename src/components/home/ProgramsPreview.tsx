import { CourseCard } from "@/components/programs";
import { getFeaturedProgramsForHome, programInquiryMessage } from "@/data/programs";
import { whatsappInquiry } from "@/lib/site";
import { PremiumLink, Reveal, SectionHeading } from "@/components/ui";

export function ProgramsPreview() {
  const preview = getFeaturedProgramsForHome();

  return (
    <section
      id="programs"
      className="section-surface-warm scroll-mt-[calc(var(--navbar-offset)+0.75rem)] pt-16 pb-8 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionHeading
            eyebrow="Top Career Tracks"
            title="Launch Your Career in Clinical Research"
          />
        </Reveal>

        <ul className="mt-10 grid list-none grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3 xl:gap-6">
          {preview.map((p, i) => (
            <li key={p.id} className="flex h-full min-h-0">
              <Reveal delay={i * 0.06} className="flex h-full w-full min-h-0 flex-col">
                <CourseCard
                  program={p}
                  whatsappHref={whatsappInquiry(programInquiryMessage(p))}
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-8 flex justify-center lg:mt-10" delay={0.15}>
          <PremiumLink href="/programs" variant="outline-dark">
            View All Programs
          </PremiumLink>
        </Reveal>
      </div>
    </section>
  );
}
