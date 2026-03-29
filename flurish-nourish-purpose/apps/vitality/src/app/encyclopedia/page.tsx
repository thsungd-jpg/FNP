"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Breadcrumbs, Input, Card, CardContent, Badge, ContentRailLayout, useViewMode, PillarIcon } from "@fnp/ui";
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

function EntryCard({ entry, isAdvancedMode }: { entry: EncyclopediaEntry; isAdvancedMode: boolean }) {
  const evidence = EVIDENCE_LABELS[entry.evidence_tier];
  const pillar = pillarMeta[entry.pillar];
  const bodyPreview = entry.body.split("\n")[0] ?? "";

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
              <PillarIcon pillar={entry.pillar} className="size-5" />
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
            {isAdvancedMode && bodyPreview && (
              <p className="mt-2 text-xs text-muted-foreground line-clamp-4 leading-relaxed">
                {bodyPreview}
              </p>
            )}
            {isAdvancedMode && entry.key_mechanisms && entry.key_mechanisms.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.key_mechanisms.slice(0, 3).map((mechanism) => (
                  <span key={mechanism} className="inline-block rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                    {mechanism}
                  </span>
                ))}
              </div>
            )}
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
  const { mode } = useViewMode();
  const isAdvancedMode = mode === "advanced";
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

  const railContent = (
    <nav className="space-y-5">
      {/* Search */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Search
        </h3>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <SearchIcon />
          </div>
          <Input
            placeholder="Entries, tags, mechanisms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Pillar filters */}
      <div className="border-t pt-4 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Pillars
        </h3>
        <div className="flex flex-col gap-1.5">
          <Button
            variant={activePillar === "all" ? "default" : "outline"}
            size="sm"
            className="w-full justify-start"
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
                className="w-full justify-start"
                onClick={() => { setActivePillar(p); setQuery(""); }}
              >
                <PillarIcon pillar={p} className="size-4 inline mr-1" /> {meta.label} ({pillarCounts[p]})
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );

  return (
    <main className="flex-1">
      <section className="relative px-6 pt-12 pb-24">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Encyclopedia" }]} className="mb-4" />
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
              Vitality Encyclopedia
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {encyclopediaEntries.length} peer-reviewed entries across five pillars of
              vitality science — each classified by evidence tier.
            </p>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {isAdvancedMode
                ? "Advanced mode shows a fuller scientific preview, including mechanism cues from each entry."
                : "Simple mode keeps each card short and easier to browse when you just want the main point."}
            </p>
          </div>

          <ContentRailLayout
            rail={railContent}
            railTitle="Encyclopedia Navigator"
            railDescription="Search and filter entries by pillar."
            mobileTabLabel="Filter"
            railAriaLabel="Encyclopedia navigation rail"
            railInnerClassName="md:top-20"
            contentClassName="space-y-6"
          >
            {filteredEntries.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredEntries.map((entry) => (
                    <EntryCard key={entry.id} entry={entry} isAdvancedMode={isAdvancedMode} />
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
          </ContentRailLayout>
        </div>
      </section>
    </main>
  );
}
