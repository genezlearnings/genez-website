export type ProgramCategory = "career" | "skill-based";

export type CurriculumModule = {
  /** Module number (1-based). Derived from index when omitted. */
  module?: number;
  /** e.g. "Weeks 1–2" */
  duration?: string;
  title: string;
  bullets?: string[];
  topics?: string[];
};

export type CareerOutcome = {
  role: string;
  salaryRange: string;
  level?: string;
  note?: string;
};

export type ProgramTestimonial = {
  quote: string;
  name: string;
  credential: string;
};

/** Corner badges on listing cards (e.g. Best Seller, Career Track) */
export type ProgramCardBadge = {
  label: string;
  position: "top-left" | "top-right";
  /** gradient = brand ribbon; subtle = frosted outline */
  variant?: "gradient" | "subtle";
};

export type ProgramOverviewFeatureIcon = "live" | "mentor" | "assignments" | "certificate";

export type ProgramOverviewFeature = {
  title: string;
  icon: ProgramOverviewFeatureIcon;
};

/** Detail-page “About The Program” section content. */
export type ProgramOverviewContent = {
  sectionTitle: string;
  heading: string;
  description: string;
  highlights: string[];
  features: ProgramOverviewFeature[];
};

export type WhyProgramFeatureCard = {
  title: string;
  chartLabel: string;
  description: string;
  metric: { value: string; caption: string };
  visual: "growth";
};

export type WhyProgramOutcomeCard = {
  sectionTitle: string;
  heading: string;
  description: string;
};

export type WhyProgramSkillsCard = {
  sectionTitle: string;
  skills: string[];
};

/** Career snapshot section on program detail pages. */
export type WhyProgramContent = {
  sectionTitle: string;
  sectionSubtitle: string;
  feature: WhyProgramFeatureCard;
  outcome: WhyProgramOutcomeCard;
  skills: WhyProgramSkillsCard;
};

/**
 * Canonical program catalog — single source of truth for listing, cards, and detail pages.
 * - `salePrice` = current / promotional price (INR)
 * - `listPrice` = original / MRP before discount (INR)
 */
export type Program = {
  id: string;
  category: ProgramCategory;
  title: string;
  /** Optional small label shown under the title (e.g. Job Ready, Starter). */
  titleTag?: string;
  description: string;
  /** One-line, outcome-focused blurb for listing cards only */
  cardSummary: string;
  duration: string;
  /** Full level line for detail pages (experience path, nuance) */
  level: string;
  /** Short badge for cards and previews (e.g. Beginner, Intermediate) */
  tag: string;
  /** Cover image for program listing cards (`/public/...` or configured remote URL) */
  cardImageSrc: string;
  /** Accessible description for card image (defaults to title if omitted in UI) */
  cardImageAlt?: string;
  /** Corner pills on program cards (conversion cues; optional per program) */
  cardBadges?: ProgramCardBadge[];
  /** Small chips shown on listing cards (e.g. Beginner Friendly, High Demand). */
  cardChips?: string[];
  /**
   * Optional override for the card “Next Batch” line. If omitted, dates are computed
   * from the 1st / 15th schedule (Asia/Kolkata).
   */
  nextBatch?: string;
  /** Optional scarcity / seats line on listing cards. */
  seatsLeft?: string;
  /** Trust signals used across conversion CTAs (optional). */
  trustSignals?: string[];
  /** Program-specific payment URL, e.g. Razorpay payment link. */
  paymentLink?: string;
  /** Custom label for payment CTA when needed. */
  paymentLabel?: string;
  /** Optional internship pathway callout for program detail pages. */
  internshipPathway?: {
    badge: string;
    title: string;
    description: string;
  };
  /** Premium “About The Program” block for detail pages (optional per program). */
  overview?: ProgramOverviewContent;
  /** “Why [Program]?” career-outcome style section (optional per program). */
  whyProgram?: WhyProgramContent;
  /** Surface on homepage "Popular Programs" (best offerings teaser) */
  featured: boolean;
  /** Sort order among featured programs on home (ascending); ties use catalog order */
  featuredRank?: number;
  /** Original / list price in INR */
  listPrice: number;
  /** Current / sale price in INR */
  salePrice: number;
  learnings: string[];
  curriculum: CurriculumModule[];
  tools: string[];
  careerOutcomes: CareerOutcome[];
  testimonials: ProgramTestimonial[];
};

import { programsData } from "./programsData";

type ProgramData = (typeof programsData)[number];

