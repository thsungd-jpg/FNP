"use client";

import { useState } from "react";
import { WhatIfCard } from "../../components/what-if";
import type { WhatIfArticle } from "@wi-if/types";

type ArticlePreview = Omit<WhatIfArticle, "id" | "created_at" | "updated_at">;

interface WhatIfGridProps {
  featured: ArticlePreview[];
  regular: ArticlePreview[];
  allTags: string[];
}

export function WhatIfGrid({ featured, regular, allTags }: WhatIfGridProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredFeatured = activeTag
    ? featured.filter((a) => a.tags.includes(activeTag))
    : featured;

  const filteredRegular = activeTag
    ? regular.filter((a) => a.tags.includes(activeTag))
    : regular;

  return (
    <>
      {/* Tag filter bar */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag(null)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            activeTag === null
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
              activeTag === tag
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {tag.replace(/-/g, " ")}
          </button>
        ))}
      </div>

      {/* Featured articles */}
      {filteredFeatured.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Featured Explorations
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredFeatured.map((article) => (
              <WhatIfCard
                key={article.slug}
                article={article as WhatIfArticle}
                featured
              />
            ))}
          </div>
        </section>
      )}

      {/* All articles */}
      {filteredRegular.length > 0 && (
        <section>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            All Explorations
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRegular.map((article) => (
              <WhatIfCard
                key={article.slug}
                article={article as WhatIfArticle}
              />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {filteredFeatured.length === 0 && filteredRegular.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg text-muted-foreground">
            No explorations match this filter.
          </p>
          <button
            onClick={() => setActiveTag(null)}
            className="mt-3 text-sm text-primary hover:underline"
          >
            Clear filter
          </button>
        </div>
      )}
    </>
  );
}
