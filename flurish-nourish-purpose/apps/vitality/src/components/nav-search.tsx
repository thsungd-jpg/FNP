"use client";

import { useEffect, useCallback } from "react";
import { initVitalitySearch, vitalitySearch } from "@fnp/search";
import { UnifiedSearchBar } from "@fnp/ui";
import { encyclopediaEntries } from "../data/encyclopedia";
import type { Ingredient, IngredientCategory } from "@fnp/types";

const editionUrls = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: "",
};

// Map encyclopedia entries to Ingredient shape for the search index
const asIngredients: Ingredient[] = encyclopediaEntries.map((e) => ({
  id: e.id,
  slug: e.slug,
  name_common: e.title,
  name_scientific: "",
  category: e.category as IngredientCategory,
  description: e.summary,
  plant_family: "",
  geographic_origin: [],
  ph_value: 7,
  alkaline_rating: "neutral" as const,
  traditions: [],
  benefits: [],
  editions: ["vitality"],
  status: "published" as const,
  created_at: "",
  updated_at: "",
}));

export function NavSearch() {
  useEffect(() => {
    initVitalitySearch(asIngredients);
  }, []);

  const handleSearch = useCallback((query: string) => {
    return vitalitySearch(query, 15).map((r) => ({
      id: r.item.id,
      name_common: r.item.name_common,
      slug: r.item.slug,
      category: r.item.category,
      edition: "vitality" as const,
      href: `/encyclopedia/${r.item.slug}`,
    }));
  }, []);

  return (
    <UnifiedSearchBar
      onSearch={handleSearch}
      editionUrls={editionUrls}
      placeholder="Search vitality encyclopedia…"
      className="w-56 lg:w-72"
    />
  );
}
