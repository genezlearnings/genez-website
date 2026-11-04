import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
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
      <main className="contact-page overflow-x-hidden">
        {/*
          Mobile DOM order: intro → benefits → image → form → info cards
          Desktop: hero (copy | image) then panel (form | info cards)
          Spacing/typography aligned with homepage .hero-shell / .hero-title
        */}
        <section className="contact-hero" aria-label="Contact hero">
          <div className="contact-hero-shell">
            <div className="contact-hero-intro">
              <div className="contact-hero-eyebrow-wrap">
                <span className="contact-hero-eyebrow font-sans font-semibold uppercase">
                  Contact GeneZ
                </span>
              </div>

              <h1 className="contact-hero-title font-sans font-extrabold">
                Career guidance
                <br />
                made simple.
              </h1>

              <p className="contact-hero-lede font-sans font-normal">
                Get clarity on CDM, Medical Coding, Applied Genomics &amp; Bioinformatics, and more.
              </p>

              <ul className="contact-hero-feature-list">
                {trustPoints.map((point) => (
                  <li key={point} className="contact-hero-feature-pill">
                    <span className="contact-hero-feature-pill__dot" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-hero-media">
              <div className="contact-hero-media__frame">
                <Image
                  src="/contaact_header.png"
                  alt="GeneZ Learnings career guidance and advisory support"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 56vw, 640px"
                  className="contact-hero-media__image"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="contact-panel" aria-label="Talk to an advisor">
          <div className="contact-panel-shell">
            <div className="contact-panel-form">
              <Suspense
                fallback={
                  <div className="contact-form-card contact-form-card--loading">Loading contact form…</div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <aside className="contact-panel-info" aria-label="Contact details">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="contact-info-card">
                  <div className="contact-info-card__icon" aria-hidden>
                    <Icon className="contact-info-card__icon-svg" strokeWidth={1.75} />
                  </div>
                  <div className="contact-info-card__copy">
                    <p className="contact-info-card__label">{label}</p>
                    <p className="contact-info-card__value">{value}</p>
                  </div>
                </div>
              ))}
            </aside>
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
