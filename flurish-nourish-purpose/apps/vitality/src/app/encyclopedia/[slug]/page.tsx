"use client";

import { notFound } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Badge, Breadcrumbs, Card, CardContent, ContentRailLayout, useViewMode, useRecentlyViewed, PillarIcon } from "@fnp/ui";
import { getEntryBySlug, getRelatedEntries, pillarMeta } from "../../../data/encyclopedia";

const EVIDENCE_LABELS: Record<string, { label: string; color: string; description: string }> = {
  tier_a_established: { label: "Tier A — Established", color: "bg-emerald-100 text-emerald-800 border-emerald-200", description: "Supported by systematic reviews, RCTs, or strong mechanistic evidence" },
  tier_b_emerging: { label: "Tier B — Emerging", color: "bg-amber-100 text-amber-800 border-amber-200", description: "Supported by observational studies, animal models, or preliminary human trials" },
  tier_c_theoretical: { label: "Tier C — Theoretical", color: "bg-rose-100 text-rose-800 border-rose-200", description: "Based on mechanisms, case reports, or expert hypothesis — not yet validated" },
};

function ChevronLeftIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
  );
}

export default function EncyclopediaEntryPage({ params }: { params: { slug: string } }) {
  const { mode } = useViewMode();
  const isAdvancedMode = mode === "advanced";
  const entry = getEntryBySlug(params.slug);
  if (!entry) notFound();

  const evidence = EVIDENCE_LABELS[entry.evidence_tier];
  const pillar = pillarMeta[entry.pillar];
  const related = getRelatedEntries(entry);
  const { addItem } = useRecentlyViewed();

  useEffect(() => {
    addItem({ slug: entry.slug, name: entry.title, edition: "vitality", href: `/encyclopedia/${entry.slug}` });
  }, [entry.slug, entry.title, addItem]);

  const sections = [
    { id: "overview", label: "Overview" },
    ...(evidence ? [{ id: "evidence", label: "Evidence Tier" }] : []),
    { id: "body", label: "Body" },
    ...(entry.key_mechanisms && entry.key_mechanisms.length > 0
      ? [{ id: "mechanisms", label: "Key Mechanisms" }]
      : []),
    ...(entry.citations && entry.citations.length > 0
      ? [{ id: "references", label: "References" }]
      : []),
    ...(entry.tags.length > 0 ? [{ id: "tags", label: "Tags" }] : []),
    ...(related.length > 0 ? [{ id: "related", label: "Related Entries" }] : []),
  ];

  const railContent = (
    <nav className="space-y-5">
      <div>
        <Link
          href="/encyclopedia"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeftIcon />
          Back to Encyclopedia
        </Link>
      </div>

      <div className="border-t pt-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-xs capitalize">
            <PillarIcon pillar={entry.pillar} className="size-3.5 inline mr-1" /> {pillar.label}
          </Badge>
          {evidence && (
            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${evidence.color}`}>
              {evidence.label}
            </span>
          )}
        </div>
      </div>

      <div className="border-t pt-4 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On This Page
        </h3>
        <ul className="space-y-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {related.length > 0 && (
        <div className="border-t pt-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Related
          </h3>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/encyclopedia/${r.slug}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <PillarIcon pillar={r.pillar} className="size-3.5 inline mr-1" /> {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );

  return (
    <main className="flex-1 pb-24">
      <div className="max-w-6xl mx-auto px-6 pt-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Encyclopedia", href: "/encyclopedia" },
            { label: entry.title },
          ]}
          className="mb-6"
        />
        <ContentRailLayout
          rail={railContent}
          railTitle={entry.title}
          railDescription={entry.summary}
          mobileTabLabel="Navigate"
          railAriaLabel="Entry navigation rail"
          railInnerClassName="md:top-20"
          contentClassName="space-y-10"
        >
          {/* Title & Summary */}
          <section id="overview" className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 mb-4 md:hidden">
              <Badge variant="secondary" className="text-xs capitalize">
                <PillarIcon pillar={entry.pillar} className="size-3.5 inline mr-1" /> {pillar.label}
              </Badge>
              {evidence && (
                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${evidence.color}`}>
                  {evidence.label}
                </span>
              )}
              <Badge variant="outline" className="text-[10px]">
                {entry.category}
              </Badge>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {entry.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {entry.summary}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isAdvancedMode
                ? "Advanced mode shows the full body text, mechanism list, and complete reference set for this entry."
                : "Simple mode keeps the entry focused on the main takeaway, top mechanisms, and a shorter reference set."}
            </p>
          </section>

          {/* Evidence declaration */}
          {evidence && (
            <section id="evidence">
              <div className={`rounded-lg border p-4 ${evidence.color}`}>
                <p className="text-sm font-medium">{evidence.label}</p>
                <p className="text-xs mt-1 opacity-80">{evidence.description}</p>
              </div>
            </section>
          )}

          {/* Body */}
          <section id="body" className="prose prose-neutral max-w-none">
            {(isAdvancedMode ? entry.body.split("\n") : entry.body.split("\n").slice(0, 2)).map((paragraph, i) => (
              <p key={i} className="text-foreground leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
            {!isAdvancedMode && entry.body.split("\n").length > 2 && (
              <p className="text-sm text-muted-foreground">
                Switch to advanced mode in the top navigation to read the full entry.
              </p>
            )}
          </section>

          {/* Key Mechanisms */}
          {entry.key_mechanisms && entry.key_mechanisms.length > 0 && (
            <section id="mechanisms">
              <h2 className="font-heading text-xl font-semibold mb-4">Key Mechanisms</h2>
              <div className="flex flex-wrap gap-2">
                {(isAdvancedMode ? entry.key_mechanisms : entry.key_mechanisms.slice(0, 4)).map((m) => (
                  <span key={m} className="inline-flex items-center rounded-lg border bg-muted/50 px-3 py-1.5 text-sm">
                    {m}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Citations */}
          {entry.citations && entry.citations.length > 0 && (
            <section id="references">
              <h2 className="font-heading text-xl font-semibold mb-4">References</h2>
              <div className="space-y-3">
                {(isAdvancedMode ? entry.citations : entry.citations.slice(0, 3)).map((c, i) => (
                  <div key={i} className="rounded-lg border p-4 text-sm">
                    <p className="font-medium text-foreground">{c.title}</p>
                    {c.authors && <p className="text-muted-foreground mt-1">{c.authors}</p>}
                    <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                      {c.journal && <span>{c.journal}</span>}
                      {c.year && <span>({c.year})</span>}
                      {c.doi && (
                        <a
                          href={`https://doi.org/${c.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          DOI: {c.doi}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
                {!isAdvancedMode && entry.citations.length > 3 && (
                  <p className="text-sm text-muted-foreground">
                    Advanced mode shows the full reference list.
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Tags */}
          {entry.tags.length > 0 && (
            <section id="tags">
              <h2 className="font-heading text-xl font-semibold mb-4">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/encyclopedia?q=${encodeURIComponent(tag)}`}
                    className="inline-block rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related entries (inline for mobile) */}
          {related.length > 0 && (
            <section id="related">
              <h2 className="font-heading text-xl font-semibold mb-4">Related Entries</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.id} href={`/encyclopedia/${r.slug}`} className="group">
                    <Card className="transition-all hover:shadow-md hover:-translate-y-0.5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <PillarIcon pillar={r.pillar} className="size-4" />
                          <Badge variant="secondary" className="text-[10px]">
                            {pillarMeta[r.pillar].label}
                          </Badge>
                        </div>
                        <h3 className="font-medium text-foreground group-hover:text-primary text-sm transition-colors">
                          {r.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {r.summary}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Edition Discovery */}
          <section className="rounded-xl border border-border/60 bg-card/50 p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Explore the ecosystem
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Discover how ingredients related to {entry.title.toLowerCase()} are used across the FNP platform.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
              <a
                href={`${process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000"}/ingredients`}
                className="flex items-center gap-3 rounded-lg border-l-4 border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 px-4 py-3 transition-all duration-200 hover:shadow-sm"
              >
                <span className="text-sm font-medium text-foreground">Herbal Edition</span>
                <span className="text-xs text-muted-foreground">Botanical intelligence</span>
              </a>
              <a
                href={`${process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001"}/ingredients`}
                className="flex items-center gap-3 rounded-lg border-l-4 border-l-purple-500 bg-purple-50/50 dark:bg-purple-950/20 px-4 py-3 transition-all duration-200 hover:shadow-sm"
              >
                <span className="text-sm font-medium text-foreground">Cosmetology Edition</span>
                <span className="text-xs text-muted-foreground">Ingredient decoding</span>
              </a>
            </div>
          </section>
        </ContentRailLayout>
      </div>
    </main>
  );
}
