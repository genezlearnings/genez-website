export const courses = {
  "clinical-data-management": {
    slug: "clinical-data-management",
    title: "Clinical Data Management",
    tagline: "Become industry-ready in CDM with real-world workflows",
    
    hero: {
      description: "Master CRFs, EDC systems, and clinical workflows with hands-on training.",
      cta: "Get Guidance"
    },

    outcomes: [
      "Separate sponsor, CRO, and site responsibilities clearly",
      "Handle CRF design and EDC systems confidently",
      "Manage queries and ensure data quality",
      "Prepare audit-ready documentation"
    ],

    curriculum: [
      {
        title: "Introduction to Clinical Research",
        topics: ["Phases", "Stakeholders", "GCP basics"]
      },
      {
        title: "Clinical Data Management",
        topics: ["CRF", "EDC", "Data Cleaning"]
      }
    ],

    tools: ["Medidata Rave", "Oracle Clinical", "Excel"],

    testimonials: [
      {
        name: "Student Name",
        role: "CDM Intern",
        feedback: "Very practical and easy to understand."
      }
    ],

    targetAudience: [
      "Life science students",
      "Fresh graduates", 
      "Career switchers"
    ],

    programDetails: {
      duration: "30 Days",
      mode: "Online",
      support: "English + Tamil"
    }
  },

  "clinical-research": {
    slug: "clinical-research",
    title: "Clinical Research",
    tagline: "Launch your career in clinical research with comprehensive training",
    
    hero: {
      description: "Learn clinical trial processes, regulatory requirements, and industry best practices.",
      cta: "Get Guidance"
    },

    outcomes: [
      "Understand clinical trial phases and design",
      "Master regulatory submissions and compliance",
      "Coordinate site management and monitoring",
      "Ensure patient safety and ethical conduct"
    ],

    curriculum: [
      {
        title: "Clinical Research Fundamentals",
        topics: ["Trial Design", "Regulatory Framework", "Ethics Committees"]
      },
      {
        title: "Site Management",
        topics: ["Site Selection", "Monitoring Visits", "Documentation"]
      }
    ],

    tools: ["CTMS", "EDC Systems", "Regulatory Portals"],

    testimonials: [
      {
        name: "Research Coordinator",
        role: "CRA Trainee",
        feedback: "Comprehensive curriculum that prepared me well."
      }
    ],

    targetAudience: [
      "Medical graduates",
      "Pharmacy professionals",
      "Life science researchers"
    ],

    programDetails: {
      duration: "45 Days",
      mode: "Online",
      support: "English + Tamil"
    }
  },

  "medical-coding": {
    slug: "medical-coding",
    title: "Medical Coding",
    tagline: "Master medical coding and billing with industry-standard training",
    
    hero: {
      description: "Learn ICD-10, CPT, and HCPCS coding with real-world case studies.",
      cta: "Get Guidance"
    },

    outcomes: [
      "Master ICD-10-CM diagnosis coding",
      "Proficient in CPT procedure coding",
      "Understand medical billing processes",
      "Ensure compliance with coding guidelines"
    ],

    curriculum: [
      {
        title: "Medical Coding Basics",
        topics: ["ICD-10-CM", "CPT Introduction", "Medical Terminology"]
      },
      {
        title: "Advanced Coding",
        topics: ["HCPCS", "Modifiers", "Compliance"]
      }
    ],

    tools: ["Encoder Pro", "3M Encoder", "Medical Billing Software"],

    testimonials: [
      {
        name: "Medical Coder",
        role: "Certified Professional",
        feedback: "Hands-on training helped me pass certification."
      }
    ],

    targetAudience: [
      "Healthcare professionals",
      "Life science graduates",
      "Billing specialists"
    ],

    programDetails: {
      duration: "60 Days",
      mode: "Online",
      support: "English + Tamil"
    }
  },

  "sas-clinical": {
    slug: "sas-clinical",
    title: "SAS for Clinical Research",
    tagline: "Master SAS programming for clinical trials and data analysis",
    
    hero: {
      description: "Learn SAS programming, statistical analysis, and clinical trial reporting.",
      cta: "Get Guidance"
    },

    outcomes: [
      "Master SAS programming fundamentals",
      "Perform statistical analysis for clinical trials",
      "Create clinical study reports",
      "Ensure data integrity and validation"
    ],

    curriculum: [
      {
        title: "SAS Programming Basics",
        topics: ["DATA Step", "PROC Step", "SAS Functions"]
      },
      {
        title: "Clinical Applications",
        topics: ["Clinical Trials", "Statistical Analysis", "Reporting"]
      }
    ],

    tools: ["SAS Studio", "SAS Enterprise Guide", "Statistical Software"],

    testimonials: [
      {
        name: "SAS Programmer",
        role: "Clinical Analyst",
        feedback: "Perfect blend of theory and practical applications."
      }
    ],

    targetAudience: [
      "Statistics graduates",
      "Clinical researchers",
      "Data analysts"
    ],

    programDetails: {
      duration: "90 Days",
      mode: "Online",
      support: "English + Tamil"
    }
  }
};

export type Course = typeof courses[keyof typeof courses];
export type CourseSlug = keyof typeof courses;
