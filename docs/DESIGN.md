# Design System

Single source of truth for visual tokens, typography, spacing, components, and accessibility rules.

## Color Tokens

Defined as CSS custom properties in `src/app/globals.css` and exposed to Tailwind CSS v4 via `@theme inline`:

| Token                | CSS Variable            | Hex / Value             | Usage                                     |
| :------------------- | :---------------------- | :---------------------- | :---------------------------------------- |
| `background`         | `--bg-primary`          | `#0B0D0E`               | Page background                           |
| `surface`            | `--bg-surface`          | `#111416`               | Cards, panels, secondary surfaces         |
| `surface-elevated`   | `--bg-surface-elevated` | `#171B1E`               | Hover/elevated surfaces                   |
| `text-primary`       | `--text-primary`        | `#EAE6DC`               | Headings and primary body copy            |
| `text-secondary`     | `--text-secondary`      | `#A3A19B`               | Supporting body copy, captions            |
| `text-muted`         | `--text-muted`          | `#86847E`               | Subtle technical labels (≥ 4.9:1 on dark) |
| `accent`             | `--accent-primary`      | `#E7653B`               | Primary actions, active indicators        |
| `accent-hover`       | `--accent-hover`        | `#F07A54`               | Hover state for accent elements           |
| `accent-subtle`      | `--accent-subtle`       | `rgb(231 101 59 / 0.1)` | Selection & subtle accent highlight       |
| `border`             | `--border-subtle`       | `#25282A`               | Subtle structural hairlines and dividers  |
| `border-interactive` | `--border-interactive`  | `#55595E`               | Interactive boundaries (≥ 3:1 contrast)   |
| `focus`              | `--focus-ring`          | `#E7653B`               | Keyboard `:focus-visible` outlines        |

## Typography Scale

- **Sans (`font-sans`):** `Geist` (self-hosted variable font) — headings and body copy.
- **Mono (`font-mono`):** `JetBrains Mono` (self-hosted variable font) — wordmark, navigation, technical metadata, eyebrow labels.

| Role                   | Size / Fluid Scale                | Line Height | Tracking           | Font           |
| :--------------------- | :-------------------------------- | :---------- | :----------------- | :------------- |
| Hero Display           | `clamp(2.25rem, 5vw, 3.75rem)`    | `1.08`      | `-0.025em`         | Geist SemiBold |
| Page Heading (`h1`)    | `clamp(1.875rem, 3.5vw, 2.75rem)` | `1.15`      | `-0.02em`          | Geist SemiBold |
| Section Heading (`h2`) | `clamp(1.5rem, 2.5vw, 2rem)`      | `1.20`      | `-0.015em`         | Geist SemiBold |
| Subheading (`h3`)      | `1.125rem – 1.25rem`              | `snug`      | `-0.01em`          | Geist Medium   |
| Body                   | `1rem` (`16px`)                   | `1.65`      | normal             | Geist Regular  |
| Small                  | `0.875rem` (`14px`)               | `relaxed`   | normal             | Geist Regular  |
| Eyebrow / Metadata     | `0.75rem` (`12px`)                | `normal`    | `0.12em` (eyebrow) | JetBrains Mono |

## Layout & Spacing Conventions

- **Default Container (`Container`):** `max-w-6xl` (`1152px`), horizontal padding `px-5 sm:px-6 lg:px-8`.
- **Narrow Container (`Container size="narrow"`):** `max-w-3xl` (`768px`) for editorial reading.
- **Section Spacing (`Section`):** `default` (`py-16 md:py-24`), `compact` (`py-12 md:py-16`), `hero` (`pt-14 pb-20 md:pt-24 md:pb-28`).
- **Border Radius:** `rounded-md` (`0.375rem`) for buttons/cards, `rounded-sm` (`0.25rem`) for tags/swatches.

## Component Interaction & Accessibility Rules (WCAG 2.2 AA Target)

- **Solid Accent Buttons (`Button variant="primary"`):** Use `#0B0D0E` text on `#E7653B` (5.86:1 contrast). Never use white or `#EAE6DC` on `#E7653B`.
- **Focus Indicators:** Global `:focus-visible` 2px solid `#E7653B` with `2px` offset.
- **Interactive Boundaries:** Secondary buttons and controls use `border-border-interactive` (`#55595E`).
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables smooth scrolling, animations, and transitions globally.

## Hero 3D Visual Direction (Phase 4 Target)

- **Concept:** A simple stylized 3D developer sitting at a minimal desk writing code (hoodie, single monitor, keyboard and mouse, office chair, subtle warm orange lighting).
- **Exclusions:** No floating technology logos, server racks, complex environments, neon lighting, or decorative particles.
- **Phase 3 State:** Reserved `aspect-[4/3]` placeholder in `HeroSection.tsx` to prevent layout shift when the GLB + React Three Fiber scene is integrated in Phase 4.
