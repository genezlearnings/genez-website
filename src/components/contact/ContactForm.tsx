"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, LoaderCircle, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

import {
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_WHATSAPP_URL,
  whatsappInquiry,
} from "@/lib/site";

const PROGRAM_MAP: Record<string, string> = {
  cdm: "Clinical Data Management",
  cr: "Clinical Research",
  mc: "Medical Coding",
  sas: "SAS for Clinical Research",
};

const PROFILE_OPTIONS = ["Student", "Graduate", "Working Professional", "Career Switcher"] as const;
const EXPERIENCE_OPTIONS = ["Just exploring", "Beginner", "Some exposure", "Ready to enroll"] as const;
const LANGUAGE_OPTIONS = ["English", "Tamil", "English + Tamil"] as const;

function buildInquiryMessage(fields: {
  name: string;
  phone: string;
  email: string;
  profile: string;
  experience: string;
  language: string;
  program: string;
  goals: string;
}) {
  const lines = [
    "Hi GeneZ Learnings, I would like career guidance.",
    "",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Email: ${fields.email}`,
    `Profile: ${fields.profile}`,
    `Experience: ${fields.experience}`,
    `Preferred language: ${fields.language}`,
    `Program interest: ${PROGRAM_MAP[fields.program] ?? fields.program}`,
  ];

  if (fields.goals.trim()) {
    lines.push(`Goals: ${fields.goals.trim()}`);
  }

  return lines.join("\n");
}

type ChipGroupProps = {
  label: string;
  options: readonly string[];
  selected: string;
  onChange: (value: string) => void;
};

function ChipGroup({ label, options, selected, onChange }: ChipGroupProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-[#1f2937]">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const active = selected === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={[
                "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                active
                  ? "border-transparent bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] text-white shadow-[0_14px_30px_rgba(58,20,84,0.18)]"
                  : "border-[#e5d7ea] bg-white text-[#5b5562] hover:border-[#c9add3] hover:text-[#1f2937]",
              ].join(" ")}
              aria-pressed={active}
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
  const [language, setLanguage] = useState<(typeof LANGUAGE_OPTIONS)[number]>("English + Tamil");
  const [program, setProgram] = useState(initialProgram);
  const [goals, setGoals] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Validate required fields
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone.trim()) || phone.trim().length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      // Submit to API
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          userType: profile,
          level: experience,
          language: language,
          program: PROGRAM_MAP[program] || program,
          message: goals.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitSuccess(true);
        setSubmitted(true);
        
        // Optional: Trigger WhatsApp redirect after 1.5 seconds
        setTimeout(() => {
          const message = `Hi GeneZ, I just submitted a request for guidance. My name is ${name.trim()}.`;
          const whatsappUrl = whatsappInquiry(message);
          
          if (typeof window !== "undefined") {
            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
          }
        }, 1500);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSubmit = async () => {
    // Validation
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    // Show loading state
    await new Promise(resolve => setTimeout(resolve, 500));

    // Construct WhatsApp message with all form data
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

    // Encode message for URL
    const encodedText = encodeURIComponent(text);
    
    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/919994481981?text=${encodedText}`;

    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    // Don't clear form - keep data for user
    setIsSubmitting(false);
  };

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/95 p-6 shadow-[0_24px_80px_rgba(26,11,42,0.12)] backdrop-blur-xl sm:p-8"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(74, 15, 94, 0.16),transparent_68%)]"
        aria-hidden
      />

      <div className="relative">
        <div className="flex flex-col gap-3 border-b border-[#efe6f3] pb-6">
          <span className="inline-flex w-fit items-center rounded-full border border-[#ead7f1] bg-[#faf6fc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">
            Talk to an advisor
          </span>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-[32px]">
            Tell us where you want to go next
          </h2>
          <p className="max-w-xl text-sm leading-6 text-[#667085] sm:text-[15px]">
            Share a few details and we will prepare the right program recommendation, next batch guidance, and fee
            clarity for you.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              className="space-y-6 py-8"
            >
              <div className="rounded-[28px] border border-[#d7f0df] bg-[linear-gradient(180deg,#f4fff7_0%,#effcf3_100%)] p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-[#22c55e]/12 p-3 text-[#16a34a]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-[#14532d]">{submitSuccess ? "Thanks! Our advisor will contact you shortly." : "Your enquiry is ready"}</h3>
                    <p className="text-sm leading-6 text-[#3f5f49]">
                      {submitSuccess 
                        ? "We've received your request and will get back to you soon."
                        : "We opened WhatsApp with your details so you can send it in one tap. If it did not open, use the quick actions below."
                      }
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={SITE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,211,102,0.22)] transition-transform duration-200 hover:-translate-y-px"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp chat
                </a>
                <a
                  href={`tel:${SITE_PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#e8dced] bg-white px-5 py-4 text-sm font-semibold text-[#1f2937] transition-colors duration-200 hover:border-[#cfb6d8]"
                >
                  <Phone className="h-4 w-4 text-[var(--primary)]" />
                  Call {SITE_PHONE_DISPLAY}
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              onSubmit={handleSubmit}
              className="space-y-6 pt-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-[#1f2937]">Full name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-[#e8dced] bg-[#fcfbfd] px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-[#1f2937]">Phone number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-2xl border border-[#e8dced] bg-[#fcfbfd] px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#1f2937]">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[#e8dced] bg-[#fcfbfd] px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
                />
              </label>

              <ChipGroup label="Who are you?" options={PROFILE_OPTIONS} selected={profile} onChange={setProfile} />
              <ChipGroup
                label="Current level"
                options={EXPERIENCE_OPTIONS}
                selected={experience}
                onChange={setExperience}
              />
              <ChipGroup
                label="Preferred support language"
                options={LANGUAGE_OPTIONS}
                selected={language}
                onChange={setLanguage}
              />

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#1f2937]">Program you want help with</span>
                <select
                  value={program}
                  onChange={(event) => setProgram(event.target.value)}
                  className="w-full rounded-2xl border border-[#e8dced] bg-[#fcfbfd] px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
                >
                  {Object.entries(PROGRAM_MAP).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#1f2937]">Anything you want us to know?</span>
                <textarea
                  value={goals}
                  onChange={(event) => setGoals(event.target.value)}
                  placeholder="Tell us about your background, goals, or questions."
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-[#e8dced] bg-[#fcfbfd] px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
                />
              </label>

              <AnimatePresence>
                {error ? (
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    className="rounded-2xl border border-[#f7d7d7] bg-[#fff5f5] px-4 py-3 text-sm text-[#b42318]"
                  >
                    {error}
                  </motion.p>
                ) : null}
              </AnimatePresence>

              <div className="flex flex-col gap-4 border-t border-[#efe6f3] pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#4a0f5e] px-5 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-70 min-h-[48px] w-full"
                >
                  {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                  {isSubmitting ? "Submitting..." : "Get Guidance"}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#e8dced] bg-white px-5 py-4 text-sm font-semibold text-[var(--primary)] shadow-sm transition-all duration-200 hover:border-[#cfb6d8] hover:bg-[#faf6fc] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4 text-[#25D366]" />}
                  {isSubmitting ? "Opening WhatsApp..." : "Continue on WhatsApp"}
                  {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
                </button>

                <p className="text-center text-xs leading-5 text-[#667085]">
                  Prefer a direct call? Reach us at{" "}
                  <a href={`tel:${SITE_PHONE_TEL}`} className="font-semibold text-[var(--primary)]">
                    {SITE_PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

