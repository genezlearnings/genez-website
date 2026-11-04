import type { Metadata } from "next";

import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { ProgramsExplorer } from "@/components/programs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Programs | ${SITE_NAME}`,
  description:
    "Explore mentor-led programs in Clinical Research & CDM, Medical Coding and Bioinformatics.",
};

export default function ProgramsPage() {
  return (
    <>
      <Header />
      <main className="section-surface-warm min-h-screen flex-1 pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="mx-auto flex max-w-[650px] flex-col items-center text-center">
            <p className="font-sans type-eyebrow mb-2 text-[#4A0F5E]">GENEZ LEARNINGS</p>
            <h1 className="font-sans max-w-[700px] text-balance text-[24px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#4A0F5E] sm:text-[32px]">
              Build Skills. Advance Your Career.
            </h1>
            <p className="mt-2.5 max-w-[650px] text-pretty text-[16px] font-normal leading-relaxed text-[#6b7280] sm:text-[17px]">
              Explore mentor-led programs in Clinical Research &amp; CDM, Medical Coding and
              Bioinformatics.
            </p>
          </header>

          <div className="mt-7 sm:mt-8">
            <ProgramsExplorer />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
