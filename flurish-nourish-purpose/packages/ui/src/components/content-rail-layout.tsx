"use client";

import * as React from "react";
import { cn } from "../index";

interface ContentRailLayoutProps {
  rail: React.ReactNode;
  children: React.ReactNode;
  railTitle?: string;
  railDescription?: string;
  mobileTabLabel?: string;
  railAriaLabel?: string;
  className?: string;
  railClassName?: string;
  railInnerClassName?: string;
  contentClassName?: string;
  /** When true the content wraps underneath the rail once it ends vertically, filling the full width. */
  wrapUnder?: boolean;
}

export function ContentRailLayout({
  rail,
  children,
  railTitle,
  railDescription,
  mobileTabLabel = "Filters",
  railAriaLabel,
  className,
  railClassName,
  railInnerClassName,
  contentClassName,
  wrapUnder = false,
}: ContentRailLayoutProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const railHeader = (railTitle || railDescription) ? (
    <div className="mb-4 space-y-1.5">
      {railTitle ? (
        <h2 className="font-heading text-lg font-semibold text-foreground">
          {railTitle}
        </h2>
      ) : null}
      {railDescription ? (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {railDescription}
        </p>
      ) : null}
    </div>
  ) : null;

  return (
    <>
      {/* Mobile hamburger menu */}
      <div ref={menuRef} className="relative md:hidden mb-4">
        <button
          type="button"
          aria-label={`Toggle ${mobileTabLabel.toLowerCase()}`}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/95 px-3 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-accent/50"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor" />
          </svg>
          {mobileTabLabel}
        </button>

        {menuOpen && (
          <div className="absolute left-0 top-full z-40 mt-2 w-[min(90vw,22rem)] max-h-[70vh] overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-xl">
            {railHeader}
            {rail}
          </div>
        )}
      </div>

      <div
        className={cn(
          "relative",
          wrapUnder
            ? "after:content-[''] after:block after:clear-both"
            : "md:grid md:grid-cols-[minmax(0,1fr)_minmax(18rem,20rem)] md:gap-8",
          className
        )}
      >
        <aside
          aria-label={railAriaLabel ?? railTitle ?? mobileTabLabel}
          className={cn(
            "hidden md:block",
            wrapUnder && "md:float-right md:w-80 md:ml-8 md:mb-4 md:-mt-2",
            railClassName
          )}
        >
          <div
            className={cn(
              "md:sticky md:top-24",
              railInnerClassName
            )}
          >
            {railHeader}
            {rail}
          </div>
        </aside>

        {wrapUnder ? (
          <>{children}</>
        ) : (
          <div className={cn("min-w-0 md:order-first", contentClassName)}>{children}</div>
        )}
      </div>
    </>
  );
}