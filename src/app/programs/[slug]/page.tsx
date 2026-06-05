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
  return programs.map((p) => ({ slug: p.id }));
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
      <main className="section-surface min-h-screen flex-1 pb-28">
        <CourseDetailHero program={program} />
        <div id="sticky-footer-trigger" className="pointer-events-none h-px w-full" aria-hidden />
        <ProgramOverview program={program} />
        <WhyProgramSection program={program} />
        <WhoCanJoin />
        <CurriculumAccordion
          modules={program.curriculum}
          durationLabel={program.duration.split(" · ")[0]}
        />
        <ProgramBenefits />
        <CareerOutcomes outcomes={program.careerOutcomes} />
        <CertificateSection />
        <CourseTestimonialsSection testimonials={program.testimonials} />
        <FAQ />
      </main>
      <Footer />
      <StickyEnrollBar
        title={program.title}
        salePrice={program.salePrice}
        listPrice={program.listPrice}
        paymentHref={program.paymentLink}
        paymentLabel={program.paymentLabel}
      />
    </>
  );
}

