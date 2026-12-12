import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";

const colorTokens = [
  { name: "background", hex: "#0B0D0E", className: "bg-background" },
  { name: "surface", hex: "#111416", className: "bg-surface" },
  {
    name: "surface-elevated",
    hex: "#171B1E",
    className: "bg-surface-elevated",
  },
  { name: "text-primary", hex: "#EAE6DC", className: "bg-text-primary" },
  { name: "text-secondary", hex: "#A3A19B", className: "bg-text-secondary" },
  { name: "text-muted", hex: "#86847E", className: "bg-text-muted" },
  { name: "accent", hex: "#E7653B", className: "bg-accent" },
  { name: "accent-hover", hex: "#F07A54", className: "bg-accent-hover" },
  { name: "border", hex: "#25282A", className: "bg-border" },
  {
    name: "border-interactive",
    hex: "#55595E",
    className: "bg-border-interactive",
  },
] as const;

export default function DesignSystemPreviewPage() {
  return (
    <>
      <Section spacing="hero">
        <Container>
          <div className="max-w-3xl space-y-6">
            <StatusIndicator label={siteConfig.availability} pulse />
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Phase 2 // Design System Preview
              </p>
              <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-text-primary">
                {siteConfig.name}
              </h1>
              <p className="max-w-2xl text-base leading-[1.65] text-text-secondary md:text-lg">
                Temporary design system preview validating typography scale,
                semantic color tokens, layout primitives, navigation, and footer
                before Phase 3 homepage implementation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href="#tokens" variant="primary" size="lg">
                Inspect Tokens
              </Button>
              <Button href="#components" variant="secondary" size="lg">
                View Components
              </Button>
              <Button href="#layout-preview" variant="ghost" size="lg">
                Layout Widths
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="tokens" bordered>
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="01 // Color System"
            title="Semantic Color Tokens"
            description="Minimal dark palette with warm ivory typography, burnt orange accents, and WCAG 2.2 AA contrast pairings."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {colorTokens.map((token) => (
              <div
                key={token.name}
                className="rounded-md border border-border bg-surface p-3.5"
              >
                <div
                  className={`mb-3 h-14 w-full rounded-sm border border-border ${token.className}`}
                  aria-hidden="true"
                />
                <p className="font-mono text-xs font-medium text-text-primary">
                  {token.name}
                </p>
                <p className="mt-0.5 font-mono text-xs text-text-muted">
                  {token.hex}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="typography" bordered>
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="02 // Typography"
            title="Type Hierarchy & Scale"
            description="Geist for editorial headings and body copy; JetBrains Mono for technical labels, metadata, and code."
          />

          <div className="divide-y divide-border rounded-md border border-border bg-surface">
            <div className="space-y-2 p-6">
              <p className="font-mono text-xs text-text-muted">
                HERO DISPLAY // clamp(2.25rem, 5vw, 3.75rem)
              </p>
              <p className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-text-primary">
                Backend systems built for production.
              </p>
            </div>

            <div className="space-y-2 p-6">
              <p className="font-mono text-xs text-text-muted">
                PAGE HEADING // clamp(1.875rem, 3.5vw, 2.75rem)
              </p>
              <p className="text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-text-primary">
                Case Study Architecture
              </p>
            </div>

            <div className="space-y-2 p-6">
              <p className="font-mono text-xs text-text-muted">
                SECTION HEADING // clamp(1.5rem, 2.5vw, 2rem)
              </p>
              <p className="text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.2] font-semibold tracking-[-0.015em] text-text-primary">
                Selected Engineering Work
              </p>
            </div>

            <div className="space-y-2 p-6">
              <p className="font-mono text-xs text-text-muted">
                SUBHEADING // text-lg md:text-xl
              </p>
              <p className="text-lg leading-snug font-medium tracking-[-0.01em] text-text-primary md:text-xl">
                Role-based access control and PostgreSQL schema design
              </p>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="space-y-2">
                <p className="font-mono text-xs text-text-muted">
                  BODY // 1rem / 1.65
                </p>
                <p className="text-base leading-[1.65] text-text-secondary">
                  Readable body copy using Geist with generous line height and
                  high contrast warm ivory/stone tones for extended case study
                  reading.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-text-muted">
                  SMALL & METADATA // 0.875rem & 0.75rem mono
                </p>
                <p className="text-sm leading-relaxed text-text-secondary">
                  Supporting caption and secondary details in Geist 14px.
                </p>
                <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                  EYEBROW // JETBRAINS MONO UPPERCASE
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="components" bordered>
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="03 // UI Primitives"
            title="Buttons, Links & Indicators"
            description="Interactive controls with accessible contrast, clear hover/active states, and keyboard focus rings."
            action={{ label: "Inspect Layout", href: "#layout-preview" }}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-5 rounded-md border border-border bg-surface p-6">
              <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                Button Variants & Sizes
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="md">
                  Primary Action
                </Button>
                <Button variant="secondary" size="md">
                  Secondary
                </Button>
                <Button variant="ghost" size="md">
                  Ghost
                </Button>
                <Button variant="primary" size="md" disabled>
                  Disabled
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                <Button variant="secondary" size="sm">
                  Small (sm)
                </Button>
                <Button variant="secondary" size="md">
                  Medium (md)
                </Button>
                <Button variant="secondary" size="lg">
                  Large (lg)
                </Button>
              </div>
            </div>

            <div className="space-y-5 rounded-md border border-border bg-surface p-6">
              <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                Status Indicators, Links & Copy Control
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <StatusIndicator label="Production" tone="accent" pulse />
                <StatusIndicator label="Open Source" tone="neutral" />
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <TextLink href="#tokens">Internal anchor link</TextLink>
                <TextLink href="https://nextjs.org" external>
                  External link
                </TextLink>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                <CopyButton
                  value="shivtej.patil"
                  label="Copy wordmark"
                  copiedLabel="Copied wordmark"
                />
                <CopyButton
                  value={siteConfig.email}
                  label="Copy email"
                  unavailableLabel="Email pending"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="layout-preview" bordered spacing="compact">
        <Container className="space-y-6">
          <SectionHeading
            eyebrow="04 // Layout Primitives"
            title="Container Widths"
            description="Default container (max-w-6xl / 1152px) compared against narrow editorial container (max-w-3xl / 768px)."
          />
          <div className="rounded-md border border-border bg-surface p-5">
            <p className="font-mono text-xs text-text-secondary">
              Default Container — max-w-6xl (1152px)
            </p>
          </div>
        </Container>
        <Container size="narrow" className="mt-4">
          <div className="rounded-md border border-border-interactive bg-surface-elevated p-5">
            <p className="font-mono text-xs text-text-primary">
              Narrow Editorial Container — max-w-3xl (768px)
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
