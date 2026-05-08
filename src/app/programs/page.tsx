import type { Metadata } from "next";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { ProgramsExplorer } from "@/components/programs";
import { SectionHeading } from "@/components/ui";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Programs | ${SITE_NAME}`,
  description:
    "Four live programs-CDM, CRC, medical coding, and SAS for clinical trials. Outcome-first syllabi, transparent pricing, enroll via WhatsApp.",
};

export default function ProgramsPage() {
  return (
    <>
      <Header />
      <main className="section-surface-warm min-h-screen flex-1 pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              as="h1"
              eyebrow={SITE_NAME.toUpperCase()}
              title={
                <>
                  Start Your Career in{" "}
                  <span className="text-[var(--primary)]">Clinical Research</span>
                </>
              }
              description="Pick a career path or stack a skill module. Every program includes live instruction, practical work, and direct enrollment support on WhatsApp."
            />
          </div>
          <div className="mt-10">
            <ProgramsExplorer />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

