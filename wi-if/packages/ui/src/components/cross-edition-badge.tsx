import * as React from "react";
import { cn } from "../index";
import { Badge } from "./badge";

type Edition = "herbal" | "cosmetology" | "vitality";

interface CrossEditionBadgeProps {
  editions: Edition[];
  currentEdition: Edition;
  editionUrls: Record<Edition, string>;
  ingredientSlug: string;
  className?: string;
}

const editionMeta: Record<Edition, { label: string; color: string; icon: string }> = {
  herbal: {
    label: "Herbal",
    color: "border-herbal-300 text-herbal-700 hover:bg-herbal-50 dark:border-herbal-700 dark:text-herbal-300 dark:hover:bg-herbal-900/20",
    icon: "🌿",
  },
  cosmetology: {
    label: "Cosmetology",
    color: "border-plum-300 text-plum-700 hover:bg-plum-50 dark:border-plum-700 dark:text-plum-300 dark:hover:bg-plum-900/20",
    icon: "🧴",
  },
  vitality: {
    label: "Vitality",
    color: "border-navy-300 text-navy-700 hover:bg-navy-50 dark:border-navy-700 dark:text-navy-300 dark:hover:bg-navy-900/20",
    icon: "⚡",
  },
};

export function CrossEditionBadge({
  editions,
  currentEdition,
  editionUrls,
  ingredientSlug,
  className,
}: CrossEditionBadgeProps) {
  const otherEditions = editions.filter((e) => e !== currentEdition);

  if (otherEditions.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <span className="text-xs text-muted-foreground self-center mr-1">Also in:</span>
      {otherEditions.map((edition) => {
        const meta = editionMeta[edition];
        const href = `${editionUrls[edition]}/ingredients/${ingredientSlug}`;
        return (
          <a key={edition} href={href}>
            <Badge
              variant="outline"
              className={cn(
                "cursor-pointer transition-colors text-xs gap-1",
                meta.color
              )}
            >
              <span>{meta.icon}</span>
              View in {meta.label}
            </Badge>
          </a>
        );
      })}
    </div>
  );
}
