"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CreditCard } from "lucide-react";
import { useEffect, useState } from "react";

import { formatInr } from "@/lib/format";

type StickyEnrollBarProps = {
  title: string;
  salePrice: number;
  listPrice: number;
  paymentHref?: string;
  paymentLabel?: string;
  ctaLabel?: string;
};

export function StickyEnrollBar({
  title,
  salePrice,
  listPrice,
  paymentHref,
  paymentLabel,
  ctaLabel = "Enroll Now",
}: StickyEnrollBarProps) {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const trigger = document.getElementById("sticky-footer-trigger");
      if (!trigger) return;
      const top = trigger.getBoundingClientRect().top;
      setVisible(top <= window.innerHeight);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const discount = listPrice > salePrice ? Math.round((1 - salePrice / listPrice) * 100) : 0;

  const scrollToEnrollmentForm = () => {
    const target = document.getElementById("enrollment-form");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-[#0F172A]/80 px-4 py-3 shadow-[0_-12px_40px_rgba(74, 15, 94, 0.2)] backdrop-blur-xl"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          role="region"
          aria-label="Enroll"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{title}</p>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                <span className="bg-gradient-to-r from-[#f3ead1] to-white bg-clip-text text-xl font-semibold tabular-nums text-transparent">
                  {formatInr(salePrice)}
                </span>
                {listPrice > salePrice && (
                  <span className="text-sm text-white/40 line-through tabular-nums">{formatInr(listPrice)}</span>
                )}
                {discount > 0 && (
                  <span className="rounded-full border border-[#e6c77a]/28 bg-[#e6c77a]/12 px-2 py-0.5 text-xs font-semibold text-[#f3ead1]">
                    {discount}% off
                  </span>
                )}
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              {paymentHref?.trim() ? (
                <motion.a
                  href={paymentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/16 bg-white px-5 py-3 text-sm font-semibold text-[#2a1240]"
                  whileHover={reduce ? undefined : { scale: 1.03 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                >
                  <CreditCard className="h-4 w-4" />
                  {paymentLabel?.trim() || "Pay via Razorpay"}
                </motion.a>
              ) : null}
              <motion.button
                type="button"
                onClick={scrollToEnrollmentForm}
                className="btn-premium-primary inline-flex items-center justify-center gap-2 !py-3.5 !text-sm sm:min-w-[200px]"
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M4 10h9.17l-2.58 2.59L12 14l5-5-5-5-1.41 1.41L13.17 8H4v2z" />
                </svg>
                {ctaLabel}
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

