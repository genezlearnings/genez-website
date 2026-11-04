"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, LoaderCircle, MessageCircle } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { formatInr } from "@/lib/format";
import {
  getFormspreeEnrollmentEndpoint,
  razorpayPaymentLinkWithCourse,
  whatsappInquiry,
} from "@/lib/site";

type EnrollmentFormProps = {
  price: number;
  originalPrice: number;
  courseName: string;
  /** Stable course slug stored with the submission (e.g. genome-analyst). */
  courseId?: string;
  paymentLink?: string;
};

type Category =
  | "Student (UG - 1st/2nd Year)"
  | "Student (Final Year)"
  | "Graduate (Fresher)"
  | "Graduate (With Gap)"
  | "Working Professional (Non-Life Science)"
  | "Working Professional (Life Science)"
  | "Career Switcher"
  | "Other";

type Qualification =
  | "BSc (Life Sciences)"
  | "MSc (Life Sciences)"
  | "BPharm"
  | "MPharm"
  | "PharmD"
  | "BDS / MDS"
  | "MBBS / BAMS / BHMS"
  | "B.Tech (Biotech / Bioinformatics / Biomedical)"
  | "M.Tech (Biotech / Bioinformatics / Biomedical)"
  | "Biotechnology / Biochemistry"
  | "Nursing / Allied Health Sciences"
  | "Diploma (Life Sciences / Pharmacy)"
  | "Other";

const qualificationOptions: Qualification[] = [
  "BSc (Life Sciences)",
  "MSc (Life Sciences)",
  "BPharm",
  "MPharm",
  "PharmD",
  "BDS / MDS",
  "MBBS / BAMS / BHMS",
  "B.Tech (Biotech / Bioinformatics / Biomedical)",
  "M.Tech (Biotech / Bioinformatics / Biomedical)",
  "Biotechnology / Biochemistry",
  "Nursing / Allied Health Sciences",
  "Diploma (Life Sciences / Pharmacy)",
  "Other",
];

const categoryOptions: Category[] = [
  "Student (UG - 1st/2nd Year)",
  "Student (Final Year)",
  "Graduate (Fresher)",
  "Graduate (With Gap)",
  "Working Professional (Non-Life Science)",
  "Working Professional (Life Science)",
  "Career Switcher",
  "Other",
];

function buildRegistrationMessage(
  courseName: string,
  price: number,
  fields: {
    name: string;
    phone: string;
    email: string;
    qualification: string;
    category: string;
    yearOfPassing: string;
  },
) {
  return [
    `Hi, I'd like to enroll in ${courseName}.`,
    `Course fee: ${formatInr(price)}.`,
    "",
    `Full Name: ${fields.name}`,
    `Phone Number: ${fields.phone}`,
    `Email Address: ${fields.email}`,
    `Educational Qualification: ${fields.qualification}`,
    `Category: ${fields.category}`,
    `Year of Passing: ${fields.yearOfPassing}`,
  ].join("\n");
}

function getYearValidationMessage(category: string, yearOfPassing: string, currentYear: number) {
  if (!category || !yearOfPassing) return "";

  const year = Number(yearOfPassing);
  if (!Number.isFinite(year)) return "Please select a valid year.";

  if (category.includes("Student") && year <= currentYear) {
    return "Students can only select a future year.";
  }

  if (!category.includes("Student") && year >= currentYear) {
    return "Please select a past year.";
  }

  return "";
}

