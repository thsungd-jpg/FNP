"use client";

import { useEffect, useCallback } from "react";
import { initProduceSearch, initSearch, produceSearch, search as fuseSearch } from "@fnp/search";
import { UnifiedSearchBar } from "@fnp/ui";
import { ingredients } from "../data/ingredients";
import { produce } from "../data/produce";

const editionUrls = {
  herbal: "",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

export function NavSearch() {
  useEffect(() => {
    initSearch(ingredients);
    initProduceSearch(produce);
  }, []);

  const handleSearch = useCallback((query: string) => {
    const ingredientResults = fuseSearch(query, 10).map((result) => ({
      score: result.score,
      item: {
        id: result.item.id,
        name_common: result.item.name_common,
        slug: result.item.slug,
        category: result.item.category,
        sublabel: "Ingredient",
        edition: "herbal" as const,
      },
    }));

    const produceResults = produceSearch(query, 8).map((result) => ({
      score: result.score,
      item: {
        id: result.item.id,
        name_common: result.item.name,
        slug: result.item.slug,
        category: "Produce",
        sublabel: formatLabel(result.item.produce_group),
        edition: "herbal" as const,
        href: `/produce#${result.item.slug}`,
      },
    }));

    return [...ingredientResults, ...produceResults]
      .sort((left, right) => left.score - right.score)
      .slice(0, 15)
      .map((result) => result.item);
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

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}
