import { ArrowRight } from "lucide-react";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl space-y-2.5">
        {eyebrow ? (
          <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
            {eyebrow}
          </p>
        ) : null}
        <HeadingTag
          className={cn(
            "font-semibold text-text-primary",
            as === "h1"
              ? "text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.15] tracking-[-0.02em]"
              : "text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.2] tracking-[-0.015em]"
          )}
        >
          {title}
        </HeadingTag>
        {description ? (
          <p className="text-base leading-[1.65] text-text-secondary">
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="shrink-0">
          <TextLink
            href={action.href}
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide uppercase"
          >
            <span>{action.label}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TextLink>
        </div>
      ) : null}
    </div>
  );
}
