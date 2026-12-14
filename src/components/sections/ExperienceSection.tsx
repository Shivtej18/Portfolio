import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" bordered>
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="03 // Experience"
          title="Professional Experience"
          description="Hands-on engineering across freelance production delivery and internship work."
        />

        <div className="border-border divide-border divide-y border-y">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="grid gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="space-y-1.5 md:col-span-5">
                <h3 className="text-text-primary text-lg font-medium tracking-tight">
                  {exp.role}
                </h3>
                <p className="text-accent font-mono text-xs">
                  {exp.contextLabel}: {exp.organizationOrProject}
                </p>
                {exp.duration ? (
                  <p className="text-text-muted font-mono text-xs">
                    {exp.duration}
                  </p>
                ) : null}
              </div>

              <div className="md:col-span-7">
                <p className="text-text-secondary text-sm leading-[1.65] md:text-base">
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

