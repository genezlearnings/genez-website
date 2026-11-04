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
    title: "Clinical Research & Clinical Data Management",
    tagline: "Clinical research and clinical data management, taught together.",
    duration: "12 weeks",
    level: "Professional Program",
    mode: "Live instructor-led training",
    price: 8999,
    originalPrice: 8999,
    discount: pct(8999, 8999),
    code: "CR + CDM",
    description:
      "Build practical skills in Clinical Research and Clinical Data Management, covering clinical trials, GCP, clinical documentation, EDC systems, CRF design, data validation, query management and database lock.",
    /**
     * Detail-page identity for /programs/cdm.
     * Catalog cards keep the top-level title, description, duration, and price.
     */
    detail: {
      title: "Clinical Research & Clinical Data Management",
      description:
        "Build practical skills across clinical research and clinical data management, from clinical trial fundamentals and GCP to EDC systems, data validation, query management, and study documentation.",
      duration: "12 weeks · Live instructor-led training",
      price: 8999,
      originalPrice: 8999,
    },
    learningOutcomes: [
      "Understand clinical trials, study phases, and the drug development process",
      "Learn clinical research ethics, informed consent, and GCP fundamentals",
      "Work with CRFs/eCRFs and simulated EDC systems",
      "Practise clinical data validation, discrepancy management, and query resolution",
      "Understand study documentation, data quality, and clinical trial workflows",
      "Prepare for entry-level opportunities across clinical research and clinical data management",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        module: 1,
        duration: "Weeks 1–2",
        title: "Clinical Research Foundations",
        topics: [
          "Clinical research overview and terminology",
          "Drug development and clinical trial phases",
          "Trial roles, stakeholders, and study lifecycle",
          "Research ethics, informed consent, and participant protection",
          "Good Clinical Practice (GCP) fundamentals",
        ],
      },
      {
        module: 2,
        duration: "Weeks 3–4",
        title: "Study Documentation and CRFs",
        topics: [
          "Protocol overview and essential study documents",
          "CRF/eCRF design fundamentals",
          "Data collection and field specifications",
          "Basic edit checks and data quality principles",
        ],
      },
      {
        module: 3,
        duration: "Weeks 5–6",
        title: "EDC Systems and Database Setup",
        topics: [
          "Electronic Data Capture fundamentals",
          "Study, subject, visit, and form structure",
          "Simulated EDC study setup",
          "User roles and audit-trail concepts",
        ],
      },
      {
        module: 4,
        duration: "Week 7",
        title: "Clinical Trial Operations",
        topics: [
          "Site and participant workflows",
          "Visit schedules and data flow",
          "Study documentation and coordination",
          "Introduction to monitoring and issue escalation",
        ],
      },
      {
        module: 5,
        duration: "Weeks 8–9",
        title: "Clinical Data Review and Query Management",
        topics: [
          "Data review and validation",
          "Discrepancy identification",
          "Query creation, resolution, and tracking",
          "Missing data and consistency checks",
        ],
      },
      {
        module: 6,
        duration: "Week 10",
        title: "Medical Coding and Data Standards Overview",
        topics: [
          "Introduction to MedDRA and WHO Drug",
          "Introduction to CDISC, SDTM, and ADaM",
          "Data standards and their role in clinical research",
          "Scope and limitations of introductory-level coverage",
        ],
      },
      {
        module: 7,
        duration: "Week 11",
        title: "Database Quality and Study Closeout",
        topics: [
          "Data cleaning and reconciliation",
          "Database lock concepts and readiness checks",
          "Documentation, traceability, and compliance",
          "Clinical data management deliverables",
        ],
      },
      {
        module: 8,
        duration: "Week 12",
        title: "Practical Capstone and Career Preparation",
        topics: [
          "Complete a simulated clinical study workflow",
          "Review and resolve sample data queries",
          "Present capstone deliverables",
          "Resume and interview preparation for relevant entry-level roles",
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
        nextBatch: "Admissions Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Practical Clinical Research and Clinical Data Management Skills",
        description:
          "A 12-week live instructor-led program covering clinical trial fundamentals, GCP, study documentation, EDC exercises, data validation, query management, and a capstone project.",
        highlights: [
          "Live instructor-led training",
          "EDC exercises",
          "Capstone project",
          "Clinical trial workflows",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "Clinical Research and Clinical Data Management",
        sectionSubtitle:
          "A 12-week path across clinical trial fundamentals, data quality, and study workflows.",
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
          heading: "Skills Across Clinical Research and Clinical Data Management",
          description:
            "Build practical knowledge of clinical trials, GCP, study documentation, EDC exercises, data review, query management, and a capstone workflow.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "Clinical Trial Fundamentals",
            "GCP and Informed Consent",
            "CRF and EDC Workflows",
            "Query Management",
            "Study Documentation",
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
          alt: "Clinical research and clinical data management workspace",
        },
        badges: [{ label: "Flagship Program", position: "top-left", variant: "subtle" }],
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
    slug: "genome-analyst",
    title: "Applied Genomics & Bioinformatics",
    code: "GA",
    tagline: "Next-Generation Sequencing & Genome Data Analysis",
    duration: "8 weeks",
    level: "Professional Program",
    mode: "Live + Practical Training",
    price: 8999,
    originalPrice: 8999,
    discount: pct(8999, 8999),
    description:
      "Develop practical skills in genomics and bioinformatics through next-generation sequencing, sequence quality assessment, read alignment, variant identification, genome annotation and biological interpretation.",
    learningOutcomes: [
      "Genomics and bioinformatics fundamentals",
      "Introduction to next-generation sequencing (NGS)",
      "Sequencing data formats and quality control",
      "Genome alignment and mapping",
      "Genetic variant analysis and annotation",
      "Prepare for Genome Analyst and related bioinformatics pathways",
    ],
    curriculum: /** @type {CurriculumModule[]} */ ([
      {
        module: 1,
        duration: "Week 1",
        title: "Introduction to Genomics & Bioinformatics",
        topics: [
          "Introduction to Molecular Biology",
          "DNA, RNA and Protein Fundamentals",
          "Genome Structure and Organization",
          "Introduction to Genomics",
          "Role of Bioinformatics in Life Sciences",
          "Applications of Computational Biology",
        ],
      },
      {
        module: 2,
        duration: "Week 2",
        title: "DNA Sequencing & Next-Generation Sequencing",
        topics: [
          "Introduction to DNA Sequencing",
          "Sanger Sequencing Overview",
          "Next-Generation Sequencing Principles",
          "Illumina Sequencing Workflow",
          "Sequencing Platforms Overview",
          "NGS Data Generation",
        ],
      },
      {
        module: 3,
        duration: "Week 3",
        title: "Biological Databases & Sequence Formats",
        topics: [
          "NCBI Database",
          "Ensembl Genome Browser",
          "UCSC Genome Browser",
          "FASTA Format",
          "FASTQ Format",
          "SAM / BAM / VCF Introduction",
          "Reference Genome Concepts",
        ],
      },
      {
        module: 4,
        duration: "Week 4",
        title: "Linux, Python & Bioinformatics Fundamentals",
        topics: [
          "Linux Environment",
          "Command-Line Fundamentals",
          "File and Directory Management",
          "Basic Shell Commands",
          "Python Fundamentals for Bioinformatics",
          "Working with Biological Sequence Data",
          "Introduction to Bioinformatics Pipelines",
        ],
      },
      {
        module: 5,
        duration: "Week 5",
        title: "NGS Quality Control & Read Processing",
        topics: [
          "Understanding FASTQ Files",
          "Sequence Quality Scores",
          "FastQC",
          "MultiQC",
          "Adapter Trimming",
          "Read Filtering",
          "Quality Assessment Reports",
        ],
      },
      {
        module: 6,
        duration: "Week 6",
        title: "Reference Genome Alignment & Sequence Analysis",
        topics: [
          "Reference Genome Preparation",
          "Read Alignment Concepts",
          "BWA-MEM2 Introduction",
          "SAMtools Fundamentals",
          "SAM / BAM File Processing",
          "Alignment Quality Assessment",
          "Genome Coverage Concepts",
        ],
      },
      {
        module: 7,
        duration: "Week 7",
        title: "Variant Calling, Annotation & Interpretation",
        topics: [
          "SNPs and Indels",
          "Variant Calling Fundamentals",
          "Variant Call Format (VCF)",
          "Variant Filtering",
          "Variant Annotation",
          "Ensembl VEP Introduction",
          "Biological Interpretation of Variants",
        ],
      },
      {
        module: 8,
        duration: "Week 8",
        title: "Genome Visualization & Capstone Project",
        topics: [
          "Genome Browser Introduction",
          "IGV Fundamentals",
          "Variant Visualization",
          "Integrated NGS Workflow",
          "Public Genomic Dataset Analysis",
          "Bioinformatics Report Preparation",
          "Final Capstone Project Presentation",
        ],
      },
    ]),
    tools: [
      "FastQC",
      "MultiQC",
      "BWA-MEM2",
      "SAMtools",
      "Ensembl VEP",
      "IGV",
    ],
    careerOutcomes: [
      { role: "Genome Analyst", salary: "Pathway role*", level: "ENTRY-LEVEL PATHWAY" },
      { role: "Bioinformatics Associate", salary: "Pathway role*", level: "ENTRY-LEVEL PATHWAY" },
      { role: "NGS Data Analyst", salary: "Pathway role*", level: "ENTRY-LEVEL PATHWAY" },
      { role: "Genomics Research Assistant", salary: "Pathway role*", level: "ENTRY-LEVEL PATHWAY" },
      { role: "Computational Biology Associate", salary: "Pathway role*", level: "MID-LEVEL PATHWAY" },
      { role: "Bioinformatics Specialist", salary: "Pathway role*", level: "MID-LEVEL PATHWAY" },
    ],
    ctaText: "Chat with an advisor",
    meta: {
      category: "career",
      enrollment: {
        nextBatch: "Registration Open",
        paymentLink: "",
        paymentLabel: "Pay via Razorpay",
      },
      trustSignals: ["100+ students trained", "Industry aligned curriculum"],
      overview: /** @type {ProgramOverviewContent} */ ({
        sectionTitle: "About The Program",
        heading: "Build Industry-Relevant Genomics & Bioinformatics Skills",
        description:
          "An 8-week practical program designed to introduce learners to genomics, next-generation sequencing and bioinformatics workflows. Develop hands-on skills in sequence quality control, read alignment, variant analysis and genome annotation through guided practical exercises.",
        highlights: [
          "Live Online Learning",
          "Mentor Support",
          "Practical Assignments",
          "Certificate Included",
        ],
        features: [
          { title: "Live Online Learning", icon: "live" },
          { title: "Mentor Support", icon: "mentor" },
          { title: "Practical Assignments", icon: "assignments" },
          { title: "Certificate Included", icon: "certificate" },
        ],
      }),
      whyProgram: /** @type {WhyProgramContent} */ ({
        sectionTitle: "Genomics & Bioinformatics Learning Snapshot",
        sectionSubtitle:
          "A practical pathway from raw sequencing data to biological interpretation.",
        feature: {
          title: "Growing Demand for Bioinformatics",
          chartLabel: "Global Bioinformatics Market",
          description:
            "Expanding applications of computational biology, genomics and biological data analysis are driving market growth.",
          metric: {
            value: "$63.7 Billion",
            caption: "Projected Market Size by 2033",
          },
          visual: "bioinformatics-market",
          cagr: "15.3%",
          source: "Source: Grand View Research | 2026–2033",
          points: [
            { year: "2025", valueBn: 20.1, label: "USD 20.1B" },
            { year: "2026", valueBn: 23.5, label: "USD 23.5B" },
            { year: "2033", valueBn: 63.7, label: "USD 63.7B" },
          ],
        },
        outcome: {
          sectionTitle: "What You'll Gain",
          heading: "Practical Bioinformatics Competencies",
          description:
            "Build genomics understanding, sequence analysis habits, and guided project experience toward Genome Analyst and related pathways.",
        },
        skills: {
          sectionTitle: "Skills You'll Build",
          skills: [
            "Genome Structure",
            "NGS Technologies",
            "FASTQ / FASTA",
            "Read Alignment",
            "Variant Calling",
            "Variant Annotation",
            "Genome Visualization",
          ],
        },
      }),
      card: {
        tag: "Professional Program",
        summary:
          "Develop practical skills in genomics and bioinformatics through next-generation sequencing, sequence quality assessment, read alignment, variant identification, genome annotation and biological interpretation.",
        featured: true,
        featuredRank: 2,
        image: {
          src: "/hero-image.jpg",
          alt: "Learners working with genomics and bioinformatics data",
        },
        badges: [],
      },
      testimonials: [
        {
          quote: "The genome analysis exercises helped me connect sequencing concepts to practical workflows.",
          name: "Learner",
          credential: "Life sciences · India",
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
    price: 7499,
    originalPrice: 7499,
    discount: pct(7499, 7499),
    description:
      "Master medical coding concepts, ICD-10-CM, CPT and HCPCS through practical coding exercises, healthcare documentation workflows and real-world-inspired case studies.",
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
    /** Temporarily unpublished — keep data for a future launch; do not show publicly. */
    published: false,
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
        featured: false,
        featuredRank: 99,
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
