import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import {
  CareerOutcomes,
  CertificateSection,
  CourseDetailHero,
  CourseTestimonialsSection,
  CurriculumAccordion,
  FAQ,
  ProgramBenefits,
  ProgramOverview,
  WhyProgramSection,
  StickyEnrollBar,
  WhoCanJoin,
} from "@/components/course-detail";
import { getProgramBySlug, programs } from "@/data/programs";
import { SITE_NAME } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs
    .filter((p) => p.published !== false && !p.comingSoon)
    .map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: `Program | ${SITE_NAME}` };
  return {
    title: `${program.title} | ${SITE_NAME}`,
    description: program.description,
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  return (
    <>
      <Header />
      <main className="section-surface min-h-screen flex-1 pb-44 sm:pb-32">
        <CourseDetailHero program={program} />
        <div id="sticky-footer-trigger" className="pointer-events-none h-px w-full" aria-hidden />
        <ProgramOverview program={program} />
        <WhyProgramSection program={program} />
        <WhoCanJoin
          intro={
            program.id === "cdm"
              ? "This course welcomes students, freshers, graduates, and professionals from pharmacy, life sciences, biotechnology and bioinformatics, healthcare and allied sciences, and relevant computer science or data backgrounds."
              : undefined
          }
          note={
            program.id === "cdm"
              ? "A relevant background is a good starting point for the training. It does not by itself mean every employer requirement is met."
              : undefined
          }
        />
        <CurriculumAccordion
          modules={program.curriculum}
          durationLabel={program.duration.split(" · ")[0]}
          heading={
            program.id === "genome-analyst" ? "Genomics & Bioinformatics Curriculum" : undefined
          }
          subtitle={
            program.id === "genome-analyst"
              ? "Complete 8-week roadmap across 8 technical modules."
              : undefined
          }
        />
        <ProgramBenefits combinedCourse={program.id === "cdm"} />
        <CareerOutcomes
          outcomes={program.careerOutcomes}
          summary={
            program.id === "cdm"
              ? "Explore entry-level roles you can prepare for after Clinical Research & Clinical Data Management. Listed ranges are industry context, not a placement promise."
              : undefined
          }
        />
        <CertificateSection />
        <CourseTestimonialsSection
          testimonials={program.testimonials}
          programTitle={program.id === "cdm" ? program.title : undefined}
        />
        <FAQ
          durationAnswer={
            program.id === "cdm"
              ? "This course runs for 12 weeks and is delivered as live instructor-led training, with EDC exercises and a capstone project."
              : undefined
          }
          audienceAnswer={
            program.id === "cdm"
              ? "Learners from pharmacy, life sciences, biotechnology and bioinformatics, healthcare and allied sciences, and relevant computer science or data backgrounds can join. A relevant background does not by itself meet every employer requirement."
              : undefined
          }
        />
      </main>
      <Footer />
      <StickyEnrollBar
        title={program.title}
        salePrice={program.salePrice}
        listPrice={program.listPrice}
        paymentHref={program.paymentLink}
        paymentLabel={program.paymentLabel}
        ctaLabel={program.id === "genome-analyst" ? "Register Now" : "Enroll Now"}
      />
    </>
  );
}

