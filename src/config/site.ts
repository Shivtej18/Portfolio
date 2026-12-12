export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  wordmark: "shivtej.patil",
  name: "Shivtej Jayprakash Patil",
  role: "Full-Stack Developer — Backend Engineering Focus",
  tagline:
    "Final-year B.Tech CSE student building production web applications, backend systems, and self-hosted infrastructure.",
  closingStatement:
    "Built with Next.js App Router, TypeScript, and Tailwind CSS.",
  availability: "Open to Backend / Full-Stack SWE roles",
  copyrightYear: 2026,
  /**
   * Placeholder values until finalized domain, email, resume, and social URLs are provided.
   * Components must check for null before rendering functional links.
   */
  url: null as string | null,
  email: null as string | null,
  resumeUrl: null as string | null,
  links: {
    github: null as string | null,
    linkedin: null as string | null,
  },
  navItems: [
    { label: "Projects", href: "#tokens" },
    { label: "Experience", href: "#typography" },
    { label: "About", href: "#components" },
  ] satisfies ReadonlyArray<NavItem>,
  contactHref: "#layout-preview",
} as const;
