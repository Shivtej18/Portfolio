# Architecture

## Overview

Static-first Next.js App Router portfolio using React Server Components by default.

## Principles

- **Server Components by Default:** Only add `"use client"` at leaf boundaries that require browser APIs or interactive state.
- **Centralized Configuration & Content:** Owner details, navigation items, and feature availability live in `src/config/site.ts`.
- **Strict TypeScript:** `strict: true` and `noUncheckedIndexedAccess: true`. No `any` or unnecessary type assertions.
- **Deferred Heavy Dependencies:** 3D (`three`, `@react-three/fiber`, `@react-three/drei`) and animation (`motion`) dependencies remain deferred until Phases 4 and 6.

## Server / Client Component Boundaries (Phase 2)

- **Server Components:**
  - `src/app/layout.tsx` (Root shell, skip link, `<main>`, fonts)
  - `src/app/page.tsx` (Temporary design system preview)
  - `src/components/layout/Navbar.tsx` (Sticky header shell)
  - `src/components/layout/Footer.tsx` (Site footer)
  - `src/components/ui/{Container,Section,SectionHeading,Button,TextLink,StatusIndicator}.tsx`
- **Client Components (`"use client"`):**
  - `src/components/layout/MobileNav.tsx` (Native `<dialog>` `showModal()` top-layer drawer, `Tab`/`Shift+Tab` focus trap, `Escape`/resize handling, focus restoration, body scroll lock)
  - `src/components/ui/CopyButton.tsx` (`navigator.clipboard` interaction & live feedback)

## Current Structure (Phase 2)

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
