/**
 * Central program catalog (single source of truth).
 * This file intentionally stays in plain JS as requested: `programsData.js`.
 *
 * Schema goals:
 * - structured enough for a Program Details page (tabs, tools, outcomes, pricing)
 * - stable keys for future programs (scalable)
 * - content-first fields (tagline, CTA copy), plus derived pricing (`discount`)
 */

/** @typedef {import("./programs").CurriculumModule} CurriculumModule */
/** @typedef {import("./programs").ProgramOverviewContent} ProgramOverviewContent */
/** @typedef {import("./programs").WhyProgramContent} WhyProgramContent */

const pct = (originalPrice, price) =>
  originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;

export const programsData = [
  {
    slug: "cdm",
    title: "Clinical Data Management",
    tagline: "Job-ready CDM workflows employers actually test for.",
    duration: "15 weeks",
    level: "Professional Program",
    mode: "Live Mentorship",
    price: 6499,
    originalPrice: 24999,
    discount: pct(24999, 6499),
    description: "Learn clinical trial data workflows, EDC systems, and industry-standard CDM practices.",
    learningOutcomes: [
      "Run study data routines the way lean CDM teams expect in reviews",
      "Close queries and document decisions hiring managers can verify",
      "Translate protocol language into database-ready habits",
      "Ship a short project narrative you can defend in screening calls",
      "Answer screening questions with a crisp, job-style CDM workflow narrative",
      "Use checklists and trackers the way production DM teams expect day-to-day",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        module: 1,
        duration: "Weeks 1–2",
        title: "Clinical Research & CDM Foundations",
        topics: [
          "Clinical Research Overview",
          "Drug Development Process",
          "Roles in Clinical Trials",
          "Introduction to CDM",
          "GCP Fundamentals",
        ],
      },
      {
        module: 2,
        duration: "Weeks 3–4",
        title: "CRFs & Data Collection",
        topics: [
          "CRF Design Concepts",
          "eCRF Overview",
          "Source Documents",
          "Data Collection Workflow",
          "Protocol Understanding",
        ],
      },
      {
        module: 3,
        duration: "Weeks 5–6",
        title: "EDC Systems",
        topics: [
          "Introduction to EDC",
          "Data Entry Process",
          "User Roles & Permissions",
          "Data Validation Rules",
          "Practical Exercises",
        ],
      },
      {
        module: 4,
        duration: "Weeks 7–8",
        title: "Query Management",
        topics: [
          "Query Lifecycle",
          "Manual Queries",
          "System Queries",
          "Query Resolution",
          "Best Practices",
        ],
      },
      {
        module: 5,
        duration: "Weeks 9–10",
        title: "Data Review & Cleaning",
        topics: [
          "Data Review Process",
          "Discrepancy Management",
          "Missing Data Handling",
          "Data Cleaning Activities",
          "Quality Checks",
        ],
      },
      {
        module: 6,
        duration: "Weeks 11–12",
        title: "Documentation & Compliance",
        topics: [
          "Data Management Plan",
          "CRF Completion Guidelines",
          "Audit Readiness",
          "Regulatory Expectations",
          "Documentation Standards",
        ],
      },
      {
        module: 7,
        duration: "Weeks 13–14",
        title: "Industry Tools & Practical Work",
        topics: [
          "Tracking Logs",
          "Review Checklists",
          "Workflow Exercises",
          "Case Scenarios",
          "Mini Project",
        ],
      },
      {
        module: 8,
        duration: "Week 15",
        title: "Career Preparation",
        topics: [
          "Resume Building",
          "LinkedIn Optimization",
          "Interview Questions",
          "Mock Interviews",
          "Career Guidance",
        ],
      },
    ]),
    tools: ["Query log templates", "Review trackers (sheet-style)", "Capstone rubric", "Interview prompt bank"],
    careerOutcomes: [
      { role: "Clinical Data Management Trainee", salary: "₹3–5 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Clinical Data Associate", salary: "₹4–7 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Clinical Data Coordinator", salary: "₹5–8 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Senior Clinical Data Associate", salary: "₹6–10 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Clinical Data Manager", salary: "₹10–18 LPA*", level: "LEADERSHIP ROLE" },
      { role: "Senior Clinical Data Manager", salary: "₹18+ LPA*", level: "LEADERSHIP ROLE" },
    ],
    ctaText: "Enroll on WhatsApp",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Admissions Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Industry-Ready Clinical Data Management Skills",
        description:
          "A 15-week professional program designed to help life science and healthcare learners understand clinical trial workflows, data review, query management, and industry documentation practices.",
        highlights: [
          "Live Mentor-Led Sessions",
          "Practical Assignments",
          "Real Clinical Trial Workflows",
          "Professional Certificate",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "Clinical Data Management Career Snapshot",
        sectionSubtitle:
          "A career path that supports clinical research, data quality, and healthcare innovation.",
        feature: {
          title: "Growing Industry Demand",
          chartLabel: "Industry Growth Outlook",
          description: "Growing demand for clinical data professionals.",
          metric: {
            value: "$82B+",
            caption: "Global Clinical Trials Market",
          },
          visual: "growth",
        },
        outcome: {
          sectionTitle: "What You'll Gain",
          heading: "Industry-Ready Clinical Data Management Skills",
          description:
            "Build practical knowledge in clinical trial workflows, data review, query management, and documentation practices.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "Clinical Trial Workflow",
            "Query Management",
            "Data Review",
            "Documentation Standards",
            "Interview Readiness",
          ],
        },
      }),
      internshipPathway: {
        badge: "Internship Pathway Available",
        title: "Extend training with a mentor-led CDM internship",
        description:
          "Build on program skills with hands-on trial-style tasks, mentor checkpoints, certificate eligibility, and practical project work employers recognize.",
      },
      card: {
        tag: "Professional Program",
        featured: true,
        featuredRank: 1,
        image: {
          src: "/coursecard/cdm-card.png",
          alt: "Clinical data management preview",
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
    duration: "12 weeks",
    level: "Professional Program",
    mode: "Live Mentorship",
    price: 3999,
    originalPrice: 18999,
    discount: pct(18999, 3999),
    description: "Build patient coordination, site management, GCP compliance, and clinical trial operations skills.",
    learningOutcomes: [
      "Separate sponsor, CRO, and site duties without guesswork",
      "Keep source-to-CRF trails tight under monitor scrutiny",
      "Respond to queries with turnaround discipline",
      "See how clean site work speeds database milestones",
      "Prepare visit-ready documentation with fewer last-minute fixes",
      "Communicate deviations and action items clearly in monitor-facing language",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        title: "Module 1 — Clinical Research Foundations",
        topics: [
          "Drug Development Process",
          "Clinical Trial Phases",
          "Clinical Research Ecosystem",
          "Roles in Clinical Trials",
          "Research Ethics",
        ],
      },
      {
        title: "Module 2 — Good Clinical Practice (GCP)",
        topics: [
          "ICH-GCP Principles",
          "Investigator Responsibilities",
          "Sponsor Responsibilities",
          "Protocol Compliance",
          "Regulatory Requirements",
        ],
      },
      {
        title: "Module 3 — Clinical Trial Documentation",
        topics: [
          "Study Protocol",
          "Investigator Brochure",
          "Informed Consent Form",
          "Essential Documents",
          "Trial Master File (TMF) Basics",
        ],
      },
      {
        title: "Module 4 — Site Management & Operations",
        topics: [
          "Site Initiation",
          "Subject Recruitment",
          "Screening & Enrollment",
          "Source Documentation",
          "Monitoring Visits",
        ],
      },
      {
        title: "Module 5 — Safety & Pharmacovigilance",
        topics: [
          "Adverse Events (AE)",
          "Serious Adverse Events (SAE)",
          "Safety Reporting",
          "Risk Assessment",
          "Pharmacovigilance Overview",
        ],
      },
      {
        title: "Module 6 — Clinical Data & Quality",
        topics: [
          "Case Report Forms (CRFs)",
          "Electronic Data Capture (EDC)",
          "Query Management",
          "Data Quality Review",
          "Audit Readiness",
        ],
      },
      {
        title: "Module 7 — Regulatory Affairs & Compliance",
        topics: [
          "FDA Overview",
          "EMA Overview",
          "CDSCO Overview",
          "Inspection Readiness",
          "CAPA Fundamentals",
        ],
      },
      {
        title: "Module 8 — Career Preparation",
        topics: [
          "CRC Career Path",
          "CRA Career Path",
          "Resume Building",
          "Interview Preparation",
          "Mock Interview Guidance",
        ],
      },
    ]),
    tools: ["Visit readiness checklist", "Query response snippets", "Site binder outline", "GCP one-pager"],
    careerOutcomes: [
      { role: "Clinical Research Coordinator (CRC)", salary: "₹3–6 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Clinical Trial Assistant (CTA)", salary: "₹3–5 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Clinical Research Associate (CRA)", salary: "₹5–10 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Senior Clinical Research Associate", salary: "₹8–15 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Clinical Trial Manager", salary: "₹12+ LPA*", level: "LEADERSHIP ROLE" },
      { role: "Clinical Operations Manager", salary: "₹15+ LPA*", level: "LEADERSHIP ROLE" },
    ],
    ctaText: "Chat with an advisor",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Admissions Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Industry-Ready Clinical Research Coordination Skills",
        description:
          "A 12-week professional program designed to help learners understand site coordination workflows, patient-facing trial operations, compliance basics, and monitor-ready documentation habits.",
        highlights: [
          "Live Mentor-Led Sessions",
          "Practical Assignments",
          "Real Clinical Site Workflows",
          "Professional Certificate",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "Clinical Research Coordinator Career Snapshot",
        sectionSubtitle:
          "A practical pathway for learners aiming to work on site operations, trial coordination, and compliance.",
        feature: {
          title: "Growing Site Operations Demand",
          chartLabel: "Industry Growth Outlook",
          description: "Steady hiring demand for trial site and coordinator roles.",
          metric: {
            value: "$82B+",
            caption: "Global Clinical Trials Market",
          },
          visual: "growth",
        },
        outcome: {
          sectionTitle: "What You'll Gain",
          heading: "Industry-Ready CRC Skills",
          description:
            "Build practical site coordination habits, monitor-facing communication, and visit-ready documentation skills.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "Site Coordination",
            "Visit Readiness",
            "Monitor Communication",
            "GCP-Aware Documentation",
            "Interview Readiness",
          ],
        },
      }),
      internshipPathway: {
        badge: "Internship Pathway Available",
        title: "Gain practical site experience alongside your CRC training",
        description:
          "Learners can continue with our mentor-led Clinical Data Management Internship for guided project work, trial-style tasks, and certificate eligibility.",
      },
      card: {
        tag: "Professional Program",
        chips: ["Career-Focused"],
        featured: true,
        featuredRank: 2,
        image: {
          src: "/coursecard/cr-card.png",
          alt: "Clinical research coordinator preview",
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
    duration: "15 weeks",
    level: "Professional Program",
    mode: "Live Mentorship",
    price: 4999,
    originalPrice: 25999,
    discount: pct(25999, 4999),
    description: "Master ICD-10, CPT, and healthcare documentation workflows used by medical coding teams.",
    learningOutcomes: [
      "Pick definitive codes with guideline-backed judgment",
      "Spot documentation gaps before denials pile up",
      "Practice encounter types hiring tests emphasize",
      "Explain coding choices in plain language to reviewers",
      "Improve accuracy with audit-style feedback and a repeatable review checklist",
      "Build a small case log you can reference in interviews and assessments",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        title: "Module 1 — Human Anatomy Fundamentals",
        topics: [
          "Body Systems Overview",
          "Skeletal System Basics",
          "Muscular System Basics",
          "Cardiovascular System",
          "Digestive & Respiratory Systems",
        ],
      },
      {
        title: "Module 2 — Medical Terminology",
        topics: [
          "Word Roots & Prefixes",
          "Suffixes & Abbreviations",
          "Anatomical Terminology",
          "Disease Terminology",
          "Clinical Documentation Language",
        ],
      },
      {
        title: "Module 3 — Pathophysiology Basics",
        topics: [
          "Common Diseases & Disorders",
          "Infectious Diseases",
          "Chronic Conditions",
          "Diagnostic Procedures",
          "Clinical Case Interpretation",
        ],
      },
      {
        title: "Module 4 — Pharmacology for Coders",
        topics: [
          "Drug Classifications",
          "Generic vs Brand Names",
          "Routes of Administration",
          "Common Medications",
          "Drug Documentation Review",
        ],
      },
      {
        title: "Module 5 — ICD-10-CM Coding",
        topics: [
          "ICD-10 Structure",
          "Diagnosis Coding Guidelines",
          "Coding Conventions",
          "Chapter-Specific Coding",
          "Coding Practice Cases",
        ],
      },
      {
        title: "Module 6 — CPT Coding",
        topics: [
          "CPT Code Structure",
          "Evaluation & Management Coding",
          "Surgical Procedure Coding",
          "Laboratory & Radiology Coding",
          "CPT Coding Exercises",
        ],
      },
      {
        title: "Module 7 — HCPCS & Compliance",
        topics: [
          "HCPCS Level II Codes",
          "Modifiers & Usage",
          "Medical Necessity",
          "Coding Compliance",
          "Audit & Documentation Review",
        ],
      },
      {
        title: "Module 8 — Coding Practice & Career Preparation",
        topics: [
          "Real-World Coding Scenarios",
          "Quality Assurance Basics",
          "Productivity & Accuracy Metrics",
          "Resume Building",
          "Interview Preparation",
        ],
      },
    ]),
    tools: ["Coding drill workbook", "Clinical terminology maps", "Audit comment bank", "Accuracy tracker"],
    careerOutcomes: [
      { role: "Medical Coding Trainee", salary: "₹2.5–4 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Medical Coder", salary: "₹3–6 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Senior Medical Coder", salary: "₹5–8 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Coding Auditor", salary: "₹6–10 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Coding Quality Analyst", salary: "₹6–12 LPA*", level: "SPECIALIST ROLE" },
      { role: "Medical Coding Manager", salary: "₹12+ LPA*", level: "LEADERSHIP ROLE" },
    ],
    ctaText: "Get syllabus on WhatsApp",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Admissions Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Industry-Ready Medical Coding Skills",
        description:
          "A 15-week professional program designed to help learners build coding accuracy, documentation review confidence, and guideline-first decision-making for real healthcare coding workflows.",
        highlights: [
          "Live Mentor-Led Sessions",
          "Practical Assignments",
          "Real Coding Scenarios",
          "Professional Certificate",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "Medical Coding Career Snapshot",
        sectionSubtitle:
          "A structured path for learners targeting coding accuracy, audit readiness, and healthcare documentation roles.",
        feature: {
          title: "Rising Demand for Coding Accuracy",
          chartLabel: "Industry Growth Outlook",
          description: "Healthcare providers continue to need trained coding professionals.",
          metric: {
            value: "$82B+",
            caption: "Global Clinical Trials Market",
          },
          visual: "growth",
        },
        outcome: {
          sectionTitle: "What You'll Gain",
          heading: "Audit-Ready Medical Coding Skills",
          description:
            "Develop guideline-based coding confidence, documentation review habits, and role-ready communication skills.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "ICD/CPT Reasoning",
            "Documentation Review",
            "Coding Accuracy",
            "Audit Readiness",
            "Interview Readiness",
          ],
        },
      }),
      internshipPathway: {
        badge: "Internship Pathway Available",
        title: "Build real-world exposure beyond classroom coding practice",
        description:
          "Eligible learners can apply for our Clinical Data Management Internship to strengthen trial workflows, documentation habits, and employer-ready project proof.",
      },
      card: {
        tag: "Professional Program",
        chips: ["High Demand"],
        featured: true,
        featuredRank: 3,
        image: {
          src: "/coursecard/medcode-card.png",
          alt: "Medical coding preview",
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
    duration: "20 weeks",
    level: "Professional Program",
    mode: "Live Mentorship",
    price: 5999,
    originalPrice: 31999,
    discount: pct(31999, 5999),
    description: "Learn SAS programming, clinical trial datasets, listings, tables, and reporting workflows used in pharma.",
    learningOutcomes: [
      "Structure analysis-ready SAS programs clinical teams expect",
      "Automate repetitive TLF drafts without hiding assumptions",
      "Pair CDISC vocabulary with programmer questions DM faces",
      "Debug like a reviewer is sitting next to you",
      "Write readable macros and QC steps you can explain in an interview walkthrough",
      "Deliver a mini TLF portfolio that demonstrates end-to-end reporting ability",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        title: "Module 1 — SAS Foundations",
        topics: [
          "Introduction to SAS",
          "SAS Interface & Environment",
          "Libraries & Datasets",
          "Importing and Exporting Data",
          "Basic SAS Procedures",
        ],
      },
      {
        title: "Module 2 — Data Manipulation",
        topics: [
          "DATA Step Fundamentals",
          "Variables & Attributes",
          "Conditional Logic (IF-THEN)",
          "Functions & Formats",
          "Data Cleaning Techniques",
        ],
      },
      {
        title: "Module 3 — Advanced SAS Programming",
        topics: [
          "Arrays & Loops",
          "Macro Variables",
          "SAS Macros",
          "Reusable Programming Techniques",
          "Debugging & Validation",
        ],
      },
      {
        title: "Module 4 — Clinical Trial Data Standards",
        topics: [
          "Introduction to CDISC",
          "SDTM Fundamentals",
          "ADaM Fundamentals",
          "Clinical Trial Data Structures",
          "Metadata & Specifications",
        ],
      },
      {
        title: "Module 5 — Statistical Analysis & Reporting",
        topics: [
          "PROC MEANS",
          "PROC FREQ",
          "PROC REPORT",
          "PROC TABULATE",
          "Statistical Output Interpretation",
        ],
      },
      {
        title: "Module 6 — Tables, Listings & Figures (TLFs)",
        topics: [
          "TLF Concepts",
          "Creating Tables",
          "Creating Listings",
          "Generating Figures",
          "Quality Control of Outputs",
        ],
      },
      {
        title: "Module 7 — Real-World Clinical Programming",
        topics: [
          "Clinical Trial Case Studies",
          "Dataset Validation",
          "Programming Documentation",
          "Industry Best Practices",
          "Regulatory Expectations",
        ],
      },
      {
        title: "Module 8 — Career Preparation & Portfolio Building",
        topics: [
          "SAS Programmer Roles",
          "Resume Building",
          "Interview Preparation",
          "Clinical Programming Assessments",
          "Portfolio & Project Showcase",
        ],
      },
    ]),
    tools: ["TLF shell library", "QC checklist", "CDISC vocabulary primer", "Capstone repo template"],
    careerOutcomes: [
      { role: "SAS Programmer Trainee", salary: "₹4–6 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Clinical SAS Programmer", salary: "₹5–10 LPA*", level: "ENTRY-LEVEL ROLE" },
      { role: "Statistical Programmer", salary: "₹8–15 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Senior SAS Programmer", salary: "₹10–20 LPA*", level: "MID-LEVEL ROLE" },
      { role: "Lead Statistical Programmer", salary: "₹18+ LPA*", level: "LEADERSHIP ROLE" },
      { role: "Programming Manager", salary: "₹25+ LPA*", level: "LEADERSHIP ROLE" },
    ],
    ctaText: "Talk to our team",
    meta: {
      category: "career",
      enrollment: {
        seatsLeft: "Limited seats",
        nextBatch: "Admissions Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Industry-Ready SAS Programming Skills for Clinical Trials",
        description:
          "A 20-week professional program designed to help learners build practical SAS reporting ability, clinical data understanding, and trial-focused TLF workflow confidence.",
        highlights: [
          "Live Mentor-Led Sessions",
          "Practical Assignments",
          "Real TLF & Reporting Workflows",
          "Professional Certificate",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "SAS Programming Career Snapshot",
        sectionSubtitle:
          "A role-focused pathway for learners who want to build trial reporting and analytics credibility in pharma workflows.",
        feature: {
          title: "Strong Demand for Trial Reporting Skills",
          chartLabel: "Industry Growth Outlook",
          description: "Clinical programming and TLF reporting skills remain in demand.",
          metric: {
            value: "$82B+",
            caption: "Global Clinical Trials Market",
          },
          visual: "growth",
        },
        outcome: {
          sectionTitle: "What You'll Gain",
          heading: "Production-Ready SAS Reporting Skills",
          description:
            "Build practical confidence in SAS workflows, TLF generation, and quality-first reporting habits used by clinical teams.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "SAS Workflow",
            "TLF Development",
            "QC Mindset",
            "Clinical Reporting Context",
            "Interview Readiness",
          ],
        },
      }),
      internshipPathway: {
        badge: "Internship Pathway Available",
        title: "Translate SAS skills into trial-ready project experience",
        description:
          "After building reporting fundamentals here, learners can join our mentor-led CDM Internship for practical data-handling tasks and portfolio-ready deliverables.",
      },
      card: {
        tag: "Professional Program",
        chips: ["Industry Demand"],
        featured: true,
        featuredRank: 4,
        image: {
          src: "/coursecard/sas-card.png",
          alt: "SAS for clinical trials preview",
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
