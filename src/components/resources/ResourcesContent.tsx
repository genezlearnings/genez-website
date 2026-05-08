import Link from "next/link";

import { freeGuides, miniVideos } from "@/data/resources";
import { SITE_NAME_SHORT, whatsappInquiry } from "@/lib/site";

const cardShell = "border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]";

const accentStyles = {
  violet: cardShell,
  emerald: cardShell,
  amber: cardShell,
  sky: cardShell,
} as const;

function guideDownloadHref(title: string) {
  return whatsappInquiry(
    `Hi, I'd like the free PDF guide: "${title}". My email: [please add].`,
  );
}

function videoRequestHref(title: string) {
  return whatsappInquiry(`Hi, please send me the link to the free mini video: "${title}".`);
}

export function ResourcesContent() {
  return (
    <div className="section-surface min-h-screen">
      <section className="border-b border-[rgba(0,0,0,0.06)] bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-[#6b7280]" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-[var(--primary)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#1a1a1a]">Resources</span>
          </nav>
          <p className="mt-8 inline-flex rounded-full border border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] px-4 py-1.5 text-xs font-semibold uppercase tracking-[2px] text-[var(--primary)]">
            Free learning hub
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.25rem] font-semibold leading-[1.2] tracking-[-0.5px] text-[#1a1a1a] sm:text-[2.5rem]">
            Resource hub
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[#6b7280]">
            Guides, starters, and bite-sized videos — built for beginners entering clinical research &amp; CDM. Grab a
            PDF or request a video link on WhatsApp (we’ll wire this to your CRM later if you want).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#guides"
              className="btn-premium-primary !px-5 !py-2.5 !text-sm shadow-md"
            >
              Free guides
            </a>
            <a
              href="#videos"
              className="btn-premium-outline-dark !px-5 !py-2.5 !text-sm"
            >
              Mini videos
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-transparent px-5 py-2.5 text-sm font-semibold text-[#6b7280] underline-offset-4 hover:text-[var(--primary)] hover:underline"
            >
              Need email delivery instead?
            </Link>
          </div>
        </div>
      </section>

      <section id="guides" className="scroll-mt-24 py-16 sm:py-20" aria-labelledby="guides-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="guides-heading" className="heading-section-title">
                Free guides (PDF)
              </h2>
              <p className="mt-2 max-w-xl text-[#6b7280]">
                Tap download — opens WhatsApp with a pre-filled request. Swap this for a form + automated PDF when
                you’re ready for full lead capture.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {freeGuides.map((g) => (
              <article
                key={g.id}
                className={`flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)] ${accentStyles[g.accent]}`}
              >
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-[#6b7280]">{g.pages}</span>
                  <h3 className="mt-3 text-xl leading-snug text-[#1a1a1a]">{g.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6b7280]">{g.subtitle}</p>
                  <div className="mt-6 flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-[rgba(26,26,26,0.08)] bg-white/80 shadow-inner">
                    <span className="rounded-lg border border-[rgba(74, 15, 94, 0.2)] bg-[rgba(74, 15, 94, 0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[var(--primary)]">
                      PDF
                    </span>
                    <p className="mt-3 text-xs font-medium text-[#9ca3af]">Free download</p>
                  </div>
                  <a
                    href={guideDownloadHref(g.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Get PDF on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-dashed border-[rgba(0,0,0,0.1)] bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <h3 className="text-lg text-[#1a1a1a]">Featured paths from the hub</h3>
            <p className="mt-2 text-sm text-[#6b7280]">
              These two guides are our most requested starters — perfect before you book a call.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-4 sm:flex-row">
              <a
                href={guideDownloadHref("How to enter Clinical Research")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-[var(--primary)] bg-white px-6 py-4 text-left text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:max-w-xs sm:flex-none"
              >
                How to enter Clinical Research →
              </a>
              <a
                href={guideDownloadHref("CDM basics")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-[var(--primary)] bg-white px-6 py-4 text-left text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:max-w-xs sm:flex-none"
              >
                CDM basics →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="videos" className="scroll-mt-24 border-t border-[rgba(0,0,0,0.06)] bg-[#f8f7fb] py-16 sm:py-20" aria-labelledby="videos-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="videos-heading" className="heading-section-title">
              Free mini videos
            </h2>
            <p className="mt-3 text-[#6b7280]">
              Request the watch link on WhatsApp — keeps your funnel in one place until you embed YouTube or host on
              your LMS.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {miniVideos.map((v) => (
              <article
                key={v.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-video bg-gradient-to-br from-neutral-700 to-neutral-900">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[var(--primary)] shadow-lg" aria-hidden>
                      <svg className="ml-1 h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-0.5 text-xs font-medium text-white">
                    {v.duration}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg text-[#1a1a1a]">{v.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-[#6b7280]">{v.description}</p>
                  <a
                    href={videoRequestHref(v.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full border-2 border-[var(--primary)] bg-white py-3 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white"
                  >
                    Get video link
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(0,0,0,0.06)] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-lg font-medium text-[#1a1a1a]">Want everything in one message?</p>
          <a
            href={whatsappInquiry(
              `Hi, please send me all free ${SITE_NAME_SHORT} PDF guides and mini video links.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:opacity-95"
          >
            Request full starter pack
          </a>
        </div>
      </section>
    </div>
  );
}

