import * as React from "react";
import { cn } from "../index";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "./sheet";

type Edition = "herbal" | "cosmetology" | "vitality";

type EditionLink = {
  edition: Edition;
  href: string;
};

type NavLinkType = "reference" | "tool" | "protected";

type NavLink = {
  label: string;
  href: string;
  /** Determines visual treatment. Defaults to "reference". */
  type?: NavLinkType;
};

type EditionNavigationProps = {
  activeEdition: Edition;
  editionLinks: EditionLink[];
  links: NavLink[];
  activePathname?: string;
  className?: string;
  authSlot?: React.ReactNode;
  themeToggleSlot?: React.ReactNode;
  viewModeSlot?: React.ReactNode;
  searchSlot?: React.ReactNode;
};

const editionLabels: Record<Edition, string> = {
  herbal: "Herbal",
  cosmetology: "Cosmetology",
  vitality: "Vitality",
};

function isActiveLink(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

export type { NavLink, NavLinkType, EditionLink, Edition as NavigationEdition };

/**
 * Build a context-aware edition URL. When on an ingredient detail page,
 * preserve the ingredient path in the target edition. Otherwise, link to root.
 */
function getEditionHref(baseHref: string, pathname?: string): string {
  if (!pathname) return baseHref;
  // Match /ingredients/[slug] (herbal/cosmetology pattern)
  const ingredientMatch = pathname.match(/^\/ingredients\/([^/]+)/);
  if (ingredientMatch) {
    return `${baseHref}/ingredients/${ingredientMatch[1]}`;
  }
  // Match /encyclopedia/[slug] (vitality pattern)
  const encyclopediaMatch = pathname.match(/^\/encyclopedia\/([^/]+)/);
  if (encyclopediaMatch) {
    return `${baseHref}/ingredients/${encyclopediaMatch[1]}`;
  }
  return baseHref;
}

export function EditionNavigation({
  activeEdition,
  editionLinks,
  links,
  activePathname,
  className,
  authSlot,
  themeToggleSlot,
  viewModeSlot,
  searchSlot,
}: EditionNavigationProps) {
  const logoHref = editionLinks.find((item) => item.edition === activeEdition)?.href ?? "/";

  return (
    <header className={cn("sticky top-0 z-40 border-b bg-background/95 backdrop-blur", className)}>

      {/* ── Row 1: Brand + Edition switcher + controls ── */}
      <div className="mx-auto flex h-40 w-full max-w-6xl items-center px-6">

        {/* Logo — centered in the available space */}
        <div className="flex flex-1 items-center justify-center">
          <a
            href={logoHref}
            className="flex items-center gap-1.5 transition-opacity hover:opacity-90"
          >
            <img src="/images/logo/sprite_10_bg_removed.png" alt="Flurish Nourish Purpose" className="h-36 w-auto object-contain dark:contrast-125 dark:brightness-110" />
            <span className="sr-only">Flurish Nourish Purpose</span>
          </a>
        </div>

        {/* Right-side controls */}
        <div className="flex shrink-0 items-center gap-3 self-end pb-2">

          {/* Edition switcher (desktop) */}
          <div className="hidden items-center gap-1.5 md:flex">
            {searchSlot && <div className="mr-1 shrink-0">{searchSlot}</div>}
            {editionLinks.map((item) => {
              const isActive = item.edition === activeEdition;
              const href = isActive ? item.href : getEditionHref(item.href, activePathname);
              return (
                <a
                  key={item.edition}
                  href={href}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  {editionLabels[item.edition]}
                </a>
              );
            })}
          </div>

          {/* Theme toggle */}
          {themeToggleSlot}

          {/* View mode toggle */}
          {viewModeSlot}

          {/* Auth slot (desktop) */}
          <div className="hidden md:flex">{authSlot}</div>

          {/* Mobile hamburger → Sheet drawer */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground md:hidden"
                aria-label="Open navigation menu"
              >
                <MenuIcon />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-logo, var(--font-heading))" }}
                >
                  Flurish Nourish Purpose
                </SheetTitle>
              </SheetHeader>
              {searchSlot && <div className="mt-4 px-1">{searchSlot}</div>}
              {viewModeSlot && <div className="mt-4 px-1">{viewModeSlot}</div>}
              <nav className="mt-6 flex flex-col gap-1">
                {links.map((link) => {
                    const linkType = link.type ?? "reference";
                    return (
                    <SheetClose asChild key={link.href}>
                      <a
                        href={link.href}
                      aria-current={activePathname && isActiveLink(activePathname, link.href) ? "page" : undefined}
                        className={cn(
                          "rounded-md px-3 py-2 text-sm transition-colors",
                        activePathname && isActiveLink(activePathname, link.href)
                            ? "bg-primary/10 font-medium text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          linkType === "tool" && !(activePathname && isActiveLink(activePathname, link.href)) &&
                            "font-medium text-foreground/80",
                          linkType === "protected" && !(activePathname && isActiveLink(activePathname, link.href)) &&
                            "opacity-70"
                        )}
                      >
                        {linkType === "tool" && (
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary/60 align-middle" aria-hidden="true" />
                        )}
                        {link.label}
                      </a>
                    </SheetClose>
                    );
                })}
              </nav>
              <div className="mt-6 border-t pt-4">
                <p className="mb-2 px-3 text-xs font-medium text-muted-foreground">Editions</p>
                <div className="flex flex-col gap-1">
                  {editionLinks.map((item) => {
                    const isActive = item.edition === activeEdition;
                    const href = isActive ? item.href : getEditionHref(item.href, activePathname);
                    return (
                      <SheetClose asChild key={item.edition}>
                        <a
                          href={href}
                          className={cn(
                            "rounded-md px-3 py-2 text-sm transition-colors",
                            isActive
                              ? "bg-primary/10 font-medium text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {editionLabels[item.edition]}
                        </a>
                      </SheetClose>
                    );
                  })}
                </div>
              </div>
              {authSlot && (
                <div className="mt-4 border-t px-3 pt-4">{authSlot}</div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* ── Row 2: Nav links + Search (desktop only) ── */}
      <div className="hidden border-t border-border/40 md:block">
        <div className="mx-auto flex h-10 w-full max-w-6xl items-center px-6">
          <nav className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto">
            {links.map((link) => {
              const linkType = link.type ?? "reference";
              return (
              <a
                key={link.href}
                href={link.href}
                aria-current={activePathname && isActiveLink(activePathname, link.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] transition-colors",
                  activePathname && isActiveLink(activePathname, link.href)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                  linkType === "tool" && !(activePathname && isActiveLink(activePathname, link.href)) &&
                    "font-medium text-foreground/80",
                  linkType === "protected" && !(activePathname && isActiveLink(activePathname, link.href)) &&
                    "opacity-70"
                )}
              >
                {linkType === "tool" && (
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-primary/60 align-middle" aria-hidden="true" />
                )}
                {link.label}
              </a>
              );
            })}
          </nav>
        </div>
      </div>

    </header>
  );
}