export function EnrollmentForm({
  price,
  originalPrice,
  courseName,
  courseId,
  paymentLink,
}: EnrollmentFormProps) {
  const reduce = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const years = useMemo(() => Array.from({ length: 13 }, (_, index) => String(currentYear - 6 + index)), [currentYear]);
  const primaryCtaLabel = courseId === "genome-analyst" ? "Register Now" : "Enroll Now";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState<Qualification | "">("");
  const [category, setCategory] = useState<Category | "">("");
  const [yearOfPassing, setYearOfPassing] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const paymentHref = useMemo(() => {
    const link = paymentLink?.trim();
    return link ? razorpayPaymentLinkWithCourse(link, courseName) : undefined;
  }, [courseName, paymentLink]);

  const formspreeEndpoint = getFormspreeEnrollmentEndpoint(courseName);
  const usesFormspree = Boolean(formspreeEndpoint);

  const yearValidationMessage = getYearValidationMessage(category, yearOfPassing, currentYear);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !phone.trim() || !email.trim() || !qualification || !category || !yearOfPassing) {
      setError("Please complete all required fields.");
      return;
    }

    if (yearValidationMessage) {
      setError(yearValidationMessage);
      return;
    }

    if (!usesFormspree && !paymentHref) {
      setError(`Add the ${courseName} Razorpay link to enable enrollment.`);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            category,
            qualification,
            yearOfPassing,
            course: courseName,
            courseId: courseId ?? courseName,
          }),
        });

        if (!response.ok) {
          throw new Error("Formspree submission failed");
        }
      }

      if (paymentHref && typeof window !== "undefined") {
        window.open(paymentHref, "_blank", "noopener,noreferrer");
      }

      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const whatsappHref = whatsappInquiry(
    buildRegistrationMessage(courseName, price, {
      name: name.trim() || "Not provided",
      phone: phone.trim() || "Not provided",
      email: email.trim() || "Not provided",
      qualification: qualification || "Not provided",
      category: category || "Not provided",
      yearOfPassing: yearOfPassing || "Not provided",
    }),
  );

  return (
    <div id="enrollment-form" className="scroll-mt-24 rounded-xl border border-gray-200 bg-white p-6 shadow-md lg:min-w-[360px]">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Enrollment form</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight text-[#111827]">{formatInr(price)}</span>
        {originalPrice > price && (
          <span className="text-base text-[#98a2b3] line-through">{formatInr(originalPrice)}</span>
        )}
      </div>
      <p className="mt-1 text-sm font-medium text-[var(--primary)]">
        {originalPrice > price ? "Launch Cohort Pricing" : "Course fee"}
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            className="mt-5 rounded-xl border border-[#d7f0df] bg-[#f6fff8] p-4"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#dcfce7] p-2 text-[#15803d]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#14532d]">
                  {usesFormspree && !paymentHref
                    ? "Enrollment request received"
                    : paymentHref
                      ? "Enrollment link opened"
                      : "Enrollment request received"}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#3f5f49]">
                  {usesFormspree && !paymentHref
                    ? "Our team will review your details and contact you shortly with next steps."
                    : paymentHref
                      ? "Complete your Razorpay payment, then use WhatsApp below if you want help from the team."
                      : "Our team will contact you shortly with next steps."}
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:text-[var(--primary-hover)]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Full Name <span className="text-[#b42318]">*</span>
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Phone Number <span className="text-[#b42318]">*</span>
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Email Address <span className="text-[#b42318]">*</span>
              </span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Category <span className="text-[#b42318]">*</span>
              </span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value as Category | "")}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              >
                <option value="">Select category</option>
                {categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Educational Qualification <span className="text-[#b42318]">*</span>
              </span>
              <select
                value={qualification}
                onChange={(event) => setQualification(event.target.value as Qualification | "")}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              >
                <option value="">Select qualification</option>
                {qualificationOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Year of Passing <span className="text-[#b42318]">*</span>
              </span>
              <select
                value={yearOfPassing}
                onChange={(event) => setYearOfPassing(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#111827] outline-none transition-colors focus:border-[var(--primary)]"
              >
                <option value="">Select year</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>

            <AnimatePresence>
              {yearValidationMessage ? (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -4 }}
                  className="rounded-xl border border-[#fecdca] bg-[#fff6f5] px-4 py-3 text-xs text-[#b42318]"
                >
                  {yearValidationMessage}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {error ? (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -4 }}
                  className="rounded-xl border border-[#fecdca] bg-[#fff6f5] px-4 py-3 text-xs text-[#b42318]"
                >
                  {error}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : null}
              {isSubmitting
                ? usesFormspree
                  ? "Submitting..."
                  : "Opening payment..."
                : `${primaryCtaLabel} - ${formatInr(price)}`}
              {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:text-[var(--primary-hover)]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

