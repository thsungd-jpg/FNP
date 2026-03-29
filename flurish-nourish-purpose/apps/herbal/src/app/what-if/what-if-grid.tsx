"use client";

import { useState } from "react";
import { WhatIfCard } from "../../components/what-if";
import { ContentRailLayout } from "@fnp/ui";
import type { WhatIfArticle } from "@fnp/types";

type ArticlePreview = Omit<WhatIfArticle, "id" | "created_at" | "updated_at">;

interface WhatIfGridProps {
  featured: ArticlePreview[];
  regular: ArticlePreview[];
  allTags: string[];
  totalCount: number;
}

export function WhatIfGrid({ featured, regular, allTags, totalCount }: WhatIfGridProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const filteredFeatured = activeTag
    ? featured.filter((a) => a.tags.includes(activeTag))
    : featured;

  const filteredRegular = activeTag
    ? regular.filter((a) => a.tags.includes(activeTag))
    : regular;

  const railContent = (
    <div className="space-y-4">
      <button
        type="button"
        aria-label="Toggle topic filters"
        aria-expanded={showFilterMenu}
        onClick={() => setShowFilterMenu((current) => !current)}
        className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="currentColor" />
          <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="currentColor" />
          <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor" />
        </svg>
        Topics
      </button>
      {showFilterMenu ? (
        <div className="space-y-3 rounded-xl border border-border bg-background/95 p-3 shadow-sm backdrop-blur-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filter by Topic</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setActiveTag(null);
                setShowFilterMenu(false);
              }}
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
                onClick={() => {
                  setActiveTag(activeTag === tag ? null : tag);
                  setShowFilterMenu(false);
                }}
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
        </div>
      ) : null}
    </div>
  );

  return (
    <ContentRailLayout
      rail={railContent}
      railTitle="What If Navigator"
      railDescription="Filter explorations by topic from the left rail."
      mobileTabLabel="What If"
      railAriaLabel="What If navigation rail"
      railInnerClassName="md:top-20"
      contentClassName="space-y-8"
    >
      <section className="space-y-6 pt-1 text-center md:pt-2 md:text-left">
        <h1 className="font-heading text-4xl font-bold text-herbal-800 md:text-5xl">
          What If Explorer
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:mx-0">
          {totalCount} thought experiments that challenge assumptions, bridge traditions and
          science, and ask the questions worth asking.
        </p>
      </section>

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
    </ContentRailLayout>
  );
}
