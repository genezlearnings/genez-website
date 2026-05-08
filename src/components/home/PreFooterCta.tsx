import Link from "next/link";

import { defaultWhatsappUrl } from "@/lib/site";
import { PremiumLink } from "@/components/ui";

const ctaButtonRow =
  "mt-10 flex flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:gap-4";

const secondaryCtaClass =
  "inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full border border-white/20 bg-white/[0.08] px-8 text-base font-semibold text-white shadow-none transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9d5ff]/60 sm:w-auto";

export function PreFooterCta() {
  return (
    <section
      id="join"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="pre-footer-cta-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-[-22%] h-[min(420px,55vw)] w-[min(720px,120%)] -translate-x-1/2 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(74, 15, 94, 0.22),rgba(74,29,82,0.12)_45%,transparent_70%)] blur-3xl" />
        <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(192,132,252,0.18),transparent_68%)] blur-[56px]" />
        <div className="absolute -right-10 bottom-[-10%] h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(233,213,255,0.14),transparent_65%)] blur-[64px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          id="syllabus"
          className="mx-auto max-w-3xl rounded-3xl border border-[rgba(74, 15, 94, 0.18)] bg-[linear-gradient(135deg,#1A0B2A_0%,#2A1240_58%,#3A1454_100%)] px-8 py-14 text-center shadow-[0_18px_50px_rgba(0,0,0,0.24)] sm:px-12 sm:py-16"
        >
          <h2
            id="pre-footer-cta-heading"
            className="font-display text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Not sure which path is right for you?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-base text-white/75 sm:mt-5 sm:text-lg">
            Talk to our team and get clarity on the right career path in life sciences.
          </p>
          <div className={ctaButtonRow}>
            <PremiumLink
              href={defaultWhatsappUrl}
              variant="whatsapp"
              external
              className="min-h-12 w-full max-w-xs gap-2 sm:w-auto"
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </PremiumLink>
            <Link href="/programs" className={secondaryCtaClass}>
              Explore Programs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

