"use client";

import { useLocalStorage } from "./use-local-storage";
import { useCallback } from "react";

interface RecentItem {
  slug: string;
  name: string;
  edition: "herbal" | "cosmetology" | "vitality";
  href: string;
  viewedAt: number;
}

const MAX_ITEMS = 20;

/**
 * Track recently viewed ingredients/pages across editions.
 * Stored in localStorage, capped at MAX_ITEMS.
 */
export function useRecentlyViewed() {
  const [items, setItems, { hydrated, removeValue }] = useLocalStorage<RecentItem[]>(
    "fnp:recently-viewed",
    []
  );

  const addItem = useCallback(
    (item: Omit<RecentItem, "viewedAt">) => {
      setItems((prev) => {
        const filtered = prev.filter((i) => !(i.slug === item.slug && i.edition === item.edition));
        return [{ ...item, viewedAt: Date.now() }, ...filtered].slice(0, MAX_ITEMS);
      });
    },
    [setItems]
  );

  const clearAll = useCallback(() => {
    removeValue();
  }, [removeValue]);

  return { items, addItem, clearAll, hydrated };
}

export type { RecentItem };
