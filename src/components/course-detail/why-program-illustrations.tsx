"use client";

import { motion, useReducedMotion } from "framer-motion";

const BRAND = "#7b2979";
const BRAND_LIGHT = "#c084fc";
const BRAND_MID = "#9333ea";

const PEAK = { x: 352, y: 40 } as const;
const METRIC_X = PEAK.x - 24;

const TIMELINE = [
  { year: "2024", x: 48 },
  { year: "2026", x: 149 },
  { year: "2028", x: 250 },
  { year: "2030", x: PEAK.x },
] as const;

type GrowthMetric = {
  value: string;
  caption: string;
};

type IllustrationProps = {
  className?: string;
  animated?: boolean;
  metric?: GrowthMetric;
};

/** Growth chart with metric integrated at the endpoint */
export function GrowthIllustration({
  className,
  animated = true,
  metric = { value: "$82B+", caption: "Global Clinical Trials Market" },
}: IllustrationProps) {
  const reduce = useReducedMotion();
  const shouldAnimate = animated && !reduce;

  return (
    <svg
      viewBox="0 0 400 270"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="cdm-growth-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={BRAND_LIGHT} stopOpacity="0.45" />
          <stop offset="100%" stopColor={BRAND} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cdm-growth-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={BRAND_MID} />
          <stop offset="100%" stopColor={BRAND_LIGHT} />
        </linearGradient>
        <filter id="cdm-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="cdm-metric-text-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="blur" />
          <feFlood floodColor="#c084fc" floodOpacity="0.5" result="glowColor" />
          <feComposite in="glowColor" in2="blur" operator="in" result="softGlow" />
          <feMerge>
            <feMergeNode in="softGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="cdm-peak-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {[52, 92, 132, 172, 212].map((y) => (
        <line key={y} x1="32" y1={y} x2="368" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      ))}

      {TIMELINE.map(({ year, x }) => (
        <g key={year}>
          <line x1={x} y1="212" x2={x} y2="222" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <text
            x={x}
            y="240"
            textAnchor="middle"
            fill="rgba(255,255,255,0.55)"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
            fontWeight="500"
          >
            {year}
          </text>
        </g>
      ))}

      <motion.path
        d="M48 212 C 100 192, 132 172, 168 152 S 228 112, 268 82 S 320 52, 352 40 L 352 224 L 48 224 Z"
        fill="url(#cdm-growth-area)"
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      <motion.path
        d="M48 212 C 100 192, 132 172, 168 152 S 228 112, 268 82 S 320 52, 352 40"
        stroke="url(#cdm-growth-line)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        filter="url(#cdm-glow)"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0.6 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.15 }}
      />

      {/* Metric integrated at peak — no floating box */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, y: 4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 1.2 }}
        filter="url(#cdm-metric-text-glow)"
      >
        <text
          x={METRIC_X}
          y="18"
          textAnchor="end"
          fill="#ffffff"
          fontSize="30"
          fontFamily="system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          {metric.value}
        </text>
        <text
          x={METRIC_X}
          y="32"
          textAnchor="end"
          fill="rgba(255,255,255,0.55)"
          fontSize="8.5"
          fontFamily="system-ui, sans-serif"
          fontWeight="500"
          letterSpacing="0.05em"
        >
          {metric.caption}
        </text>
      </motion.g>

      <motion.circle
        cx={PEAK.x}
        cy={PEAK.y}
        r="9"
        fill={BRAND_LIGHT}
        filter="url(#cdm-peak-glow)"
        initial={shouldAnimate ? { scale: 0, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.15 }}
      />
      <motion.circle
        cx={PEAK.x}
        cy={PEAK.y}
        r="16"
        stroke={BRAND_LIGHT}
        strokeOpacity="0.4"
        strokeWidth="2"
        fill="none"
        initial={shouldAnimate ? { scale: 0.6, opacity: 0 } : false}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.15, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.25 }}
      />
    </svg>
  );
}

/** Skills development illustration for light cards */
export function SkillsGainIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="gain-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`${BRAND}18`} />
          <stop offset="100%" stopColor={`${BRAND}08`} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill="url(#gain-grad)" />
      <rect x="34" y="38" width="52" height="44" rx="8" fill="white" stroke={`${BRAND}28`} strokeWidth="1.5" />
      <rect x="42" y="48" width="28" height="4" rx="2" fill={`${BRAND}35`} />
      <rect x="42" y="58" width="36" height="4" rx="2" fill={`${BRAND}22`} />
      <rect x="42" y="68" width="22" height="4" rx="2" fill={`${BRAND}18`} />
      <circle cx="72" cy="72" r="14" fill={`${BRAND}12`} stroke={BRAND} strokeWidth="1.5" />
      <path
        d="M67 72 L70 75 L77 68"
        stroke={BRAND_LIGHT}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
