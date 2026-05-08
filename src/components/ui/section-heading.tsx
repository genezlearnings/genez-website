import type { ReactNode } from "react";

export type SectionHeadingTone = "default" | "inverse";

export function sectionHeadingEyebrowClass(tone: SectionHeadingTone): string {
  return tone === "default"
    ? "text-[12px] font-semibold uppercase tracking-[1.5px] text-[var(--primary)] mb-2"
    : "text-[12px] font-semibold uppercase tracking-[1.5px] text-[#e9d5ff] mb-2";
}

export function sectionHeadingTitleClass(tone: SectionHeadingTone): string {
  return tone === "default"
    ? "font-display text-[24px] font-semibold leading-[1.3] tracking-[-0.3px] text-[#111827] sm:text-[32px] text-balance max-w-[700px] mb-3"
    : "font-display text-[24px] font-semibold leading-[1.3] tracking-[-0.3px] text-white sm:text-[32px] text-balance max-w-[700px] mb-3";
}

export function sectionHeadingDescriptionClass(tone: SectionHeadingTone): string {
  return tone === "default"
    ? "text-[16px] leading-[1.6] text-[#6b7280] max-w-[700px] text-pretty mb-5"
    : "text-[16px] leading-[1.6] text-[rgba(255,255,255,0.75)] max-w-[700px] text-pretty mb-5";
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
  const titleCls = sectionHeadingTitleClass(tone);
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

