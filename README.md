# Portfolio — Shivtej Jayprakash Patil

Personal developer portfolio built with Next.js App Router, React, TypeScript (strict mode), and Tailwind CSS v4.

## Technology Stack

- **Framework:** Next.js (App Router)
- **UI Runtime:** React
- **Language:** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Fonts:** Geist & JetBrains Mono via `next/font/local` (self-hosted `.woff2`)
- **Icons:** Lucide React
- **Tooling:** pnpm, ESLint, Prettier (`prettier-plugin-tailwindcss`)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command             | Description                                    |
| :------------------ | :--------------------------------------------- |
| `pnpm dev`          | Start Next.js development server               |
| `pnpm build`        | Create production build                        |
| `pnpm start`        | Start production server                        |
| `pnpm lint`         | Run ESLint                                     |
| `pnpm typecheck`    | Run TypeScript compiler check (`tsc --noEmit`) |
| `pnpm format`       | Format files with Prettier                     |
| `pnpm format:check` | Check formatting without modifying files       |

## Documentation

- [Design System](docs/DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
