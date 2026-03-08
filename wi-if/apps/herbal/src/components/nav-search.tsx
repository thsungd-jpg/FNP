"use client";

import { useEffect, useCallback } from "react";
import { initSearch, search as fuseSearch } from "@wi-if/search";
import { UnifiedSearchBar } from "@wi-if/ui";
import { ingredients } from "../data/ingredients";

const editionUrls = {
  herbal: "",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

export function NavSearch() {
  useEffect(() => {
    initSearch(ingredients);
  }, []);

  const handleSearch = useCallback((query: string) => {
    return fuseSearch(query, 15).map((r) => ({
      id: r.item.id,
      name_common: r.item.name_common,
      slug: r.item.slug,
      category: r.item.category,
      edition: "herbal" as const,
    }));
  }, []);

  return (
    <UnifiedSearchBar
      onSearch={handleSearch}
      editionUrls={editionUrls}
      placeholder="Search herbal ingredients…"
      className="w-56 lg:w-72"
    />
  );
}