function toProgram(p: ProgramData): Program {
  const meta = p.meta ?? {};
  const card = meta.card ?? {};
  const image = card.image ?? {};
  const badges = (card.badges ?? undefined) as unknown as ProgramCardBadge[] | undefined;
  const enrollment = meta.enrollment ?? {};

  return {
    id: p.slug,
    category: (meta.category ?? "career") as ProgramCategory,
    title: p.title,
    titleTag: p.tagline,
    description: p.description,
    cardSummary: p.description,
    duration: `${p.duration}${p.mode ? ` · ${p.mode}` : ""}`,
    level: p.level,
    tag: card.tag ?? p.level,
    cardImageSrc: image.src ?? "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=960&q=80&auto=format&fit=crop",
    cardImageAlt: image.alt ?? p.title,
    cardBadges: badges,
    cardChips: card.chips ?? undefined,
    nextBatch: enrollment.nextBatch ?? undefined,
    seatsLeft: enrollment.seatsLeft ?? undefined,
    trustSignals: meta.trustSignals ?? undefined,
    paymentLink: enrollment.paymentLink ?? undefined,
    paymentLabel: enrollment.paymentLabel ?? undefined,
    internshipPathway: meta.internshipPathway ?? undefined,
    overview: meta.overview ?? undefined,
    whyProgram: meta.whyProgram ?? undefined,
    featured: Boolean(card.featured),
    featuredRank: card.featuredRank ?? undefined,
    listPrice: p.originalPrice,
    salePrice: p.price,
    learnings: p.learningOutcomes,
    curriculum: p.curriculum.map((m, index) => ({
      module: m.module ?? index + 1,
      duration: m.duration ?? undefined,
      title: m.title,
      bullets: m.bullets ?? m.topics ?? [],
    })),
    tools: p.tools,
    careerOutcomes: p.careerOutcomes.map((o) => {
      const outcome = o as { role: string; salary: string; level?: string; note?: string };
      return {
        role: outcome.role,
        salaryRange: outcome.salary,
        level: outcome.level,
        note: outcome.note,
      };
    }),
    testimonials: meta.testimonials ?? [],
  };
}

export const programs: Program[] = programsData.map(toProgram);

export const categoryLabels: Record<ProgramCategory, string> = {
  career: "Career",
  "skill-based": "Skill-Based",
};

/** Program type label for display (Career vs Skill-Based) — derived from `category`. */
export function getProgramTypeLabel(program: Program): string {
  return categoryLabels[program.category];
}

/** Listing card subtitle: track type + level tag (e.g. "Career Track • Beginner"). */
export function getProgramCardTrackLine(program: Program): string {
  const track = program.category === "career" ? "Career Track" : "Skill Track";
  return `${track} • ${program.tag}`;
}

/** Corner labels that denote program track — shown below the title, not as hero pills. */
const CARD_TRACK_BADGE_LABELS = new Set(["Career Track", "Skill Track"]);

export function getPrimaryCardBadge(cardBadges: ProgramCardBadge[] | undefined): ProgramCardBadge | undefined {
  const list = (cardBadges ?? []).filter((b) => !CARD_TRACK_BADGE_LABELS.has(b.label));
  const gradient = list.find((b) => b.variant === "gradient");
  return gradient ?? list[0];
}

/** Max featured cards on the homepage popular section */
const FEATURED_HOME_LIMIT = 4;

/**
 * Featured programs for the home page teaser — `featured: true` in catalog, ordered by `featuredRank`.
 */
export function getFeaturedProgramsForHome(): Program[] {
  return programs
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
    .slice(0, FEATURED_HOME_LIMIT);
}

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.id === slug);
}

/** Recorded, self-paced catalog — listing cards only (no detail route). */
export type SelfPacedCourse = {
  id: string;
  title: string;
  /** Optional line under the title (e.g. subtitle). */
  titleTag?: string;
  cardSummary: string;
  cardImageSrc: string;
  cardImageAlt?: string;
  /** e.g. "Self-Paced" */
  tag: string;
  /** e.g. "10+ Hours" */
  duration: string;
  /** e.g. "Lifetime Access" */
  access: string;
  /** e.g. "Recorded" */
  type: string;
  listPrice: number;
  salePrice: number;
};

export const selfPacedCourses: SelfPacedCourse[] = [
  {
    id: "sp-cdm-essentials",
    title: "Clinical Data Management Essentials",
    cardSummary: "Replayable walkthroughs of query handling, listings, and DM-ready habits employers recognize.",
    cardImageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=960&q=80&auto=format&fit=crop",
    cardImageAlt: "Clinical data workspace",
    tag: "Self-Paced",
    duration: "12+ Hours",
    access: "Lifetime Access",
    type: "Recorded",
    listPrice: 12999,
    salePrice: 8999,
  },
  {
    id: "sp-crc-site-readiness",
    title: "CRC Site Readiness — Recorded",
    cardSummary: "GCP-aware site workflows you can study on your schedule, with lifetime access to updates.",
    cardImageSrc:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=960&q=80&auto=format&fit=crop",
    cardImageAlt: "Clinical research setting",
    tag: "Self-Paced",
    duration: "10+ Hours",
    access: "Lifetime Access",
    type: "Recorded",
    listPrice: 9999,
    salePrice: 6999,
  },
  {
    id: "sp-medical-coding-core",
    title: "Medical Coding — Core Concepts",
    cardSummary: "Guideline-first coding drills with on-demand playback—build accuracy without fixed class times.",
    cardImageSrc:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=960&q=80&auto=format&fit=crop",
    cardImageAlt: "Medical documentation for coding",
    tag: "Self-Paced",
    duration: "15+ Hours",
    access: "Lifetime Access",
    type: "Recorded",
    listPrice: 14999,
    salePrice: 10999,
  },
  {
    id: "sp-sas-tlf-starter",
    title: "SAS for Clinical Trials — TLF Starter",
    cardSummary: "Table, listing, and figure patterns from real reporting work—pause, rewind, and practice anytime.",
    cardImageSrc:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=960&q=80&auto=format&fit=crop",
    cardImageAlt: "Code and statistical output",
    tag: "Self-Paced",
    duration: "18+ Hours",
    access: "Lifetime Access",
    type: "Recorded",
    listPrice: 16999,
    salePrice: 12499,
  },
];
