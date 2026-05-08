/**
 * Central program catalog (single source of truth).
 * This file intentionally stays in plain JS as requested: `programsData.js`.
 *
 * Schema goals:
 * - structured enough for a Program Details page (tabs, tools, outcomes, pricing)
 * - stable keys for future programs (scalable)
 * - content-first fields (tagline, CTA copy), plus derived pricing (`discount`)
 */

const pct = (originalPrice, price) =>
  originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;

export const programsData = [
  {
    slug: "cdm",
    title: "Clinical Data Management",
    tagline: "Job-ready CDM workflows employers actually test for.",
    duration: "30 days",
    level: "Beginner",
    mode: "Live",
    price: 6499,
    originalPrice: 24999,
    discount: pct(24999, 6499),
    description: "Move into CDM interviews with employer-ready workflows, not slideshow theory.",
    learningOutcomes: [
      "Run study data routines the way lean CDM teams expect in reviews",
      "Close queries and document decisions hiring managers can verify",
      "Translate protocol language into database-ready habits",
      "Ship a short project narrative you can defend in screening calls",
      "Answer screening questions with a crisp, job-style CDM workflow narrative",
      "Use checklists and trackers the way production DM teams expect day-to-day",
    ],
    curriculum: [
      {
        title: "Weeks 1–2 — Trial context & data hygiene",
        topics: [
          "GCP mindset for daily DM tasks",
          "Subject timelines, visits, and discrepancy basics",
          "Hands-on list reviews with mentor checkpoints",
        ],
      },
      {
        title: "Weeks 3–4 — Queries & handoffs",
        topics: [
          "Draft, chase, and close queries professionally",
          "Package updates auditors recognize",
          "Capstone readout + employability prompts",
        ],
      },
    ],
    tools: ["Query log templates", "Review trackers (sheet-style)", "Capstone rubric", "Interview prompt bank"],
    careerOutcomes: [
      { role: "Junior Clinical Data Associate", salary: "₹3.5–6.5 LPA", note: "City + degree mix varies" },
      { role: "CDM trainee / coordinator paths", salary: "₹4–7 LPA", note: "" },
    ],
    ctaText: "Enroll on WhatsApp",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Next batch starting soon",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      card: {
        tag: "Beginner",
        chips: ["Beginner Friendly"],
        featured: true,
        featuredRank: 1,
        image: {
          src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=960&q=80&auto=format&fit=crop",
          alt: "Clinical data and analytics workspace",
        },
        badges: [{ label: "Most Popular", position: "top-left", variant: "gradient" }],
      },
      testimonials: [
        {
          quote: "I finally had phrasing for what I actually did in the bootcamp — recruiters stopped zoning out.",
          name: "Priya S.",
          credential: "Career switch · Chennai",
        },
      ],
    },
  },
  {
    slug: "cr",
    title: "Clinical Research Coordinator",
    tagline: "Site-team credibility fast, with GCP-aware habits and real workflows.",
    duration: "4 weeks",
    level: "Beginner",
    mode: "Live",
    price: 3999,
    originalPrice: 18999,
    discount: pct(18999, 3999),
    description: "Earn site-team credibility fast—GCP-aware habits monitors and DM actually trust.",
    learningOutcomes: [
      "Separate sponsor, CRO, and site duties without guesswork",
      "Keep source-to-CRF trails tight under monitor scrutiny",
      "Respond to queries with turnaround discipline",
      "See how clean site work speeds database milestones",
      "Prepare visit-ready documentation with fewer last-minute fixes",
      "Communicate deviations and action items clearly in monitor-facing language",
    ],
    curriculum: [
      {
        title: "Module 1 — Site rhythm & compliance basics",
        topics: ["CRC cadence visits deserve", "Consent + essential docs awareness", "SAE awareness without panic"],
      },
      {
        title: "Module 2 — From site data to DM handoff",
        topics: ["What monitors flag first", "How DM consumes your data", "Resume-ready CRC language"],
      },
    ],
    tools: ["Visit readiness checklist", "Query response snippets", "Site binder outline", "GCP one-pager"],
    careerOutcomes: [
      { role: "Clinical Trial Assistant", salary: "₹2.5–4.5 LPA", note: "" },
      { role: "CRC (site)", salary: "₹3–6 LPA", note: "Therapeutic area + city dependent" },
    ],
    ctaText: "Chat with an advisor",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Next batch starting soon",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      card: {
        tag: "Beginner",
        chips: ["Beginner Friendly", "Live"],
        featured: true,
        featuredRank: 2,
        image: {
          src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=960&q=80&auto=format&fit=crop",
          alt: "Clinical research and patient-care setting",
        },
        badges: [],
      },
      testimonials: [
        {
          quote: "Stopped improvising answers—my monitor prep finally matched what they asked.",
          name: "Sneha L.",
          credential: "Nursing grad · Kochi",
        },
      ],
    },
  },
  {
    slug: "medical-coding",
    title: "Medical Coding",
    tagline: "Guideline-first coding practice that holds up in audits.",
    duration: "6 weeks",
    level: "Beginner",
    mode: "Live",
    price: 4999,
    originalPrice: 25999,
    discount: pct(25999, 4999),
    description: "Code charts to the standard employers audit for—clean claims thinking from day one.",
    learningOutcomes: [
      "Pick definitive codes with guideline-backed judgment",
      "Spot documentation gaps before denials pile up",
      "Practice encounter types hiring tests emphasize",
      "Explain coding choices in plain language to reviewers",
      "Improve accuracy with audit-style feedback and a repeatable review checklist",
      "Build a small case log you can reference in interviews and assessments",
    ],
    curriculum: [
      {
        title: "Phase 1 — Anatomy, terminology, guideline fluency",
        topics: ["Code books without drowning in PDFs", "Clinical wording coders must decode", "Audit-style reasoning drills"],
      },
      {
        title: "Phase 2 — Claim-ready accuracy sprint",
        topics: ["Chart scenarios with mentor debriefs", "Accuracy metrics you can cite", "Portfolio-ready case log"],
      },
    ],
    tools: ["Coding drill workbook", "Clinical terminology maps", "Audit comment bank", "Accuracy tracker"],
    careerOutcomes: [
      { role: "Medical coder (facility / remote)", salary: "₹3–6 LPA", note: "Credential + city mix varies" },
      { role: "Coding quality reviewer (junior)", salary: "₹4–7 LPA", note: "" },
    ],
    ctaText: "Get syllabus on WhatsApp",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Next batch starting soon",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      card: {
        tag: "Beginner",
        chips: ["High Demand", "Live"],
        featured: true,
        featuredRank: 3,
        image: {
          src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=960&q=80&auto=format&fit=crop",
          alt: "Medical records and documentation for coding practice",
        },
        badges: [],
      },
      testimonials: [
        {
          quote: "My lead said the way I documented decisions finally looked like production notes.",
          name: "Ananya R.",
          credential: "BSc life sciences · Pune",
        },
      ],
    },
  },
  {
    slug: "sas",
    title: "SAS for Clinical Trials",
    tagline: "Build TLFs and reporting workflows hiring panels recognize.",
    duration: "6 weeks",
    level: "Intermediate",
    mode: "Live",
    price: 5999,
    originalPrice: 31999,
    discount: pct(31999, 5999),
    description: "Ship tables, listings, and figures hiring managers recognize from real submission work.",
    learningOutcomes: [
      "Structure analysis-ready SAS programs clinical teams expect",
      "Automate repetitive TLF drafts without hiding assumptions",
      "Pair CDISC vocabulary with programmer questions DM faces",
      "Debug like a reviewer is sitting next to you",
      "Write readable macros and QC steps you can explain in an interview walkthrough",
      "Deliver a mini TLF portfolio that demonstrates end-to-end reporting ability",
    ],
    curriculum: [
      {
        title: "Weeks 1–3 — SAS core for trial reporting",
        topics: ["Data steps that survive QC", "Formats, merges, and audit trails", "Macro patterns that stay readable"],
      },
      {
        title: "Weeks 4–6 — TLF sprint & clinical context",
        topics: ["Tables/listings/figures with realistic shells", "Traceability mindset for submissions", "Capstone program walkthrough"],
      },
    ],
    tools: ["TLF shell library", "QC checklist", "CDISC vocabulary primer", "Capstone repo template"],
    careerOutcomes: [
      { role: "Junior Statistical Programmer", salary: "₹5–9 LPA", note: "Degree + portfolio dependent" },
      { role: "SAS analyst (CRO / sponsor vendor)", salary: "₹6–11 LPA", note: "" },
    ],
    ctaText: "Talk to our team",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Next batch starting soon",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      card: {
        tag: "Intermediate",
        chips: ["High Salary", "Live"],
        featured: true,
        featuredRank: 4,
        image: {
          src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=960&q=80&auto=format&fit=crop",
          alt: "Code and statistical output on a developer workstation",
        },
        badges: [],
      },
      testimonials: [
        {
          quote: "My mock walkthrough finally matched what the panel asked—no more buzzword bingo.",
          name: "Rahul N.",
          credential: "2 yrs DM · Mumbai",
        },
      ],
    },
  },
];
