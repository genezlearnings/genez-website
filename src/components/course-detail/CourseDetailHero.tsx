import type { Program } from "@/data/programs";
import { categoryLabels } from "@/data/programs";

import { CourseHero } from "./CourseHero";
import { EnrollmentForm } from "./EnrollmentForm";

type CourseDetailHeroProps = {
  program: Program;
};

export function CourseDetailHero({ program }: CourseDetailHeroProps) {
  const discountText =
    program.listPrice > program.salePrice
      ? `Save ${Math.round((1 - program.salePrice / program.listPrice) * 100)}% this batch`
      : undefined;

  const heroContent = {
    cdm: {
      subtitle: "Move into CDM interviews with employer-ready workflows, not slideshow theory.",
      bullets: [
        "Work on a simulated EDC system",
        "Handle real clinical data queries",
        "Learn industry workflows used in trials",
        "Prepare for CDM interviews confidently",
      ],
    },
    cr: {
      subtitle: "Earn site-team credibility fast - GCP-aware habits monitors and data managers actually trust.",
      bullets: [
        "Understand site, sponsor, and CRO roles clearly",
        "Manage patient visits and documentation workflows",
        "Learn GCP basics used in real trials",
        "Prepare for CRC-level interviews confidently",
      ],
    },
    "medical-coding": {
      subtitle: "Code charts to the standard employers audit for - clean claims thinking from day one.",
      bullets: [
        "Apply ICD coding with real-case logic",
        "Identify documentation gaps before submission",
        "Understand audit expectations in hospitals",
        "Prepare for coding certification pathways",
      ],
    },
    sas: {
      subtitle: "Ship tables, listings, and figures hiring managers recognize from real submission work.",
      bullets: [
        "Write SAS programs used in clinical trials",
        "Work with SDTM and ADaM datasets",
        "Generate TLF outputs step-by-step",
        "Debug and explain code in interviews",
      ],
    },
  } as const;

  const content = heroContent[program.id as keyof typeof heroContent] ?? {
    subtitle: program.description,
    bullets: program.learnings.slice(0, 4),
  };

  return (
    <CourseHero
      title={program.title}
      subtitle={content.subtitle}
      bullets={content.bullets}
      duration={program.duration}
      level={program.level}
      discountText={discountText}
      price={program.salePrice}
      originalPrice={program.listPrice}
      courseName={program.title}
      categoryLabel={categoryLabels[program.category]}
      formSlot={
        <EnrollmentForm
          courseName={program.title}
          price={program.salePrice}
          originalPrice={program.listPrice}
          paymentLink={program.paymentLink}
        />
      }
    />
  );
}
