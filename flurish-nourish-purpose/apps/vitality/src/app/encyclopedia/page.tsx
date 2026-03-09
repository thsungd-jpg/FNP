"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input, Card, CardContent, Badge } from "@fnp/ui";
import {
  encyclopediaEntries,
  pillarMeta,
  searchEntries,
  getEntriesByPillar,
  type VitalityPillar,
  type EncyclopediaEntry,
} from "../../data/encyclopedia";

const EVIDENCE_LABELS: Record<string, { label: string; color: string }> = {
  tier_a_established: { label: "Tier A — Established", color: "bg-emerald-100 text-emerald-800" },
  tier_b_emerging: { label: "Tier B — Emerging", color: "bg-amber-100 text-amber-800" },
  tier_c_theoretical: { label: "Tier C — Theoretical", color: "bg-rose-100 text-rose-800" },
};

const ALL_PILLARS: VitalityPillar[] = ["water", "ph", "autophagy", "fasting", "circadian"];

function SearchIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  );
}

function EntryCard({ entry }: { entry: EncyclopediaEntry }) {
  const evidence = EVIDENCE_LABELS[entry.evidence_tier];
  const pillar = pillarMeta[entry.pillar];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <Link href={`/encyclopedia/${entry.slug}`} className="block group">
        <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border-border/60">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{pillar.icon}</span>
              <Badge variant="secondary" className="text-[10px] font-medium">
                {pillar.label}
              </Badge>
              {evidence && (
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${evidence.color}`}>
                  {evidence.label}
                </span>
              )}
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
              {entry.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {entry.summary}
            </p>
            {entry.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="inline-block rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                    {tag}
                  </span>
                ))}
                {entry.tags.length > 4 && (
                  <span className="text-[10px] text-muted-foreground">+{entry.tags.length - 4}</span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function EncyclopediaPage() {
  return (
    <Suspense fallback={null}>
      <EncyclopediaContent />
    </Suspense>
  );
}

function EncyclopediaContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [activePillar, setActivePillar] = useState<VitalityPillar | "all">("all");

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    if (q) setQuery(q);
  }, [searchParams]);

  const filteredEntries = useMemo(() => {
    let results: EncyclopediaEntry[];
    if (query.trim()) {
      results = searchEntries(query.trim());
    } else if (activePillar !== "all") {
      results = getEntriesByPillar(activePillar);
    } else {
      results = encyclopediaEntries;
    }
    return results;
  }, [query, activePillar]);

  const pillarCounts = useMemo(() => {
    const counts: Record<string, number> = { all: encyclopediaEntries.length };
    ALL_PILLARS.forEach((p) => {
      counts[p] = getEntriesByPillar(p).length;
    });
    return counts;
  }, []);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative px-6 pt-12 pb-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Vitality Encyclopedia
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {encyclopediaEntries.length} peer-reviewed entries across five pillars of
            vitality science — each classified by evidence tier.
          </p>

          {/* Search */}
          <div className="mt-8 relative max-w-md">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <SearchIcon />
            </div>
            <Input
              placeholder="Search entries, tags, mechanisms…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Pillar Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              variant={activePillar === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => { setActivePillar("all"); setQuery(""); }}
            >
              All ({pillarCounts.all})
            </Button>
            {ALL_PILLARS.map((p) => {
              const meta = pillarMeta[p];
              return (
                <Button
                  key={p}
                  variant={activePillar === p ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setActivePillar(p); setQuery(""); }}
                >
                  {meta.icon} {meta.label} ({pillarCounts[p]})
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          {filteredEntries.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredEntries.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="text-lg font-semibold text-foreground">No entries found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different search term or browse by pillar.
              </p>
              <Button variant="outline" className="mt-4" onClick={() => { setQuery(""); setActivePillar("all"); }}>
                Show all entries
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
