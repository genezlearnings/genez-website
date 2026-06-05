import React, { Suspense } from "react";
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
    copy: "Program guidance & batch updates, fast.",
    href: SITE_WHATSAPP_URL,
    label: "Chat now",
    icon: MessageCircle,
    accent: "from-[#24d366] to-[#0ea75a]",
  },
  {
    title: "Call an advisor",
    copy: "Direct line when you prefer a voice call.",
    href: `tel:${SITE_PHONE_TEL}`,
    label: SITE_PHONE_DISPLAY,
    icon: PhoneCall,
    accent: "from-[var(--primary)] to-[var(--primary-hover)]",
  },
  {
    title: "Email us",
    copy: "Brief questions — we'll reply by email.",
    href: `mailto:${SITE_EMAIL}`,
    label: SITE_EMAIL,
    icon: Mail,
    accent: "from-[#1A0B2A] to-[#3A1454]",
  },
];

const trustPoints = [
  "Purpose-built newcomer guidance",
  "Internship-aware placement support",
  "Onboarding in English & Tamil",
];

const details = [
  {
    label: "Response window",
    value: "Replies within working hours",
    icon: Clock3,
  },
  {
    label: "Support language",
    value: "English & Tamil",
    icon: Sparkles,
  },
  {
    label: "Location",
    value: "Remote guidance from India",
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="contact-page overflow-hidden">
        <section className="contact-hero relative isolate text-white">
          <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-10 lg:px-8 lg:py-14">
            <div className="flex flex-col justify-center lg:pr-4">
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                Contact GeneZ
              </span>

              <h1 className="mt-5 max-w-xl text-balance font-sans text-[clamp(32px,5vw,56px)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
                Career guidance
                <br />
                made simple.
              </h1>

              <p className="mt-4 max-w-lg text-pretty text-[15px] leading-7 text-white/72 sm:text-base">
                Get clarity on CDM, SAS, Medical Coding, and more.
              </p>

              <ul className="contact-hero-feature-list mt-6 grid gap-2 sm:max-w-lg">
                {trustPoints.map((point) => (
                  <li key={point} className="contact-hero-feature-pill">
                    <span className="contact-hero-feature-pill__dot" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="contact-hero-info-grid mt-7 grid gap-3 sm:grid-cols-3">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="contact-hero-info-card">
                    <div className="contact-hero-info-card__icon" aria-hidden>
                      <Icon className="contact-hero-info-card__icon-svg" strokeWidth={1.75} />
                    </div>
                    <p className="contact-hero-info-card__label">{label}</p>
                    <p className="contact-hero-info-card__value">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex w-full justify-center lg:justify-end">
              <Suspense
                fallback={
                  <div className="contact-form-card contact-form-card--loading">Loading contact form…</div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>

        <section className="contact-quick-actions relative">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="contact-quick-actions-glow" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="contact-quick-actions-header">
              <div className="max-w-2xl">
                <p className="contact-quick-eyebrow">Quick ways to reach us</p>
                <h2 className="contact-quick-title">Pick the channel that fits your pace</h2>
              </div>
              <p className="contact-quick-lead">
                WhatsApp, call, or email — pick what suits you.
              </p>
            </div>

            <div className="contact-quick-grid">
              {quickActions.map(({ title, copy, href, label, icon: Icon, accent }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="contact-quick-card group"
                >
                  <div className={`contact-quick-card-accent bg-gradient-to-r ${accent}`} aria-hidden />
                  <div className="contact-quick-card-icon">
                    <Icon className="h-[1.125rem] w-[1.125rem]" />
                  </div>
                  <h3 className="contact-quick-card-title">{title}</h3>
                  <p className="contact-quick-card-copy">{copy}</p>
                  <span className="contact-quick-card-cta">
                    {label}
                    <span className="contact-quick-card-arrow" aria-hidden>
                      →
                    </span>
                  </span>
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

