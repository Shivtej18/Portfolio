import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  showExternalIcon?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function TextLink({
  href,
  children,
  external = false,
  showExternalIcon = external,
  className,
  "aria-label": ariaLabel,
}: TextLinkProps) {
  const classes = cn(
    "text-text-primary hover:text-accent inline-flex items-center gap-1 underline decoration-border-interactive underline-offset-4 transition-colors duration-150 hover:decoration-accent",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        <span>{children}</span>
        {showExternalIcon ? (
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : null}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {children}
    </Link>
  );
}
