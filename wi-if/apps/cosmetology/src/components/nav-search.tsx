"use client";

import { useEffect, useCallback } from "react";
import { initCosmetologySearch, cosmetologySearch } from "@wi-if/search";
import { UnifiedSearchBar } from "@wi-if/ui";
import { ingredients } from "../data/ingredients";

const editionUrls = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: "",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

export function NavSearch() {
  useEffect(() => {
    initCosmetologySearch(ingredients);
  }, []);

  const handleSearch = useCallback((query: string) => {
    return cosmetologySearch(query, 15).map((r) => ({
      id: r.item.id,
      name_common: r.item.name_common,
      slug: r.item.slug,
      category: r.item.category,
      edition: "cosmetology" as const,
    }));
  }, []);

  return (
    <UnifiedSearchBar
      onSearch={handleSearch}
      editionUrls={editionUrls}
      placeholder="Search cosmetology ingredients…"
      className="w-56 lg:w-72"
    />
  );
}
