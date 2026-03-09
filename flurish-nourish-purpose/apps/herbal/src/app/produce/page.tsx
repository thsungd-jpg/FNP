"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge, Card, CardContent } from "@fnp/ui";
import { produce as allProduce, produceGroups } from "../../data/produce";

const ratingColor: Record<string, string> = {
  alkaline: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
  mildly_alkaline: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  neutral: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300 dark:border-gray-700",
  mildly_acidic: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  acidic: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

export default function ProducePage() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const filteredProduce = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return allProduce.filter((item) => {
      if (activeGroup && item.produce_group !== activeGroup) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return [
        item.name,
        item.botanical_name,
        item.market_form,
        item.produce_group,
        ...item.best_uses,
        ...item.key_nutrients,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [activeGroup, query]);

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden px-6 pt-16 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-herbal-600 hover:text-herbal-800 transition-colors mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-herbal-800">
            Produce Library
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore {allProduce.length} alkaline-minded produce entries across leafy greens,
            roots, fruits, herbs, and market forms suited to daily kitchen use.
          </p>
          <div className="max-w-xl mx-auto pt-4">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search produce, nutrients, or best uses…"
              className="h-11 w-full rounded-lg border bg-background px-4 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </div>
      </section>

      <section className="px-6 max-w-6xl mx-auto -mt-2 mb-8 space-y-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {produceGroups.map((group) => (
            <button
              key={group}
              onClick={() => setActiveGroup((current) => (current === group ? null : group))}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                border transition-all cursor-pointer
                ${
                  activeGroup === group
                    ? "bg-herbal-500 text-white border-herbal-500 shadow-sm"
                    : "bg-background text-muted-foreground border-border hover:border-herbal-300 hover:bg-herbal-50 dark:hover:bg-herbal-900/30"
                }
              `}
            >
              {formatLabel(group)}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 max-w-6xl mx-auto mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <strong>{filteredProduce.length}</strong> produce entr{filteredProduce.length === 1 ? "y" : "ies"}
          {activeGroup && (
            <span>
              {" "}in <strong>{formatLabel(activeGroup)}</strong>
            </span>
          )}
        </p>
      </section>

      <section className="px-6 pb-24 max-w-6xl mx-auto">
        {filteredProduce.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-4">🥬</p>
            <p className="text-lg font-medium">No produce entries found</p>
            <p className="text-sm mt-1">Try a different search term or remove the active group filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProduce.map((item) => (
              <div key={item.id} id={item.slug} className="scroll-mt-24">
                <Card className="h-full hover:shadow-md hover:border-herbal-300 transition-all">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                        {formatLabel(item.produce_group)}
                      </Badge>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border font-medium ${ratingColor[item.alkaline_rating] ?? ""}`}
                      >
                        {formatLabel(item.alkaline_rating)}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-heading text-base font-semibold text-foreground leading-snug">
                        {item.name}
                      </h2>
                      <p className="text-xs italic text-muted-foreground mt-0.5">
                        {item.botanical_name}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {item.market_form} • Peak {item.peak_season.join(", ")}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.key_nutrients.slice(0, 3).map((nutrient) => (
                        <Badge key={nutrient} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {nutrient}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.notes}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Best uses: <strong>{item.best_uses.join(", ")}</strong>
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}