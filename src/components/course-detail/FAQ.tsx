"use client";

import { useState } from "react";

import { Reveal } from "@/components/ui";

const faqs = [
  { question: "Is this beginner friendly?", answer: "Yes. The program starts from fundamentals and gradually builds practical, industry-relevant confidence." },
  { question: "Is the program online?", answer: "Yes, sessions are conducted in live online mode so you can join from anywhere." },
  { question: "Will recordings be provided?", answer: "Yes, recordings are shared for revision so you can revisit important concepts anytime." },
  { question: "Will I receive a certificate?", answer: "Yes, you receive a program completion certificate from GeneZ Learnings LLP after successful completion." },
  { question: "Is placement guidance available?", answer: "Yes, we provide career guidance including profile support and interview direction." },
  { question: "What is the duration?", answer: "The current cohort duration is approximately 30 days." },
  { question: "Are live sessions included?", answer: "Yes, the program includes live interactive sessions led by mentors." },
  { question: "Who can join this program?", answer: "Students, freshers, and career switchers from healthcare and life science backgrounds can join." },
];

export function FAQ({
  durationAnswer,
  audienceAnswer,
}: {
  durationAnswer?: string;
  audienceAnswer?: string;
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = faqs.map((faq) => {
    if (durationAnswer && faq.question === "What is the duration?") return { ...faq, answer: durationAnswer };
    if (audienceAnswer && faq.question === "Who can join this program?") return { ...faq, answer: audienceAnswer };
    return faq;
  });

  return (
    <section className="section-surface py-16 sm:py-20" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="faq-heading" className="heading-section-title">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 0.03}>
                <article className="card-premium overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold text-[#1a1a1a] sm:text-base">{faq.question}</span>
                    <span className={`text-xl text-[var(--primary)] transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}>
                      +
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="border-t border-[rgba(0,0,0,0.06)] px-5 py-4 text-sm leading-relaxed text-[#6b7280] sm:px-6 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
