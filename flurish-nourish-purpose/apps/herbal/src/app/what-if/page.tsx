import type { Metadata } from "next";
import { Breadcrumbs } from "@fnp/ui";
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
    <main className="readable-text-glow flex-1">
      <section className="relative overflow-hidden px-6 pb-24 pt-6 md:pt-8">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "What If" }]} className="mb-6" />
          <WhatIfGrid
            featured={featured}
            regular={regular}
            allTags={allTags}
            totalCount={WHAT_IF_ARTICLES.length}
          />
        </div>
      </section>
    </main>
  );
}
