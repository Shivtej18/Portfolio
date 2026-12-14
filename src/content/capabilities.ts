export interface CapabilityItem {
  index: string;
  id: "fullstack" | "backend" | "infrastructure";
  title: string;
  description: string;
  technologies: ReadonlyArray<string>;
}

export interface ExploringItem {
  title: string;
  description: string;
}

export const capabilities: ReadonlyArray<CapabilityItem> = [
  {
    index: "01",
    id: "fullstack",
    title: "Full-Stack Development",
    description:
      "Building responsive web applications with modern frontend frameworks, backend APIs, authentication, and databases.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    id: "backend",
    title: "Backend Engineering",
    description:
      "Developing REST APIs, relational data models, authorization systems, and reliable application workflows.",
    technologies: ["Node.js", "PostgreSQL", "Prisma", "Auth.js", "Redis"],
  },
  {
    index: "03",
    id: "infrastructure",
    title: "Infrastructure & Deployment",
    description:
      "Containerizing applications, configuring deployment environments, managing reverse proxies, and implementing CI/CD workflows.",
    technologies: ["Docker", "Caddy", "Linux", "GitHub Actions"],
  },
];

export const exploringTopics: ReadonlyArray<ExploringItem> = [
  {
    title: "Backend engineering and system design",
    description:
      "Data modeling, API boundaries, and fault-tolerant service patterns.",
  },
  {
    title: "Reliable distributed applications",
    description:
      "Queues, idempotency, background workers, and failure recovery.",
  },
  {
    title: "AI agents and automation",
    description:
      "Tool-using agent workflows, structured outputs, and developer tooling.",
  },
  {
    title: "Data structures and algorithms",
    description:
      "Core algorithmic problem solving and complexity fundamentals.",
  },
];

