"use client";

import { Building2 } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

type RecognitionItem = {
  name: string;
  src?: string;
  alt?: string;
};

const RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    name: "StartupTN",
    src: "/accreditations/startuptn.png",
    alt: "StartupTN",
  },
  {
    name: "DPIIT Recognized",
    src: "/dpiit_logo.png",
    alt: "DPIIT / Startup India",
  },
  {
    name: "ISO 9001:2015",
    src: "/accreditations/iso-logo-web.png",
    alt: "ISO 9001:2015",
  },
  {
    name: "MSME Registered",
    src: "/accreditations/msme-logo-web.png",
    alt: "MSME",
  },
  {
    name: "MCA Registered",
    src: "/accreditations/mca-logo.svg",
    alt: "Ministry of Corporate Affairs",
  },
];

function RecognitionItemView({
  item,
  decorative = false,
}: {
  item: RecognitionItem;
  decorative?: boolean;
}) {
  return (
    <div className="accreditations-item" aria-hidden={decorative ? true : undefined}>
      <div className="accreditations-item__mark">
        {item.src ? (
          // eslint-disable-next-line @next/next/no-img-element -- marquee strip; native img stays inside a fixed box
          <img
            src={item.src}
            alt={decorative ? "" : (item.alt ?? item.name)}
            loading="eager"
            decoding="async"
            draggable={false}
          />
        ) : (
          <span className="accreditations-item__icon" aria-hidden>
            <Building2 className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.6} />
          </span>
        )}
      </div>
      <p className="accreditations-item__title">{item.name}</p>
    </div>
  );
}

function RecognitionSequence({
  repeats,
  decorative = false,
}: {
  repeats: number;
  decorative?: boolean;
}) {
  return (
    <div className="accreditations-sequence" aria-hidden={decorative ? true : undefined}>
      {Array.from({ length: repeats }, (_, copyIndex) =>
        RECOGNITION_ITEMS.map((item) => (
          <RecognitionItemView
            key={`${copyIndex}-${item.name}`}
            item={item}
            decorative={decorative || copyIndex > 0}
          />
        )),
      )}
    </div>
  );
}

export function Accreditations() {
  const reduceMotion = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  // Two identical sequences. Repeat the 5-logo set inside each one until that
  // sequence is at least as wide as the marquee, otherwise the right side goes
  // blank just before translateX(-50%) restarts.
  const [repeats, setRepeats] = useState(2);
  const sequenceSeconds = 35;

  useLayoutEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee || reduceMotion) return;

    const measure = () => {
      const sequence = marquee.querySelector<HTMLElement>(".accreditations-sequence");
      const item = sequence?.querySelector<HTMLElement>(".accreditations-item");
      if (!sequence || !item) return;

      const styles = getComputedStyle(sequence);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
      const itemWidth = item.getBoundingClientRect().width;
      const oneSet = RECOGNITION_ITEMS.length * (itemWidth + gap);
      if (oneSet <= 0) return;

      const needed = Math.max(1, Math.ceil((marquee.clientWidth + 1) / oneSet));
      setRepeats((current) => (current === needed ? current : needed));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(marquee);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <section
      id="accreditations"
      className="scroll-mt-20 mt-0 bg-[#f3eef7] py-16 lg:py-20"
      aria-labelledby="accreditations-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-[#4A0F5E]/20 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#4A0F5E]">
            OUR CREDENTIALS
          </span>

          <h2
            id="accreditations-heading"
            className="mx-auto mt-4 max-w-[800px] text-balance font-sans text-[28px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111827] sm:text-[36px] md:text-[42px]"
          >
            Trusted & Recognized Across India
          </h2>
        </div>
      </div>

      {reduceMotion ? (
        <ul className="accreditations-static mx-auto w-full max-w-[1280px] list-none px-4 sm:px-6 lg:px-8">
          {RECOGNITION_ITEMS.map((item) => (
            <li key={item.name}>
              <RecognitionItemView item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="accreditations-marquee-wrap">
          <div ref={marqueeRef} className="accreditations-marquee" aria-label="Recognition logos">
            <div
              className="accreditations-track"
              style={{ animationDuration: `${repeats * sequenceSeconds}s` }}
            >
              <RecognitionSequence repeats={repeats} />
              <RecognitionSequence repeats={repeats} decorative />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
