import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, PhoneCall, Sparkles } from "lucide-react";

import { ContactForm } from "@/components/contact";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_WHATSAPP_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE_NAME}`,
  description: `Talk to ${SITE_NAME} for program guidance, batch details, and enrollment support.`,
};

const quickActions = [
  {
    title: "WhatsApp support",
    copy: "Fastest way to get program guidance and batch updates.",
    href: SITE_WHATSAPP_URL,
    label: "Chat now",
    icon: MessageCircle,
    accent: "from-[#24d366] to-[#0ea75a]",
  },
  {
    title: "Call an advisor",
    copy: "Speak directly with our team for immediate clarity.",
    href: `tel:${SITE_PHONE_TEL}`,
    label: SITE_PHONE_DISPLAY,
    icon: PhoneCall,
    accent: "from-[var(--primary)] to-[var(--primary-hover)]",
  },
  {
    title: "Email us",
    copy: "Share your questions and we will follow up with the right next step.",
    href: `mailto:${SITE_EMAIL}`,
    label: SITE_EMAIL,
    icon: Mail,
    accent: "from-[#1A0B2A] to-[#3A1454]",
  },
];

const trustPoints = [
  "Beginner-friendly guidance for life sciences careers",
  "Advice on training, internships, and placement support",
  "English and Tamil support for smoother onboarding",
];

const details = [
  {
    label: "Response window",
    value: "Usually within a few working hours",
    icon: Clock3,
  },
  {
    label: "Support language",
    value: "English and Tamil",
    icon: Sparkles,
  },
  {
    label: "Location",
    value: "India-based remote guidance",
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden bg-[#f7f1f8]">
        <section className="relative isolate border-b border-black/5 bg-[linear-gradient(160deg,#120714_0%,#1A0B2A_44%,#3A1454_100%)] text-white">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_58%)]" />
            <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.26),transparent_70%)] blur-3xl" />
            <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(74, 15, 94, 0.42),transparent_72%)] blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
            <div className="flex flex-col justify-center">
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80 backdrop-blur">
                Contact GeneZ
              </span>

              <h1 className="mt-6 max-w-2xl text-balance font-display text-[clamp(38px,6vw,68px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
                Career guidance that feels clear, personal, and fast.
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/72 sm:text-lg">
                Whether you are exploring Clinical Data Management, Medical Coding, or SAS, we can help you choose the
                right path and next batch with confidence.
              </p>

              <ul className="mt-8 grid gap-3 sm:max-w-xl">
                {trustPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/84 backdrop-blur"
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#d8b4fe]" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {details.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-white/10 bg-white/7 p-4 backdrop-blur-xl"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#f1d7ff]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-white/82">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pt-4">
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="relative py-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute left-1/2 top-0 h-56 w-[min(820px,100%)] -translate-x-1/2 bg-[radial-gradient(circle_at_top,rgba(74, 15, 94, 0.12),transparent_70%)]" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">Quick ways to reach us</p>
                <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
                  Pick the channel that fits your pace
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-[#667085] sm:text-base">
                Want instant replies, a direct call, or a written follow-up? We kept the contact flow flexible.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {quickActions.map(({ title, copy, href, label, icon: Icon, accent }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group relative overflow-hidden rounded-[28px] border border-[#eadff0] bg-white p-6 shadow-[0_20px_60px_rgba(26,11,42,0.08)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`}
                    aria-hidden
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#faf5fc] text-[var(--primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#111827]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#667085]">{copy}</p>
                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                    {label}
                    <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

