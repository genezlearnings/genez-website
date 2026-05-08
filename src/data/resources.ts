export type FreeGuide = {
  id: string;
  title: string;
  subtitle: string;
  pages: string;
  accent: "violet" | "emerald" | "amber" | "sky";
};

export const freeGuides: FreeGuide[] = [
  {
    id: "clinical-research-entry",
    title: "How to enter Clinical Research",
    subtitle: "Roles, pathways, and what hiring teams actually scan for on fresher resumes.",
    pages: "12-page PDF",
    accent: "violet",
  },
  {
    id: "cdm-basics",
    title: "CDM basics",
    subtitle: "EDC, queries, SDTM in plain English — perfect before your first live class.",
    pages: "10-page PDF",
    accent: "emerald",
  },
  {
    id: "interview-prep",
    title: "CDM interview prep cheatsheet",
    subtitle: "Questions, framing, and a 7-day plan to sound credible even as a beginner.",
    pages: "6-page PDF",
    accent: "amber",
  },
];

export type MiniVideo = {
  id: string;
  title: string;
  duration: string;
  description: string;
};

export const miniVideos: MiniVideo[] = [
  {
    id: "what-is-cdm",
    title: "What is Clinical Data Management?",
    duration: "~8 min",
    description: "A friendly overview for students who’ve never heard of CDM before.",
  },
  {
    id: "edc-queries",
    title: "EDC & queries in 5 minutes",
    duration: "~5 min",
    description: "Quick mental model of how data moves and why queries exist.",
  },
  {
    id: "day-in-life",
    title: "Day in the life: junior CDM associate",
    duration: "~10 min",
    description: "Realistic tasks, tools, and how teams collaborate.",
  },
];
