export interface ExperienceItem {
  id: string;
  role: string;
  organizationOrProject: string;
  contextLabel: string;
  duration?: string;
  summary: string;
}

export const experiences: ReadonlyArray<ExperienceItem> = [
  {
    id: "freelance-pdn",
    role: "Freelance Software Developer",
    organizationOrProject: "PDN Progress Tracker",
    contextLabel: "Project",
    summary:
      "Developed a production application for infrastructure project monitoring, including authentication, role-based workflows, progress tracking, reporting, and deployment.",
  },
  {
    id: "repliq-intern",
    role: "Full-Stack Development Intern",
    organizationOrProject: "RepliQ Automations",
    contextLabel: "Organization",
    duration: "March 2026 – August 2026",
    summary:
      "Contributed to full-stack application development using Next.js, REST APIs, authentication workflows, third-party integrations, and exploration of generative AI features.",
  },
];

