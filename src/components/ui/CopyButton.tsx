"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string | null;
  label?: string;
  copiedLabel?: string;
  unavailableLabel?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  unavailableLabel = "Unavailable",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const isDisabled = value === null || value.length === 0;

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={isDisabled}
      aria-live="polite"
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-md border border-border-interactive bg-surface px-3.5 font-mono text-xs text-text-primary transition-colors duration-150 hover:border-text-secondary hover:bg-surface-elevated disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      {copied ? (
        <Check
          className="h-3.5 w-3.5 shrink-0 text-accent"
          aria-hidden="true"
        />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>
        {isDisabled ? unavailableLabel : copied ? copiedLabel : label}
      </span>
    </button>
  );
}
