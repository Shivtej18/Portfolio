import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  label: string;
  tone?: "accent" | "neutral";
  pulse?: boolean;
  className?: string;
}

export function StatusIndicator({
  label,
  tone = "accent",
  pulse = false,
  className,
}: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-1 font-mono text-xs tracking-wide text-text-secondary",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {pulse && tone === "accent" ? (
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            tone === "accent" ? "bg-accent" : "bg-text-muted"
          )}
        />
      </span>
      <span>{label}</span>
    </span>
  );
}
