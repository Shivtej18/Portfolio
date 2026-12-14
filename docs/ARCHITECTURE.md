# Architecture

## Overview

Static-first Next.js App Router portfolio using React Server Components by default.

## Principles

- **Server Components by Default:** Only add `"use client"` at leaf boundaries that require browser APIs or interactive state.
- **Centralized Configuration & Content:** Owner details, navigation items, and feature availability live in `src/config/site.ts`. Typed portfolio content lives in `src/content/`.
- **Strict TypeScript:** `strict: true` and `noUncheckedIndexedAccess: true`. No `any` or unnecessary type assertions.
- **Deferred Heavy Dependencies:** 3D (`three`, `@react-three/fiber`, `@react-three/drei`) and animation (`motion`) dependencies remain deferred until Phases 4 and 6.
- **Phase 4 3D Plan:** The hero visual will use an optimized custom GLB model of a stylized developer sitting at a desk (replacing the earlier retro computer concept), loaded lazily in Phase 4 inside the reserved `aspect-[4/3]` container in `HeroSection.tsx`.

## Server / Client Component Boundaries (Phase 3)

- **Server Components:**
  - `src/app/layout.tsx` (Root shell, skip link, `<main>`, fonts)
  - `src/app/page.tsx` (Composes homepage sections)
  - `src/components/layout/{Navbar,Footer}.tsx`
  - `src/components/sections/{HeroSection,ProjectsSection,CapabilitiesSection,ExperienceSection,CurrentlyExploringSection,ContactSection}.tsx`
  - `src/components/ui/{Container,Section,SectionHeading,Button,TextLink,StatusIndicator}.tsx`
- **Client Components (`"use client"`):**
  - `src/components/layout/MobileNav.tsx` (Native `<dialog>` `showModal()` top-layer drawer, `Tab`/`Shift+Tab` focus trap, `Escape`/resize handling, focus restoration, body scroll lock)
  - `src/components/ui/CopyButton.tsx` (`navigator.clipboard` interaction & live feedback)

## Current Structure (Phase 3)

```text
Portfolio/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN.md
│   └── ROADMAP.md
├── public/
├── src/
│   ├── app/
│   │   ├── fonts/
│   │   │   ├── LICENSES.md
│   │   │   ├── geist-latin-wght-normal.woff2
│   │   │   └── jetbrains-mono-latin-wght-normal.woff2
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── CapabilitiesSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── CurrentlyExploringSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   └── ProjectsSection.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Container.tsx
│   │       ├── CopyButton.tsx
│   │       ├── Section.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── StatusIndicator.tsx
│   │       └── TextLink.tsx
│   ├── config/
│   │   └── site.ts
│   ├── content/
│   │   ├── capabilities.ts
│   │   ├── experience.ts
│   │   └── projects.ts
│   └── lib/
│       └── utils.ts
├── .prettierignore
├── .prettierrc
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```
