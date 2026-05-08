const WHATSAPP_NUMBER = "919876543210";

/** Display name — use in titles, headings, and UI copy. */
export const SITE_NAME = "GeneZ Learnings";
export const SITE_NAME_SHORT = "GeneZ";

/** Replace with your permanent Discord invite link. */
export const DISCORD_INVITE_URL = "https://discord.gg/genez-learnings";

/** Footer & social — update with your real channels. */
export const SITE_EMAIL = "hello@genezlearnings.com";
export const SITE_PHONE_DISPLAY = "+91 98765 43210";
/** E.164-style for tel: links (match your real number). */
export const SITE_PHONE_TEL = "+919876543210";
export const SITE_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const SOCIAL_LINKS = {
  whatsapp: SITE_WHATSAPP_URL,
  discord: DISCORD_INVITE_URL,
  instagram: "https://www.instagram.com/genezlearnings/",
  linkedin: "https://www.linkedin.com/company/genez-learnings",
  youtube: "https://www.youtube.com/@genezlearnings",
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
