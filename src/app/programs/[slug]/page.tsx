import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import {
  BatchDetails,
  CareerOutcomes,
  CertificateSection,
  CourseDetailHero,
  CourseTestimonialsSection,
  CurriculumAccordion,
  FAQ,
  ProgramBenefits,
  ProgramOverview,
  StickyEnrollBar,
  ToolsCovered,
  WhatYouLearn,
  WhoCanJoin,
} from "@/components/course-detail";
import { PremiumLink, Reveal } from "@/components/ui";
import { getProgramBySlug, programs } from "@/data/programs";
import { SITE_NAME, whatsappInquiry } from "@/lib/site";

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

  const enrollHref = whatsappInquiry(`Hi, I'd like to enroll in: ${program.title}`);
  const syllabusHref = whatsappInquiry(`Hi, I'd like the syllabus PDF for: ${program.title}`);

  return (
    <>
      <Header />
      <main className="section-surface min-h-screen flex-1 pb-28">
        <CourseDetailHero program={program} />
        <div id="sticky-footer-trigger" className="pointer-events-none h-px w-full" aria-hidden />
        <ProgramOverview />
        <WhatYouLearn items={program.learnings} />
        <WhoCanJoin />
        <CurriculumAccordion modules={program.curriculum} downloadHref={syllabusHref} />
        <ToolsCovered tools={program.tools} />
        <ProgramBenefits />
        <CareerOutcomes outcomes={program.careerOutcomes} />
        <CertificateSection />
        <CourseTestimonialsSection testimonials={program.testimonials} />
        <BatchDetails />
        <FAQ />
        <section
          className="relative overflow-hidden border-t border-white/10 py-14 sm:py-16"
          style={{
            background: "linear-gradient(145deg, #4a1450 0%, var(--primary) 45%, #b45309 100%)",
          }}
        >
          <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-[#e6c77a]/18 blur-[60px]" aria-hidden />
          <Reveal>
            <div className="glass-panel-strong relative mx-auto max-w-2xl px-6 py-10 text-center sm:px-10">
              <h2 className="text-2xl text-white sm:text-3xl">Questions before you enroll?</h2>
              <p className="mt-3 text-white/88">
                Ask us about batch dates, syllabus PDF, or how this program fits your background - we reply on WhatsApp.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <PremiumLink href={enrollHref} variant="whatsapp" external className="w-full max-w-xs !py-3.5 !text-sm sm:w-auto">
                  Message us on WhatsApp
                </PremiumLink>
                <Link
                  href="/programs"
                  className="btn-premium-ghost inline-flex w-full max-w-xs items-center justify-center !py-3.5 !text-sm sm:w-auto"
                >
                  Compare all programs
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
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

