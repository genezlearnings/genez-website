"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const cards = [
  {
    index: "01",
    stage: "Learn",
    title: "Learn with Mentors",
    description: "Build a strong foundation through structured, instructor-led learning.",
    src: "/learn-icon.png",
    tint: "#E7FBF2",
  },
  {
    index: "02",
    stage: "Prepare",
    title: "Prepare with Confidence",
    description: "Develop your resume, present your skills, and practise interview scenarios.",
    src: "/prepare-icon.png",
    tint: "#DDF8E9",
  },
  {
    index: "03",
    stage: "Practice",
    title: "Practise Real Workflows",
    description: "Apply concepts through practical exercises and simulated clinical data workflows.",
    src: "/practice-icon.png",
    tint: "#D3F5E2",
  },
  {
    index: "04",
    stage: "Place",
    title: "Plan Your Next Step",
    description:
      "Get career guidance and explore relevant opportunities as you prepare for your next role.",
    src: "/placed-icon.png",
    tint: "#C9F2DB",
  },
] as const;

export function GenezDifference() {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const slides = [...scroller.querySelectorAll<HTMLElement>("[data-difference-card]")];
      if (!slides.length) return;
      const origin = scroller.getBoundingClientRect().left;
      let next = 0;
      let best = Number.POSITIVE_INFINITY;
      slides.forEach((slide, index) => {
        const distance = Math.abs(slide.getBoundingClientRect().left - origin);
        if (distance < best) {
          best = distance;
          next = index;
        }
      });
      setActive((current) => (current === next ? current : next));
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function showCard(index: number) {
    const scroller = scrollerRef.current;
    const slide = scroller?.querySelectorAll<HTMLElement>("[data-difference-card]")[index];
    if (!scroller || !slide) return;
    const left = slide.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    setActive(index);
  }

  return (
    <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16" aria-labelledby="genez-difference-heading">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs font-semibold tracking-[0.18em] text-[#171717]">
            CAREER READINESS
          </p>
          <h2
            id="genez-difference-heading"
            className="mx-auto mt-3 max-w-4xl text-balance font-sans text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#171717] sm:text-[40px] lg:text-[44px]"
          >
            Skills for What&apos;s Next.
          </h2>
          <p className="mx-auto mt-4 max-w-[40rem] text-pretty text-base leading-relaxed text-[#404040] sm:text-[17px]">
            Structured training, practical experience, and career guidance for life-sciences learners.
          </p>
        </div>

        <ul
          ref={scrollerRef}
          aria-label="Learn, prepare, practise, and move forward"
          className="mt-10 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain py-1 [touch-action:pan-x_pan-y] [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-12 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:py-0 lg:mt-14 lg:gap-7 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card) => (
            <li
              key={card.index}
              data-difference-card
              className="flex w-[85%] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:shrink sm:[scroll-snap-align:none]"
            >
              <article
                className="isolate flex h-full w-full flex-col rounded-3xl border border-[rgba(74,15,94,0.12)] bg-[#fcfcfb] shadow-[0_10px_24px_rgba(74,15,94,0.05)] sm:min-h-[26.5rem]"
                style={{ backgroundImage: `linear-gradient(180deg, ${card.tint} 0%, #fcfcfb 48%)` }}
              >
                <div className="flex items-center justify-center px-6 pt-8 sm:px-7 sm:pt-9">
                  <Image
                    src={card.src}
                    alt=""
                    width={1254}
                    height={1254}
                    sizes="(max-width: 639px) 320px, 376px"
                    className="h-40 w-40 object-contain mix-blend-darken sm:h-44 sm:w-44 xl:h-[11.75rem] xl:w-[11.75rem]"
                  />
                </div>
                <div className="px-6 pt-5 pb-8 sm:px-7 sm:pt-6 sm:pb-9">
                  <p className="flex items-baseline gap-2.5 font-sans text-[#171717]">
                    <span className="text-[0.8125rem] font-semibold tracking-[0.14em]">{card.index}</span>
                    <span className="text-sm font-semibold uppercase tracking-[0.16em]">{card.stage}</span>
                  </p>
                  <h3 className="mt-3 font-sans text-[1.125rem] font-semibold leading-snug tracking-[-0.02em] text-[#171717] sm:text-[1.25rem]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[#404040]">{card.description}</p>
                </div>
              </article>
            </li>
          ))}
          <li aria-hidden className="w-[calc(15%-0.875rem)] shrink-0 sm:hidden" />
        </ul>

        <div className="mt-5 flex items-center justify-center gap-2 sm:hidden" role="group" aria-label="Card position">
          {cards.map((card, index) => (
            <button
              key={card.index}
              type="button"
              aria-label={`Show ${card.title}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => showCard(index)}
              className={`h-2 w-2 rounded-full ${active === index ? "bg-[#171717]" : "bg-[#d4d4d8]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
