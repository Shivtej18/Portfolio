import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { exploringTopics } from "@/content/capabilities";

export function CurrentlyExploringSection() {
  return (
    <Section bordered spacing="compact">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="04 // Learning & Focus"
          title="Currently Exploring"
          description="Areas of ongoing study and engineering practice."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {exploringTopics.map((topic) => (
            <div
              key={topic.title}
              className="border-border bg-surface space-y-1.5 rounded-md border p-5"
            >
              <h3 className="text-text-primary text-base font-medium">
                {topic.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

