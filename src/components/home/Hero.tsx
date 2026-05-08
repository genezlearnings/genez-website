"use client";

import { motion, useReducedMotion } from "framer-motion";

import { PremiumLink } from "@/components/ui/premium-button";
import { useHeroCursorSpotlight } from "@/hooks/useHeroCursorSpotlight";

export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useHeroCursorSpotlight(reduce === true);

  return (
    <section ref={heroRef} className="hero-section">
        <div className="hero-container">
        <div className="hero-content flex flex-col text-center">
            <motion.h1
              className="hero-title"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55 }}
            >
              <span className="line1">Turn Your Interest in Life Sciences</span>
              <span className="line2">into a Real Career.</span>
            </motion.h1>

            <motion.p
              className="hero-subtext"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.16, duration: 0.5 }}
            >
              Learn Clinical Data Management, Medical Coding, and SAS through guided live training, real workflows,
              and placement-focused mentorship built for complete beginners.
            </motion.p>

            <motion.div
              className="cta-group"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <PremiumLink
                href="#join"
                variant="primary"
                className="btn-primary !inline-flex !text-base"
              >
                Start Your Career
              </PremiumLink>
              <PremiumLink
                href="#syllabus"
                variant="ghost"
                className="btn-secondary !inline-flex !text-base"
              >
                Download Syllabus
              </PremiumLink>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
