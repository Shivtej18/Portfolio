import { Container as ContainerIcon, Layers, Server } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities, type CapabilityItem } from "@/content/capabilities";

const iconMap: Record<CapabilityItem["id"], typeof Layers> = {
  fullstack: Layers,
  backend: Server,
  infrastructure: ContainerIcon,
};

export function CapabilitiesSection() {
  return (
    <Section id="about" bordered>
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="02 // Capabilities"
          title="What I Do"
          description="Practical engineering across application development, backend data models, and self-hosted deployment."
        />

        <div className="border-border divide-border divide-y border-y">
          {capabilities.map((item) => {
            const Icon = iconMap[item.id];
            return (
              <div
                key={item.id}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="text-accent font-mono text-xs">
                    {item.index}
                  </span>
                  <Icon
                    className="text-text-muted h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-text-primary text-lg font-medium tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-text-secondary text-sm leading-relaxed md:col-span-5 md:text-base">
                  {item.description}
                </p>

                <div className="md:col-span-3 md:text-right">
                  <p className="text-text-muted font-mono text-xs leading-relaxed">
                    {item.technologies.join(" · ")}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

