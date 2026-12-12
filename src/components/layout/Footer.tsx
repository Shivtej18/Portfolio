import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";

export function Footer() {
  const socialLinks = [
    siteConfig.links.github
      ? { label: "GitHub", href: siteConfig.links.github, external: true }
      : null,
    siteConfig.links.linkedin
      ? { label: "LinkedIn", href: siteConfig.links.linkedin, external: true }
      : null,
    siteConfig.email
      ? {
          label: siteConfig.email,
          href: `mailto:${siteConfig.email}`,
          external: false,
        }
      : null,
  ].filter(Boolean) as ReadonlyArray<{
    label: string;
    href: string;
    external: boolean;
  }>;

  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="space-y-3 md:col-span-5">
            <Link
              href="/"
              className="inline-block font-mono text-sm font-medium tracking-tight text-text-primary transition-colors hover:text-accent"
            >
              {siteConfig.wordmark}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              {siteConfig.role}.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-text-muted">
              {siteConfig.closingStatement}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs tracking-[0.12em] text-text-muted uppercase">
              Navigation
            </p>
            <ul className="space-y-2">
              {siteConfig.navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.contactHref}
                  className="font-mono text-xs text-text-secondary transition-colors hover:text-text-primary"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="font-mono text-xs tracking-[0.12em] text-text-muted uppercase">
              Connect
            </p>
            {socialLinks.length > 0 ? (
              <ul className="space-y-2">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <TextLink
                      href={item.href}
                      external={item.external}
                      className="font-mono text-xs"
                    >
                      {item.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-mono text-xs leading-relaxed text-text-muted">
                GitHub, LinkedIn, and email links will appear here once
                configured in{" "}
                <code className="text-text-secondary">src/config/site.ts</code>.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-text-muted">
            © {siteConfig.copyrightYear} {siteConfig.name}
          </p>
          <p className="font-mono text-xs text-text-muted">
            {siteConfig.wordmark}
          </p>
        </div>
      </Container>
    </footer>
  );
}
