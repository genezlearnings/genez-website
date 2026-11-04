import { Compass } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui";

export function PlacementSupport() {
  return (
    <section className="bg-[#f6f1f8] py-14 sm:py-16 lg:py-20" aria-labelledby="career-guidance-heading">
      <div className="mx-auto w-full max-w-2xl px-4 text-center sm:px-6">
        <Reveal>
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#4A0F5E]/10 text-[#4A0F5E]">
            <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <p className="mt-4 font-sans text-xs font-semibold tracking-[0.18em] text-[#4A0F5E]">
            CAREER GUIDANCE
          </p>
          <h2
            id="career-guidance-heading"
            className="mt-3 text-balance font-sans text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#171717] sm:text-[40px]"
          >
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-[#404040] sm:text-[17px]">
            Tell us about your background and goals. We&apos;ll help you explore the GeneZ program
            that best fits your interests.
          </p>
          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#4A0F5E] px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#3b0c4c]"
            >
              Talk to an Advisor
            </Link>
            <p className="mt-3 text-sm text-[#404040]">Personalized course guidance</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
