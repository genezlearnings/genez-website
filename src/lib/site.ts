const WHATSAPP_NUMBER = "919994481981";

/** Display name — use in titles, headings, and UI copy. */
export const SITE_NAME = "GeneZ Learnings";
export const SITE_NAME_SHORT = "GeneZ";

/** Replace with your permanent Discord invite link. */
export const DISCORD_INVITE_URL = "https://discord.gg/genez-learnings";

/** Footer & social — update with your real channels. */
export const SITE_EMAIL = "hello@genezlearnings.com";
export const SITE_PHONE_DISPLAY = "+91 9994481981";
/** E.164-style for tel: links (match your real number). */
export const SITE_PHONE_TEL = "+919994481981";
export const SITE_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const SOCIAL_LINKS = {
  whatsapp: SITE_WHATSAPP_URL,
  discord: DISCORD_INVITE_URL,
  instagram: "https://www.instagram.com/genez_learnings?igsh=NncxaTk4c2tiZjNo",
  linkedin: "https://www.linkedin.com/company/gene-z-learnings/",
  youtube: "https://www.youtube.com/@GeneZLearnings-23",
} as const;

export function whatsappInquiry(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function razorpayPaymentLinkWithCourse(paymentLink: string, courseName: string) {
  const url = new URL(paymentLink);
  url.searchParams.set("notes[course]", courseName);
  return url.toString();
}

export const defaultWhatsappUrl = whatsappInquiry(
  "Hi, I'm interested in GeneZ Learnings CDM program",
);

/** Formspree endpoints for program enrollment submissions (keyed by program title). */
export const FORMSPREE_ENROLLMENT_BY_PROGRAM: Record<string, string> = {
  "Clinical Data Management": "https://formspree.io/f/xgoqdgzk",
  "Clinical Research & Clinical Data Management": "https://formspree.io/f/xgoqdgzk",
  "Clinical Research Coordinator": "https://formspree.io/f/mojbrgle",
  "Medical Coding": "https://formspree.io/f/xzdwwrjp",
  /** Temporary shared inbox until a dedicated Applied Genomics & Bioinformatics Formspree form is created. */
  "Applied Genomics & Bioinformatics": "https://formspree.io/f/xzdwwrjp",
  "SAS for Clinical Trials": "https://formspree.io/f/mojbbdkv",
};

export function getFormspreeEnrollmentEndpoint(courseName: string): string | undefined {
  return FORMSPREE_ENROLLMENT_BY_PROGRAM[courseName];
}

/** Formspree endpoint for the Contact page enquiry form. */
export const FORMSPREE_CONTACT_URL = "https://formspree.io/f/xqejnrbr";
