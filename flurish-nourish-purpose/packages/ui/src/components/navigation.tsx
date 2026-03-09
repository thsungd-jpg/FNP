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

type NavLink = {
  label: string;
  href: string;
};

type EditionNavigationProps = {
  activeEdition: Edition;
  editionLinks: EditionLink[];
  links: NavLink[];
  className?: string;
  /** Optional slot for user auth button (Sign In / Avatar) */
  authSlot?: React.ReactNode;
  /** Optional slot for theme toggle */
  themeToggleSlot?: React.ReactNode;
  /** Optional slot for search bar */
  searchSlot?: React.ReactNode;
};

const editionLabels: Record<Edition, string> = {
  herbal: "Herbal",
  cosmetology: "Cosmetology",
  vitality: "Vitality",
};

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

export function EditionNavigation({
  activeEdition,
  editionLinks,
  links,
  className,
  authSlot,
  themeToggleSlot,
  searchSlot,
}: EditionNavigationProps) {
  return (
    <header className={cn("sticky top-0 z-40 border-b bg-background/95 backdrop-blur", className)}>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href={editionLinks.find((item) => item.edition === activeEdition)?.href ?? "/"} className="font-heading text-3xl font-bold text-foreground">
          Flurish Nourish Purpose
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side: search + edition pills + theme toggle + auth + mobile menu */}
        <div className="flex items-center gap-2">
          {/* Search (desktop) */}
          {searchSlot && <div className="hidden md:block">{searchSlot}</div>}
          {/* Edition switcher (desktop) */}
          <div className="hidden items-center gap-2 md:flex">
            {editionLinks.map((item) => {
              const isActive = item.edition === activeEdition;
              return (
                <a
                  key={item.edition}
                  href={item.href}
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
                <SheetTitle className="font-heading text-lg">Flurish Nourish Purpose</SheetTitle>
              </SheetHeader>
              {/* Search (mobile) */}
              {searchSlot && <div className="mt-4 px-1">{searchSlot}</div>}
              <nav className="mt-6 flex flex-col gap-1">
                {links.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              {/* Edition switcher (mobile) */}
              <div className="mt-6 border-t pt-4">
                <p className="mb-2 px-3 text-xs font-medium text-muted-foreground">Editions</p>
                <div className="flex flex-col gap-1">
                  {editionLinks.map((item) => {
                    const isActive = item.edition === activeEdition;
                    return (
                      <SheetClose asChild key={item.edition}>
                        <a
                          href={item.href}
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
              {/* Auth slot (mobile) */}
              {authSlot && (
                <div className="mt-4 border-t px-3 pt-4">{authSlot}</div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
