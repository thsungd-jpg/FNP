"use client";

import { useEffect, useCallback } from "react";
import {
  cosmetologySearch,
  formulationSearch,
  initCosmetologySearch,
  initFormulationSearch,
} from "@fnp/search";
import { UnifiedSearchBar } from "@fnp/ui";
import { ingredients } from "../data/ingredients";
import { formulationSearchDocuments } from "../data/formulations";

const editionUrls = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: "",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

export function NavSearch() {
  useEffect(() => {
    initCosmetologySearch(ingredients);
    initFormulationSearch(formulationSearchDocuments);
  }, []);

  const handleSearch = useCallback((query: string) => {
    const ingredientResults = cosmetologySearch(query, 10).map((result) => ({
      score: result.score,
      item: {
        id: result.item.id,
        name_common: result.item.name_common,
        slug: result.item.slug,
        category: result.item.category,
        sublabel: "Ingredient",
        edition: "cosmetology" as const,
      },
    }));

    const presetResults = formulationSearch(query, 8).map((result) => ({
      score: result.score,
      item: {
        id: result.item.id,
        name_common: result.item.title,
        slug: result.item.slug,
        category: "Formulation",
        sublabel: formatLabel(result.item.target_concern),
        edition: "cosmetology" as const,
        href: `/formulator?preset=${result.item.slug}`,
      },
    }));

    return [...ingredientResults, ...presetResults]
      .sort((left, right) => left.score - right.score)
      .slice(0, 15)
      .map((result) => result.item);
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

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}
