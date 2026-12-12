import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  bordered?: boolean;
  spacing?: "default" | "compact" | "hero";
  className?: string;
}

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-16 md:py-24",
  compact: "py-12 md:py-16",
  hero: "pt-14 pb-20 md:pt-24 md:pb-28",
};

export function Section({
  id,
  children,
  bordered = false,
  spacing = "default",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClasses[spacing],
        bordered && "border-t border-border",
        className
      )}
    >
      {children}
    </section>
  );
}
