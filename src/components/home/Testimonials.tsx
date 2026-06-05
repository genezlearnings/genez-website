"use client";

import { Reveal, SectionHeading } from "@/components/ui";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    quote:
      "I had zero clinical background. The live sessions and Tamil explanations when I got stuck made everything click. I am now confident talking about EDC in interviews.",
    name: "Priya S.",
    role: "Chennai · Career switcher",
    stars: 5,
  },
  {
    quote:
      "Real project work, not just PDFs. My capstone became the main story on my resume. Worth every weekend.",
    name: "Arun K.",
    role: "Coimbatore · B.Pharm",
    stars: 5,
  },
  {
    quote:
      "Support on WhatsApp between classes saved me. The team actually reviews your work and sends corrections like a real DM would.",
    name: "Divya R.",
    role: "Bangalore · Fresher",
    stars: 5,
  },
  {
    quote:
      "Beginner friendly but not shallow. I finally understand SDTM at a level I can explain to a recruiter.",
    name: "Karthik M.",
    role: "Hyderabad · Life sciences grad",
    stars: 5,
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-[var(--primary)]" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} aria-hidden>
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-surface-warm scroll-mt-20 pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionHeading
            eyebrow="Testimonials"
            title="What students say"
            description="Honest feedback from people who started where you are."
          />
        </Reveal>
        <div className="testimonial-slider mt-14">
          <Swiper
            className="testimonials-swiper"
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            loop
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
          >
            {reviews.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <blockquote className="font-sans flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl border border-black/5 bg-[#ffffff] p-5 font-normal transition-transform duration-300 ease-out hover:-translate-y-1 sm:min-h-[260px] sm:p-6">
                  <Stars n={t.stars} />
                  <p className="mt-4 flex-1 text-[17px] leading-relaxed text-[#374151]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-black/5 pt-5">
                    <cite className="not-italic">
                      <span className="font-bold text-[#111827]">{t.name}</span>
                      <span className="mt-1 block text-sm text-[#6b7280]">{t.role}</span>
                    </cite>
                  </div>
                </blockquote>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

