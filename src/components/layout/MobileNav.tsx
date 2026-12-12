"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflowRef = useRef<string>("");
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      wasOpenRef.current = true;
      previousOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      if (!dialog.open) {
        dialog.showModal();
      }
      closeRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Tab") return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      const mediaQuery = window.matchMedia("(min-width: 768px)");
      const handleMediaChange = (event: MediaQueryListEvent) => {
        if (event.matches) {
          setOpen(false);
        }
      };

      dialog.addEventListener("keydown", handleKeyDown);
      mediaQuery.addEventListener("change", handleMediaChange);
      return () => {
        dialog.removeEventListener("keydown", handleKeyDown);
        mediaQuery.removeEventListener("change", handleMediaChange);
        document.body.style.overflow = previousOverflowRef.current;
      };
    }

    if (dialog.open) {
      dialog.close();
    }
    document.body.style.overflow = previousOverflowRef.current;

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);

  function handleCancel(event: React.SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    setOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-interactive bg-surface text-text-primary transition-colors duration-150 hover:bg-surface-elevated"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onCancel={handleCancel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-background p-0 text-text-primary backdrop:bg-transparent md:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-mono text-sm font-medium tracking-tight text-text-primary transition-colors hover:text-accent"
            >
              {siteConfig.wordmark}
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-interactive bg-surface text-text-primary transition-colors duration-150 hover:bg-surface-elevated"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8"
          >
            <ul className="space-y-2">
              {siteConfig.navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-md px-3 font-mono text-base text-text-primary transition-colors hover:bg-surface hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                {siteConfig.resumeUrl ? (
                  <Link
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-md px-3 font-mono text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
                  >
                    Résumé
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="flex min-h-12 items-center justify-between rounded-md px-3 font-mono text-sm text-text-muted"
                  >
                    <span>Résumé</span>
                    <span className="rounded-sm border border-border px-2 py-0.5 text-[11px]">
                      Pending PDF
                    </span>
                  </span>
                )}
              </li>
            </ul>

            <div className="space-y-3 border-t border-border pt-6">
              <Button
                href={siteConfig.contactHref}
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Contact
              </Button>
              <p className="text-center font-mono text-xs text-text-muted">
                Command palette (Ctrl+K) arrives in Phase 6
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
