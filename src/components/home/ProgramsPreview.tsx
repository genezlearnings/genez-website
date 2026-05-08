import { CourseCard } from "@/components/programs";
import { getFeaturedProgramsForHome } from "@/data/programs";
import { whatsappInquiry } from "@/lib/site";
import { PremiumLink, Reveal, SectionHeading } from "@/components/ui";

export function ProgramsPreview() {
  const preview = getFeaturedProgramsForHome();

  return (
    <section id="programs" className="section-surface-warm scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionHeading
            eyebrow="Top Career Tracks"
            title="Launch Your Career in Clinical Research"
          />
          <p className="mt-3 text-sm text-[#6b7280]">Trusted by 100+ students • Placed in CROs &amp; Pharma</p>
        </Reveal>
        <ul className="mt-16 flex list-none gap-6 overflow-x-auto pb-2 pr-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:gap-8 sm:overflow-visible sm:pb-0 sm:pr-0 sm:grid-cols-2 xl:grid-cols-4">
          {preview.map((p, i) => (
            <li
              key={p.id}
              className="flex w-[86%] shrink-0 snap-start sm:h-full sm:min-h-0 sm:w-full sm:shrink sm:snap-none"
              style={{ scrollSnapAlign: "start" }}
            >
              <Reveal delay={i * 0.06} className="flex h-full w-full flex-col">
                <CourseCard
                  program={p}
                  whatsappHref={whatsappInquiry(`Hi, I'd like to enroll in: ${p.title}`)}
                />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 flex justify-center" delay={0.15}>
          <PremiumLink href="/programs" variant="outline-dark">
            View All Programs
          </PremiumLink>
        </Reveal>
      </div>
    </section>
  );
}
