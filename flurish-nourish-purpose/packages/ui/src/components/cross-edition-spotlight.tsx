import * as React from "react";
import { cn } from "../index";
import { Leaf, Droplets, Activity, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Edition = "herbal" | "cosmetology" | "vitality";

interface SpotlightEdition {
  edition: Edition;
  angle: string;
  highlights: string[];
}

interface CrossEditionSpotlightProps {
  ingredientName: string;
  ingredientSlug: string;
  currentEdition: Edition;
  editionHighlights: SpotlightEdition[];
  editionUrls: Record<Edition, string>;
  className?: string;
}

const editionStyle: Record<Edition, { icon: LucideIcon; accent: string; bg: string; label: string }> = {
  herbal: {
    icon: Leaf,
    accent: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40",
    label: "Herbal Edition",
  },
  cosmetology: {
    icon: Droplets,
    accent: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50/60 dark:bg-purple-950/20 border-purple-200/60 dark:border-purple-800/40",
    label: "Cosmetology Edition",
  },
  vitality: {
    icon: Activity,
    accent: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50/60 dark:bg-blue-950/20 border-blue-200/60 dark:border-blue-800/40",
    label: "Vitality Edition",
  },
};

function CrossEditionSpotlight({
  ingredientName,
  ingredientSlug,
  currentEdition,
  editionHighlights,
  editionUrls,
  className,
}: CrossEditionSpotlightProps) {
  const otherEditions = editionHighlights.filter((h) => h.edition !== currentEdition);

  if (otherEditions.length === 0) return null;

  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {ingredientName} Across the Ecosystem
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Explore how this ingredient is understood through different scientific lenses.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {otherEditions.map((item) => {
          const style = editionStyle[item.edition];
          const Icon = style.icon;
          const href = `${editionUrls[item.edition]}/ingredients/${ingredientSlug}`;
          return (
            <a
              key={item.edition}
              href={href}
              className={cn(
                "group rounded-xl border p-4 transition-all duration-200 hover:shadow-md",
                style.bg
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn("h-4 w-4", style.accent)} />
                <span className={cn("text-sm font-medium", style.accent)}>
                  {style.label}
                </span>
              </div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                {item.angle}
              </p>
              <ul className="space-y-1">
                {item.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-foreground/80 flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                Explore in {style.label}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export { CrossEditionSpotlight };
export type { CrossEditionSpotlightProps, SpotlightEdition };
