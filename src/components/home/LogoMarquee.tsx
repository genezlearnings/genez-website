type BrandLogo = {
  name: string;
  src: string;
};

const brandLogos: BrandLogo[] = [
  // CRO
  { name: "IQVIA", src: "/companies/iqvia.svg" },
  { name: "Parexel", src: "/companies/parexel.svg" },
  { name: "Syneos Health", src: "/companies/syneos.svg" },
  { name: "ICON", src: "/companies/icon.svg" },
  { name: "Labcorp", src: "/companies/labcorp.svg" },
  { name: "Medpace", src: "/companies/medpace.svg" },

  // Pharma
  { name: "Pfizer", src: "/companies/pfizer.svg" },
  { name: "Novartis", src: "/companies/novartis.svg" },
  { name: "Roche", src: "/companies/roche.svg" },
  { name: "Cipla", src: "/companies/cipla.svg" },
  { name: "Dr. Reddy’s", src: "/companies/dr-reddys.svg" },
  { name: "Sun Pharma", src: "/companies/sun-pharma.png" },

  // Optional IT (career outcomes)
  { name: "Cognizant", src: "/companies/cognizant.svg" },
  { name: "TCS", src: "/companies/tcs.svg" },
  { name: "Accenture", src: "/companies/accenture.svg" },
];

const croLogos = brandLogos.slice(0, 6);
const pharmaLogos = brandLogos.slice(6, 12);
const itLogos = brandLogos.slice(12);

function LogoMark({ logo }: { logo: BrandLogo }) {
  return (
    <div className="mx-10 flex shrink-0 items-center justify-center py-2 sm:mx-12">
      <img
        src={logo.src}
        alt={logo.name}
        loading="lazy"
        className="h-7 w-auto select-none object-contain opacity-70 sm:h-7"
      />
    </div>
  );
}

function MarqueeRow({
  logos,
  direction,
  durationMs,
}: {
  logos: BrandLogo[];
  direction: "left" | "right";
  durationMs: number;
}) {
  const animationClass = direction === "right" ? "animate-marquee-right" : "animate-marquee";
  return (
    <div className="relative overflow-hidden marquee-fade-edges">
      <div
        className={`flex w-max ${animationClass} motion-reduce:hidden`}
        style={{ animationDuration: `${durationMs}ms` }}
      >
        {logos.map((logo) => (
          <LogoMark key={`${direction}-${logo.name}`} logo={logo} />
        ))}
        {logos.map((logo) => (
          <LogoMark key={`${direction}-dup-${logo.name}`} logo={logo} />
        ))}
      </div>

      <div className="hidden flex-wrap justify-center gap-x-16 gap-y-10 motion-reduce:flex">
        {logos.map((logo) => (
          <img
            key={`static-${logo.name}`}
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className="h-7 w-auto select-none object-contain opacity-70"
          />
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  const row1 = croLogos;
  const row2 = pharmaLogos;
  const row3 = [...itLogos, ...croLogos.slice(0, 3)];

  return (
    <section className="section-surface-warm border-y border-[rgba(0,0,0,0.06)] py-14 sm:py-16 md:py-18">
      <p className="mb-8 mx-auto max-w-[320px] px-4 text-center text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.5px] text-[var(--primary)] sm:max-w-none sm:px-0 sm:tracking-[2px]">
        Career Opportunities Across Leading Pharma &amp; CRO Companies
      </p>
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
        <MarqueeRow logos={row1} direction="left" durationMs={52000} />
        <MarqueeRow logos={row2} direction="right" durationMs={62000} />
        <MarqueeRow logos={row3} direction="left" durationMs={56000} />
      </div>
    </section>
  );
}

