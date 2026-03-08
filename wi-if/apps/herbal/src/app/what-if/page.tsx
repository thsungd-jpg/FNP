import type { Metadata } from "next";
import { WHAT_IF_ARTICLES } from "../../data/what-if-articles";
import { WhatIfGrid } from "./what-if-grid";

export const metadata: Metadata = {
  title: "What If Explorer",
  description:
    "Explore thought-provoking hypotheses at the intersection of herbal science, alkaline methodology, and traditional wisdom.",
};

export default function WhatIfPage() {
  const featured = WHAT_IF_ARTICLES.filter((a) => a.featured);
  const regular = WHAT_IF_ARTICLES.filter((a) => !a.featured);

  // Collect all unique tags for filtering
  const allTags = Array.from(
    new Set(WHAT_IF_ARTICLES.flatMap((a) => a.tags))
  ).sort();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          What If Explorer
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Thought experiments that challenge assumptions, bridge traditions and
          science, and ask the questions worth asking.
        </p>
      </div>

      <WhatIfGrid
        featured={featured}
        regular={regular}
        allTags={allTags}
      />
    </main>
  );
}
