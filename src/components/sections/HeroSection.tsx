import { ArrowRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <Section spacing="hero">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <StatusIndicator
              label="Open to software engineering opportunities"
              pulse
            />

            <div className="space-y-3">
              <h1 className="text-text-primary text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.025em]">
                Hey, I&apos;m Shivtej.
              </h1>
              <p className="text-accent font-mono text-sm leading-relaxed md:text-base">
                Full-Stack Developer with a focus on Backend Engineering.
              </p>
            </div>

            <p className="text-text-secondary max-w-xl text-base leading-[1.65] md:text-lg">
              I build reliable web applications, backend systems, and
              production-ready software. I enjoy solving real-world problems
              through thoughtful engineering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href="#projects" variant="primary" size="lg">
                <span>Explore my work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              {siteConfig.resumeUrl ? (
                <Button
                  href={siteConfig.resumeUrl}
                  external
                  variant="secondary"
                  size="lg"
                >
                  View résumé
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              aria-label="Reserved area for Phase 4 interactive 3D developer character"
              className="border-border bg-surface relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-md border p-6"
            >
              <div
                aria-hidden="true"
                className="bg-accent-subtle pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full blur-2xl"
              />

              <div className="relative flex items-center justify-between">
                <span className="text-text-muted font-mono text-xs tracking-wider uppercase">
                  3D Scene // Phase 4
                </span>
                <Code2
                  className="text-accent h-4 w-4"
                  aria-hidden="true"
                />
              </div>

              <div className="relative my-auto py-4">
                <div className="border-border bg-background/80 mx-auto max-w-xs space-y-2 rounded-md border p-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="bg-accent h-2 w-2 rounded-full" />
                    <span className="bg-border-interactive h-2 w-2 rounded-full" />
                    <span className="bg-border h-2 w-2 rounded-full" />
                  </div>
                  <p className="text-text-primary font-mono text-xs">
                    $ workspace --scene developer
                  </p>
                  <p className="text-text-muted font-mono text-[11px] leading-relaxed">
                    Stylized 3D developer at desk · single monitor · warm
                    orange key light
                  </p>
                </div>
              </div>

              <div className="border-border relative flex items-center justify-between border-t pt-3 font-mono text-[11px]">
                <span className="text-text-muted">R3F + GLB Target</span>
                <span className="text-text-secondary">Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

