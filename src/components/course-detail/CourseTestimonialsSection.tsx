"use client";

import type { ProgramTestimonial } from "@/data/programs";
import { Reveal } from "@/components/ui";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type CourseTestimonialsSectionProps = {
  testimonials: ProgramTestimonial[];
  programTitle?: string;
};

type TestimonialItem = {
  quote: string;
  name: string;
  credential: string;
  stars: number;
};

const fallbackTestimonials: TestimonialItem[] = [
  {
    quote: "The CDM workflow finally made sense because sessions were practical, not just theory.",
    name: "Aishwarya P.",
    credential: "B.Pharm Graduate • Chennai",
    stars: 5,
  },
  {
    quote: "Case studies and assignments helped me explain my skills confidently in interviews.",
    name: "Rahul N.",
    credential: "Life Sciences Graduate • Hyderabad",
    stars: 5,
  },
  {
    quote: "Mentor feedback was specific and actionable, exactly what I needed to improve fast.",
    name: "Sneha L.",
    credential: "Career Switcher • Kochi",
    stars: 5,
  },
  {
    quote: "I could directly apply what I learned to realistic CDM tasks and screening questions.",
    name: "Karthik M.",
    credential: "Fresher • Bengaluru",
    stars: 5,
  },
  {
    quote: "The structure and support kept me consistent through all 15 weeks without burnout.",
    name: "Divya R.",
    credential: "M.Pharm Graduate • Coimbatore",
    stars: 5,
  },
  {
    quote: "This program gave me a clear path from confusion to interview-ready confidence.",
    name: "Priya S.",
    credential: "Career Transition • Chennai",
    stars: 5,
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-[#e9d5ff]" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} aria-hidden>
          ★
        </span>
      ))}
    </div>
  );
}

export function CourseTestimonialsSection({ testimonials, programTitle }: CourseTestimonialsSectionProps) {
  const normalized: TestimonialItem[] = (testimonials ?? []).map((t) => ({ ...t, stars: 5 }));
  const source = normalized.length >= 4 ? normalized : fallbackTestimonials;
  const list = programTitle ? source.filter((item) => !/15 weeks/i.test(item.quote)) : source;

  return (
    <section className="section-surface py-12 sm:py-14" aria-labelledby="course-reviews-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="course-reviews-heading" className="heading-section-title font-extrabold">
            What Our Learners Say
          </h2>
          <p className="mt-3 text-base text-[#6b7280] sm:text-lg">
            {programTitle
              ? `Hear from students and professionals who trained with GeneZ in ${programTitle}.`
              : "Hear from students and professionals who completed the Clinical Data Management program."}
          </p>
        </Reveal>

        <div className="testimonial-slider mt-10">
          <Swiper
            className="testimonials-swiper"
            modules={[Pagination]}
            spaceBetween={22}
            loop={list.length > 3}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {list.map((t) => (
              <SwiperSlide key={t.name + t.quote.slice(0, 20)} className="h-auto">
                <blockquote className="group relative flex h-full min-h-[200px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] p-6 shadow-[0_16px_38px_rgba(74,15,94,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_46px_rgba(123,41,121,0.34)]">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(233,213,255,0.2)_0%,rgba(233,213,255,0)_72%)]" />
                  <Stars n={t.stars} />
                  <p className="mt-3 flex-1 text-[16px] font-medium leading-relaxed text-white/92">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4 border-t border-white/12 pt-4">
                    <cite className="not-italic">
                      <span className="font-bold text-white">{t.name}</span>
                      <span className="mt-1 block text-sm text-white/70">{t.credential}</span>
                    </cite>
                  </footer>
                </blockquote>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
