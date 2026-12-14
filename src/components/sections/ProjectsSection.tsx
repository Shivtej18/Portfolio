import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <Section id="projects" bordered>
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="01 // Selected Work"
          title="Selected Projects"
          description="Production systems and open-source contributions focused on backend architecture, workflows, and reliable deployment."
        />

        <div className="space-y-10">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="grid gap-8 rounded-md border border-border bg-surface p-6 md:p-8 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <div className="flex aspect-[16/10] flex-col justify-between rounded-md border border-border bg-surface-elevated p-5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-accent">
                      {`0${idx + 1} // PREVIEW`}
                    </span>
                    <span className="text-text-muted">{project.status}</span>
                  </div>

                  <div className="my-auto grid grid-cols-2 gap-2 py-3">
                    {project.previewModules.map((mod) => (
                      <div
                        key={mod}
                        className="rounded-sm border border-border bg-background/70 px-2.5 py-2 font-mono text-[11px] text-text-secondary"
                      >
                        {mod}
                      </div>
                    ))}
                  </div>

                  <p className="font-mono text-[11px] text-text-muted">
                    Screenshot placeholder · {project.title}
                  </p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className="space-y-2">
                  <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-text-primary md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary md:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                    {project.highlightsLabel}
                  </p>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <ul
                    aria-label={`${project.title} technology stack`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-border bg-background px-2 py-0.5 font-mono text-xs text-text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.repositoryUrl ? (
                    <TextLink
                      href={project.repositoryUrl}
                      external
                      className="font-mono text-xs"
                    >
                      GitHub Repository
                    </TextLink>
                  ) : (
                    <span className="font-mono text-xs text-text-muted">
                      Private production repository
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
