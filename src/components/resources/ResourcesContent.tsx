import { Sparkles, Video, FileCheck } from "lucide-react";

import { whatsappInquiry } from "@/lib/site";

const previewCategories = [
  {
    title: "Beginner Guides",
    icon: Sparkles,
    items: ["Career Roadmaps", "Industry Basics", "Interview Preparation"],
  },
  {
    title: "Mini Video Lessons",
    icon: Video,
    items: ["Workflow Walkthroughs", "Industry Concepts", "Learning Series"],
  },
  {
    title: "Templates & Checklists",
    icon: FileCheck,
    items: ["Resume Templates", "Study Plans", "Learning Checklists"],
  },
] as const;

export function ResourcesContent() {
  return (
    <div className="section-surface min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(116,31,166,0.16),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(74,15,94,0.14),transparent_40%)]">
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(135deg,rgba(46,8,68,0.96),rgba(89,22,128,0.92))] p-7 shadow-[0_30px_80px_rgba(61,18,95,0.35)] sm:p-10 lg:p-14">
          <p className="inline-flex rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.1)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[2px] text-[#f4e9ff]">
            Resources Hub
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.5px] text-white sm:text-5xl">
            Resources Hub
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#efe3fb] sm:text-lg">
            Free learning resources, guides, templates, and career support materials for life science learners.
          </p>

          <div className="mt-8 inline-flex items-center rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.16)] px-5 py-2.5 text-sm font-semibold uppercase tracking-[2.5px] text-white animate-pulse">
            Coming Soon
          </div>

          <p className="mt-7 max-w-3xl text-sm leading-relaxed text-[#ddc7f3] sm:text-base">
            We&apos;re building practical resources for Clinical Data Management, Clinical Research, Medical Coding,
            Pharmacovigilance, Regulatory Affairs, and other healthcare careers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid gap-7 md:grid-cols-3">
          {previewCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="group resources-fade-in rounded-3xl border border-[rgba(84,33,120,0.16)] bg-white/95 p-6 shadow-[0_14px_38px_rgba(34,15,56,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(34,15,56,0.16)] sm:p-7"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(89,22,128,0.1)] text-[var(--primary)]">
                    <Icon size={20} />
                  </span>
                  <span className="rounded-full border border-[rgba(89,22,128,0.18)] bg-[rgba(89,22,128,0.06)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.8px] text-[var(--primary)]">
                    Coming Soon
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-semibold text-[#1d1230]">{category.title}</h2>

                <ul className="mt-4 space-y-2.5 text-sm text-[#5d4d70]">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[rgba(89,22,128,0.14)] bg-white p-8 text-center shadow-[0_20px_52px_rgba(34,15,56,0.09)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[2px] text-[var(--primary)]">Stay Updated</p>
          <h3 className="mt-3 text-2xl font-semibold text-[#1d1230] sm:text-3xl">Join WhatsApp Updates</h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#66567a] sm:text-base">
            Be first to know when the Resources Hub goes live and get early access to new learning materials.
          </p>
          <a
            href={whatsappInquiry("Hi, I want to join updates for the upcoming GeneZ Resources Hub.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(89,22,128,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Join WhatsApp Updates
          </a>
        </div>
      </section>

    </div>
  );
}
