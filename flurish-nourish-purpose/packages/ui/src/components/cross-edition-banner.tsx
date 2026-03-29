import * as React from "react";
import { cn } from "../index";
import { Leaf, Droplets, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Edition = "herbal" | "cosmetology" | "vitality";

interface CrossEditionBannerProps {
  /** All editions this ingredient appears in */
  editions: Edition[];
  /** The currently active edition */
  currentEdition: Edition;
  /** Base URLs for each edition, e.g. { herbal: "https://herbal.fnp.com", ... } */
  editionUrls: Record<Edition, string>;
  /** Slug for the ingredient */
  ingredientSlug: string;
  className?: string;
}

const editionConfig: Record<Edition, { label: string; tagline: string; icon: LucideIcon; accent: string }> = {
  herbal: {
    label: "Herbal Edition",
    tagline: "Botanical intelligence & synthesis",
    icon: Leaf,
    accent: "border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20",
  },
  cosmetology: {
    label: "Cosmetology Edition",
    tagline: "Ingredient decoding & formulation",
    icon: Droplets,
    accent: "border-l-purple-500 bg-purple-50/50 dark:bg-purple-950/20",
  },
  vitality: {
    label: "Vitality Edition",
    tagline: "Physiological science & protocols",
    icon: Activity,
    accent: "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20",
  },
};

function CrossEditionBanner({
  editions,
  currentEdition,
  editionUrls,
  ingredientSlug,
  className,
}: CrossEditionBannerProps) {
  const otherEditions = editions.filter((e) => e !== currentEdition);

  if (otherEditions.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card/50 p-4",
        className
      )}
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Also available in
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        {otherEditions.map((edition) => {
          const config = editionConfig[edition];
          const href = `${editionUrls[edition]}/ingredients/${ingredientSlug}`;
          return (
            <a
              key={edition}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg border-l-4 px-4 py-3 transition-all duration-200 hover:shadow-sm",
                config.accent
              )}
            >
              <span className="flex items-center justify-center" aria-hidden="true">
                <config.icon className="h-4 w-4" />
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">
                  {config.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {config.tagline}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export { CrossEditionBanner };
export type { CrossEditionBannerProps, Edition };
