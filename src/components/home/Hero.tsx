"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useHeroCursorSpotlight } from "@/hooks/useHeroCursorSpotlight";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];
const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

type MotionBlock = {
  initial?: { opacity: number; y?: number; width?: number };
  animate?: { opacity: number; y?: number; width?: number };
  transition?: {
    delay?: number;
    duration?: number;
    ease?: [number, number, number, number];
  };
};

function block(reduce: boolean, config: MotionBlock): MotionBlock | Record<string, never> {
  return reduce ? {} : config;
}

const HEADLINE_WORDS = [
  { text: "Built", accent: false },
  { text: "to", accent: false },
  { text: "Evolve", accent: true },
] as const;

const wordReveal = (index: number, reduce: boolean) =>
  block(reduce, {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: 0.6 + index * 0.09,
      duration: 0.85,
      ease: EASE_PREMIUM,
    },
  });

export function Hero() {
  const reduce = useReducedMotion() === true;
  const heroRef = useHeroCursorSpotlight(reduce);

  return (
    <section ref={heroRef} className="hero-premium" aria-label="GeneZ hero">
      <div className="hero-premium__backdrop" aria-hidden>
        <video
          className="hero-premium__video"
          src="/home-video.mp4"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero-video-mask" />
        <div className="hero-ambient-focal" />
        <div className="hero-composition-reveal" />
        <div className="hero-cursor-vignette" />
        <div className="hero-cursor-ambient" />
      </div>

      <div className="hero-premium__content">
        <div className="hero-shell">
          <div className="hero-readability-scrim" aria-hidden />
          <div className="hero-content">
            <motion.div
              className="hero-content__eyebrow"
              {...block(reduce, {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.3, duration: 0.8, ease: EASE_OUT },
              })}
            >
              <div className="hero-eyebrow-wrap">
                <motion.span
                  className="hero-eyebrow-line hero-eyebrow-line--left"
                  aria-hidden
                  {...block(reduce, {
                    initial: { width: 0, opacity: 0.6 },
                    animate: { width: 80, opacity: 1 },
                    transition: { delay: 0.3, duration: 0.8, ease: EASE_OUT },
                  })}
                />
                <span className="hero-eyebrow font-sans font-semibold uppercase text-white/65">
                  For life science careers
                </span>
                <motion.span
                  className="hero-eyebrow-line hero-eyebrow-line--right"
                  aria-hidden
                  {...block(reduce, {
                    initial: { width: 0, opacity: 0.6 },
                    animate: { width: 80, opacity: 1 },
                    transition: { delay: 0.3, duration: 0.8, ease: EASE_OUT },
                  })}
                />
              </div>
            </motion.div>

            <h1 className="hero-title font-sans font-extrabold text-white">
              <span className="hero-headline hero-headline-readable">
                {HEADLINE_WORDS.map((word, index) => (
                  <motion.span
                    key={word.text}
                    className={
                      word.accent
                        ? "hero-headline-word hero-headline-word--evolve"
                        : "hero-headline-word"
                    }
                    {...wordReveal(index, reduce)}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              className="hero-subcopy hero-content__lede font-sans font-normal text-white/80"
              {...block(reduce, {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.9, duration: 0.8, ease: EASE_OUT },
              })}
            >
              Mentor-led biotech training for future-ready professionals.
            </motion.p>

            <motion.div
              className="hero-content__action"
              {...block(reduce, {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 1.2, duration: 0.8, ease: EASE_OUT },
              })}
            >
              <Link href="/programs" className="hero-btn-primary">
                Explore Programs
                <ArrowUpRight className="hero-btn-primary__arrow" strokeWidth={2} aria-hidden />
              </Link>
            </motion.div>

            <p className="hero-tracks">Live Learning • Real Projects • Industry Mentors</p>
          </div>
        </div>
      </div>
    </section>
  );
}
