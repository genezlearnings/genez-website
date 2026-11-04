"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, LoaderCircle, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

import { CustomSelect } from "@/components/ui";

import {
  FORMSPREE_CONTACT_URL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_WHATSAPP_URL,
  whatsappInquiry,
} from "@/lib/site";

const PROGRAM_MAP: Record<string, string> = {
  cdm: "Clinical Research & Clinical Data Management",
  ga: "Applied Genomics & Bioinformatics",
  mc: "Medical Coding",
};

const PROGRAM_OPTIONS = Object.entries(PROGRAM_MAP).map(([value, label]) => ({
  value,
  label,
}));

const PROFILE_OPTIONS = ["Student", "Graduate", "Working Professional", "Career Switcher"] as const;
const EXPERIENCE_OPTIONS = ["Just exploring", "Beginner", "Some exposure", "Ready to enroll"] as const;
const LANGUAGE_OPTIONS = [
  { value: "Tamil", label: "Tamil" },
  { value: "Telugu", label: "Telugu" },
  { value: "Kannada", label: "Kannada" },
  { value: "Malayalam", label: "Malayalam" },
  { value: "Hindi", label: "Hindi" },
] as const;

type ChipGroupProps<T extends string> = {
  groupId: string;
  label: string;
  options: readonly T[];
  value: T;
  onSelect: (value: T) => void;
  /** Desktop grid column count for this option group. */
  columns: 3 | 4;
};

function ChipGroup<T extends string>({
  groupId,
  label,
  options,
  value,
  onSelect,
  columns,
}: ChipGroupProps<T>) {
  return (
    <fieldset className="contact-form-fieldset" data-chip-group={groupId}>
      <legend className="contact-form-label" id={`${groupId}-legend`}>
        {label}
      </legend>
      <div
        className="contact-form-chips"
        data-columns={columns}
        role="radiogroup"
        aria-labelledby={`${groupId}-legend`}
      >
        {options.map((option) => {
          const isSelected = value === option;
          return (
            <button
              key={`${groupId}-${option}`}
              type="button"
              role="radio"
              value={option}
              aria-checked={isSelected}
              data-selected={isSelected ? "true" : "false"}
              className="contact-form-chip"
              onClick={() => onSelect(option)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function ContactForm() {
  const reduce = useReducedMotion();
  const searchParams = useSearchParams();
  const initialProgram = searchParams?.get("program") ?? "cdm";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<(typeof PROFILE_OPTIONS)[number]>("Student");
  const [experience, setExperience] = useState<(typeof EXPERIENCE_OPTIONS)[number]>("Just exploring");
  const [language, setLanguage] = useState("");
  const [program, setProgram] = useState(initialProgram);
  const [goals, setGoals] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone.trim()) || phone.trim().length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_CONTACT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          userType: profile,
          level: experience,
          language,
          program: PROGRAM_MAP[program] || program,
          message: goals.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Formspree submission failed");
      }

      setSubmitSuccess(true);
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSubmit = async () => {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const text = `
Hi GeneZ,

I'm looking for career guidance.

Name: ${name}
Phone: ${phone}
Email: ${email}
User Type: ${profile}
Level: ${experience}
Preferred Language: ${language}
Program: ${PROGRAM_MAP[program] || program}

Message:
${goals || "N/A"}
`.trim();

    const whatsappUrl = whatsappInquiry(text);
    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
    setIsSubmitting(false);
  };

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="contact-form-card"
    >
      <div className="contact-form-card__header">
        <span className="contact-form-eyebrow">Talk to an advisor</span>
        <h2 className="contact-form-title">Tell us where you want to go next</h2>
        <p className="contact-form-lead">
          Share a few details and we will prepare the right program recommendation and next-batch guidance.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            className="contact-form-success"
          >
            <div className="contact-form-success-banner">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#22c55e]/12 p-2.5 text-[#16a34a]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-[#14532d]">
                    {submitSuccess ? "Thanks! Our advisor will contact you shortly." : "Your enquiry is ready"}
                  </h3>
                  <p className="text-sm leading-6 text-[#3f5f49]">
                    {submitSuccess
                      ? "We've received your request and will get back to you soon."
                      : "We opened WhatsApp with your details. If it did not open, use the actions below."}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <a href={SITE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-form-cta-whatsapp">
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp chat
              </a>
              <a href={`tel:${SITE_PHONE_TEL}`} className="contact-form-cta-secondary">
                <Phone className="h-4 w-4 text-[var(--primary)]" />
                Call {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="contact-form-body"
          >
            <div className="contact-form-grid-2">
              <label className="contact-form-field">
                <span className="contact-form-label">Full name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="contact-form-input"
                />
              </label>
              <label className="contact-form-field">
                <span className="contact-form-label">Phone number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9994481981"
                  className="contact-form-input"
                />
              </label>
            </div>

            <label className="contact-form-field">
              <span className="contact-form-label">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="contact-form-input"
              />
            </label>

            <ChipGroup
              groupId="contact-profile"
              label="Who are you?"
              options={PROFILE_OPTIONS}
              value={profile}
              onSelect={setProfile}
              columns={4}
            />
            <ChipGroup
              groupId="contact-experience"
              label="Current level"
              options={EXPERIENCE_OPTIONS}
              value={experience}
              onSelect={setExperience}
              columns={4}
            />

            <CustomSelect
              id="contact-language"
              label="Preferred Support Language"
              value={language}
              onChange={setLanguage}
              options={LANGUAGE_OPTIONS}
              placeholder="Select your preferred language"
              className="contact-form-field"
            />

            <CustomSelect
              id="contact-program"
              label="Program you want help with"
              value={program}
              onChange={setProgram}
              options={PROGRAM_OPTIONS}
              className="contact-form-field"
            />

            <label className="contact-form-field">
              <span className="contact-form-label">Anything you want us to know?</span>
              <textarea
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Background, goals, or questions (optional)"
                rows={3}
                className="contact-form-input contact-form-textarea"
              />
            </label>

            <AnimatePresence>
              {error ? (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -4 }}
                  className="contact-form-error"
                >
                  {error}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="contact-form-actions">
              <button type="submit" disabled={isSubmitting} className="contact-form-cta-primary">
                {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                {isSubmitting ? "Submitting..." : "Get Guidance"}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                disabled={isSubmitting}
                className="contact-form-cta-whatsapp-outline"
              >
                {isSubmitting ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                )}
                {isSubmitting ? "Opening WhatsApp..." : "Continue on WhatsApp"}
                {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
              </button>

              <p className="contact-form-footnote">
                Prefer a direct call?{" "}
                <a href={`tel:${SITE_PHONE_TEL}`} className="font-semibold text-[var(--primary)]">
                  {SITE_PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
