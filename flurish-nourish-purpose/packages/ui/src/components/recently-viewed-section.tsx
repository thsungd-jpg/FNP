"use client";

import { useRecentlyViewed, type RecentItem } from "../hooks/use-recently-viewed";

interface RecentlyViewedSectionProps {
  /** Only show items from this edition (omit to show all) */
  edition?: "herbal" | "cosmetology" | "vitality";
  /** Limit displayed items */
  limit?: number;
}

const editionUrls: Record<string, string> = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

const editionLabel: Record<string, string> = {
  herbal: "Herbal",
  cosmetology: "Cosmetology",
  vitality: "Vitality",
};

const editionAccent: Record<string, string> = {
  herbal: "text-herbal-600 dark:text-herbal-400",
  cosmetology: "text-plum-600 dark:text-plum-400",
  vitality: "text-navy-600 dark:text-navy-400",
};

export function RecentlyViewedSection({ edition, limit = 8 }: RecentlyViewedSectionProps) {
  const { items, hydrated, clearAll } = useRecentlyViewed();

  if (!hydrated) return null;

  const filtered = edition ? items.filter((i) => i.edition === edition) : items;
  const display = filtered.slice(0, limit);

  if (display.length === 0) return null;

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          Recently Viewed
        </h2>
        <button
          onClick={clearAll}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Clear all
        </button>
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {display.map((item) => (
          <RecentCard key={`${item.edition}-${item.slug}`} item={item} currentEdition={edition} />
        ))}
      </div>
    </section>
  );
}

function RecentCard({ item, currentEdition }: { item: RecentItem; currentEdition?: string }) {
  const isSameEdition = !currentEdition || item.edition === currentEdition;
  const href = isSameEdition
    ? item.href
    : `${editionUrls[item.edition]}${item.href}`;

  return (
    <a
      href={href}
      className="rounded-lg border bg-card p-3 hover:bg-accent/50 transition-colors group"
    >
      <p className="text-sm font-medium truncate group-hover:text-foreground transition-colors">
        {item.name}
      </p>
      {!isSameEdition && (
        <p className={`text-[10px] font-medium mt-1 ${editionAccent[item.edition]}`}>
          {editionLabel[item.edition]}
        </p>
      )}
    </a>
  );
}
