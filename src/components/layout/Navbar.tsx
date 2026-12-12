import Link from "next/link";
import { Search } from "lucide-react";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight text-text-primary transition-colors duration-150 hover:text-accent"
        >
          {siteConfig.wordmark}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <ul className="flex items-center gap-6">
            {siteConfig.navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="font-mono text-xs tracking-wide text-text-secondary transition-colors duration-150 hover:text-text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className="h-4 w-px bg-border"
            role="separator"
            aria-orientation="vertical"
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Command palette preview — interactive search arrives in Phase 6"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-2.5 font-mono text-xs text-text-muted opacity-75"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="rounded-sm border border-border bg-background px-1.5 py-0.5 text-[10px]">
                Ctrl K
              </kbd>
            </button>

            {siteConfig.resumeUrl ? (
              <Button
                href={siteConfig.resumeUrl}
                external
                variant="ghost"
                size="sm"
                className="font-mono"
              >
                Résumé
              </Button>
            ) : (
              <span
                aria-disabled="true"
                title="Résumé PDF will be linked once provided"
                className="inline-flex h-9 items-center px-2.5 font-mono text-xs text-text-muted"
              >
                Résumé
              </span>
            )}

            <Button href={siteConfig.contactHref} variant="primary" size="sm">
              Contact
            </Button>
          </div>
        </nav>

        <MobileNav />
      </Container>
    </header>
  );
}
