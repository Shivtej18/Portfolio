<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio Project Conventions

- **Architecture:** Static-first Next.js App Router with Server Components by default. Isolate `"use client"` strictly to interactive leaf components.
- **Styling:** Tailwind CSS v4 with semantic tokens defined in `src/app/globals.css` (`docs/DESIGN.md`). Avoid arbitrary hex values where a semantic token exists.
- **Fonts:** Self-hosted `Geist` (`--font-geist-sans`) and `JetBrains Mono` (`--font-jetbrains-mono`) via `next/font/local`.
- **TypeScript:** `strict: true` and `noUncheckedIndexedAccess: true`. Avoid `any` and unnecessary type assertions.
- **Content & Config:** Personal metadata lives in `src/config/site.ts`; do not hardcode personal info or invent placeholder URLs across components.
