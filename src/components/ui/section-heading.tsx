import type { ReactNode } from "react";

export type SectionHeadingTone = "default" | "inverse";

export function sectionHeadingEyebrowClass(tone: SectionHeadingTone): string {
  return tone === "default"
    ? "font-sans type-eyebrow text-[var(--primary)] mb-2"
    : "font-sans type-eyebrow text-[#e9d5ff] mb-2";
}

export function sectionHeadingTitleClass(tone: SectionHeadingTone, as: "h1" | "h2" = "h2"): string {
  const weight = as === "h1" ? "font-extrabold" : "font-semibold";
  return tone === "default"
    ? `font-sans text-[24px] ${weight} leading-[1.22] tracking-[-0.03em] text-[#111827] sm:text-[32px] text-balance max-w-[700px] mb-3`
    : `font-sans text-[24px] ${weight} leading-[1.22] tracking-[-0.03em] text-white sm:text-[32px] text-balance max-w-[700px] mb-3`;
}

export function sectionHeadingDescriptionClass(tone: SectionHeadingTone): string {
  return tone === "default"
    ? "font-sans text-[16px] font-normal leading-[1.5] text-[#6b7280] max-w-[700px] text-pretty mb-5"
    : "font-sans text-[16px] font-normal leading-[1.5] text-[rgba(255,255,255,0.75)] max-w-[700px] text-pretty mb-5";
}

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Default `h2` for in-page sections; use `h1` for page heroes. */
  as?: "h1" | "h2";
  align?: "center" | "left";
  tone?: SectionHeadingTone;
  className?: string;
};

/**
 * Unified eyebrow + title + subheading stack for marketing pages and home sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  align = "center",
  tone = "default",
  className = "",
}: SectionHeadingProps) {
  const eyebrowCls = sectionHeadingEyebrowClass(tone);
  const titleCls = sectionHeadingTitleClass(tone, HeadingTag);
  const descCls = sectionHeadingDescriptionClass(tone);

  const alignRoot =
    align === "center" ? "items-center text-center" : "items-start text-left";
  const descAlign = align === "center" ? "mx-auto" : "";

  return (
    <div className={`flex flex-col ${alignRoot} ${className}`.trim()}>
      {eyebrow != null &&
        (typeof eyebrow === "string" ? (
          <p className={eyebrowCls}>{eyebrow}</p>
        ) : (
          <div className={align === "center" ? "flex w-full justify-center" : ""}>{eyebrow}</div>
        ))}
      <HeadingTag className={`${titleCls} ${descAlign}`}>{title}</HeadingTag>
      {description != null ? (
        typeof description === "string" ? (
          <p className={`${descCls} ${descAlign}`}>{description}</p>
        ) : (
          <div className={`${descCls} ${descAlign}`}>{description}</div>
        )
      ) : null}
    </div>
  );
}

