export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: string;
  description: string;
  highlightsLabel: string;
  highlights: ReadonlyArray<string>;
  stack: ReadonlyArray<string>;
  previewModules: ReadonlyArray<string>;
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: ReadonlyArray<ProjectItem> = [
  {
    slug: "pdn-progress-tracker",
    title: "PDN Progress Tracker",
    category: "Production Application / Freelance Project",
    status: "Flagship · Production",
    description:
      "A web-based project monitoring platform developed for the Water Resources Department, Satara, in collaboration with Vilas Patil Associates, to digitize infrastructure project monitoring workflows.",
    highlightsLabel: "Key Capabilities",
    highlights: [
      "Role-based access control across multi-level organizational workflows",
      "Tender and BOQ management",
      "Physical and financial progress tracking",
      "Chainage-based progress visualization",
      "Billing and reporting workflows",
      "Containerized production deployment with reverse proxy",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Docker",
      "Caddy",
    ],
    previewModules: [
      "RBAC & Hierarchy",
      "Tender & BOQ",
      "Chainage Progress",
      "Billing & Reports",
    ],
    featured: true,
  },
  {
    slug: "emitmail",
    title: "EmitMail",
    category: "Open-Source Contribution",
    status: "Open Source",
    description:
      "An open-source, self-hosted email service provider designed to provide developers with control over their email infrastructure.",
    highlightsLabel: "My Contributions",
    highlights: [
      "Dashboard development and UI improvements",
      "Domain verification and onboarding experience",
      "Mail authentication-related contributions (subject to commit history verification)",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    previewModules: [
      "Dashboard UI",
      "Domain Verification",
      "Onboarding Flow",
      "Auth & Delivery",
    ],
    repositoryUrl: "https://github.com/omkarbhosale-dev/emitmail",
    featured: true,
  },
];

