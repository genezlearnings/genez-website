import Link from "next/link";
import Image from "next/image";

import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_NAME_SHORT,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_WHATSAPP_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

import { PreFooterCta } from "./PreFooterCta";

const programLinks = [
  { href: "/programs/cdm-job-ready", label: "Clinical Data Management", external: false },
  { href: "/programs/crc-starter", label: "Clinical Research Coordinator", external: false },
  { href: "/programs/medical-coding-pro", label: "Medical Coding", external: false },
  { href: "/programs/sas-clinical-trials", label: "SAS Programming", external: false },
  { href: "/internships", label: "Internship Program", external: false },
] as const;

const companyLinks = [
  { href: "/#why-gene-z", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

/** Section titles (Career Tracks, Company, Contact, Social) */
const footerSectionHeadingClass =
  "text-[13px] font-semibold uppercase tracking-[0.18em] text-white/55";

/** Field labels inside Contact (Email, Phone, WhatsApp) */
const footerFieldLabelClass =
  "text-xs font-semibold uppercase tracking-[0.18em] text-white/45";

const footerLinkClass =
  "inline-flex text-sm leading-snug text-white/80 transition-[color,transform] duration-200 ease-out hover:translate-x-1 hover:text-[var(--primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300/45";

const footerNavLinkClass = `${footerLinkClass} block`;

const socialIconClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-[border-color,box-shadow,background-color,color,transform] duration-300 ease-out hover:scale-110 hover:border-[var(--primary)]/55 hover:bg-[var(--primary)] hover:text-white hover:shadow-[0_16px_50px_rgba(74, 15, 94, 0.35)]";

export function Footer() {
  return (
    <>
      <PreFooterCta />
      <footer className="site-footer relative overflow-hidden bg-transparent">
        <div className="h-px w-full bg-white/[0.06]" aria-hidden />
        <div className="border-t border-white/[0.10]">
          <div className="relative mx-auto max-w-[1200px] px-6 py-14 sm:px-10 lg:px-20 lg:py-16">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              <div className="md:col-span-2 lg:col-span-1">
                <Link href="/" className="inline-flex items-center gap-2.5">
                  <Image
                    src="/genez1.png"
                    alt="GeneZ logo"
                    width={56}
                    height={56}
                    className="h-12 w-12 object-contain brightness-0 invert drop-shadow-[0_0_14px_rgba(74, 15, 94, 0.18)]"
                    priority
                  />
                  <span className="font-display text-lg font-semibold tracking-tight text-white">
                    {SITE_NAME_SHORT}
                    <span className="font-medium text-white/45"> Learnings</span>
                  </span>
                </Link>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
                  Industry-aligned training in Clinical Data Management and life sciences — designed to make you
                  job-ready.
                </p>
              </div>

              <div>
                <h2 className={footerSectionHeadingClass}>Career Tracks</h2>
                <ul className="mt-6 space-y-[0.875rem]">
                  {programLinks.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          className={footerNavLinkClass}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link href={item.href} className={footerNavLinkClass}>
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className={footerSectionHeadingClass}>Company</h2>
                <ul className="mt-6 space-y-[0.875rem]">
                  {companyLinks.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={footerLinkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 lg:col-span-1">
                <h2 className={footerSectionHeadingClass}>Contact</h2>
                <ul className="mt-6 space-y-5 text-sm">
                  <li>
                    <span className={`block ${footerFieldLabelClass}`}>Email</span>
                    <a
                      href={`mailto:${SITE_EMAIL}`}
                      className={`mt-2 inline-block font-medium ${footerLinkClass}`}
                    >
                      {SITE_EMAIL}
                    </a>
                  </li>
                  <li>
                    <span className={`block ${footerFieldLabelClass}`}>Phone</span>
                    <a href={`tel:${SITE_PHONE_TEL}`} className={`mt-2 inline-block ${footerLinkClass}`}>
                      {SITE_PHONE_DISPLAY}
                    </a>
                  </li>
                  <li>
                    <span className={`block ${footerFieldLabelClass}`}>WhatsApp</span>
                    <a
                      href={SITE_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] transition-[transform,color] duration-200 ease-out hover:translate-x-1 hover:text-[#34d399]"
                    >
                      Chat with us
                    </a>
                  </li>
                </ul>

                <h2 className={`mt-9 ${footerSectionHeadingClass}`}>Social</h2>
                <ul
                  className="mt-5 flex flex-row flex-nowrap items-center gap-3"
                  aria-label="Social media"
                >
                  <li>
                    <a
                      href={SOCIAL_LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialIconClass}
                      aria-label="WhatsApp"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialIconClass}
                      aria-label="Instagram"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialIconClass}
                      aria-label="LinkedIn"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialIconClass}
                      aria-label="YouTube"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center gap-2 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <p className="text-center text-sm text-white/45 sm:text-left">
                © 2026 {SITE_NAME}. Built for life science careers in India.
              </p>
              <p className="text-center text-[11px] font-normal leading-snug text-white/[0.55] sm:text-right">
                Designed by{" "}
                <a
                  href="https://torotech.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/[0.55] underline-offset-2 transition-[color] hover:text-white/80 hover:underline"
                >
                  ToroTech
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

