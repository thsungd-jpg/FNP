import { cn } from "../index";
import { ChevronRight } from "lucide-react";

export interface DiscoveryItem {
  title: string;
  description?: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string;
}

export interface DiscoveryLaneProps {
  /** Lane heading */
  title: string;
  /** Optional subheading */
  subtitle?: string;
  /** Items to display */
  items: DiscoveryItem[];
  /** Edition for theming */
  edition?: "herbal" | "cosmetology" | "vitality";
  /** Optional "see all" link */
  seeAllHref?: string;
  /** Additional className for the outer container */
  className?: string;
}

const editionAccent: Record<string, string> = {
  herbal: "text-primary",
  cosmetology: "text-primary",
  vitality: "text-primary",
};

const editionBorder: Record<string, string> = {
  herbal: "hover:border-primary/40",
  cosmetology: "hover:border-primary/40",
  vitality: "hover:border-primary/40",
};

export function DiscoveryLane({
  title,
  subtitle,
  items,
  edition = "herbal",
  seeAllHref,
  className,
}: DiscoveryLaneProps) {
  return (
    <section className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-heading text-xl font-semibold text-foreground">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {seeAllHref && (
          <a
            href={seeAllHref}
            className={cn(
              "inline-flex items-center gap-1 text-sm font-medium transition-colors shrink-0",
              editionAccent[edition],
              "hover:underline underline-offset-4"
            )}
          >
            See all
            <ChevronRight className="size-3.5" />
          </a>
        )}
      </div>

      {/* Grid lane */}
      <div
        className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "group flex flex-col gap-2 rounded-xl border border-border/60 bg-card p-4 transition-all duration-200",
              editionBorder[edition],
              "hover:shadow-sm hover:-translate-y-0.5"
            )}
          >
            <div className="flex items-center gap-2">
              {item.icon && (
                <span className={cn("size-4 shrink-0 flex items-center", editionAccent[edition])}>
                  {item.icon}
                </span>
              )}
              {item.badge && (
                <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {item.badge}
                </span>
              )}
            </div>
            <h4 className="text-sm font-medium text-foreground leading-tight group-hover:text-primary transition-colors">
              {item.title}
            </h4>
            {item.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
