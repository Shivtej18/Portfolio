import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const hasAnyContact = Boolean(
    siteConfig.email || siteConfig.links.github || siteConfig.links.linkedin
  );

  return (
    <Section id="contact" bordered>
      <Container size="narrow" className="space-y-6">
        <SectionHeading
          eyebrow="05 // Contact"
          title="Have something interesting to build?"
          description="I'm open to software engineering opportunities, collaborations, and interesting technical challenges."
        />

        {hasAnyContact ? (
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {siteConfig.email ? (
              <>
                <TextLink
                  href={`mailto:${siteConfig.email}`}
                  className="font-mono text-sm"
                >
                  {siteConfig.email}
                </TextLink>
                <CopyButton
                  value={siteConfig.email}
                  label="Copy email"
                  copiedLabel="Email copied"
                />
              </>
            ) : null}

            {siteConfig.links.github ? (
              <TextLink
                href={siteConfig.links.github}
                external
                className="font-mono text-sm"
              >
                GitHub
              </TextLink>
            ) : null}

            {siteConfig.links.linkedin ? (
              <TextLink
                href={siteConfig.links.linkedin}
                external
                className="font-mono text-sm"
              >
                LinkedIn
              </TextLink>
            ) : null}
          </div>
        ) : (
          <p className="border-border bg-surface text-text-muted rounded-md border px-4 py-3 font-mono text-xs leading-relaxed">
            Direct email, GitHub, and LinkedIn links will appear here once
            configured in{" "}
            <code className="text-text-secondary">src/config/site.ts</code>.
          </p>
        )}
      </Container>
    </Section>
  );
}

