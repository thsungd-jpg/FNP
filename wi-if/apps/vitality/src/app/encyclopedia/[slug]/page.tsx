"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge, Card, CardContent } from "@wi-if/ui";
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
  const entry = getEntryBySlug(params.slug);
  if (!entry) notFound();

  const evidence = EVIDENCE_LABELS[entry.evidence_tier];
  const pillar = pillarMeta[entry.pillar];
  const related = getRelatedEntries(entry);

  return (
    <main className="flex-1 pb-24">
      <article className="max-w-3xl mx-auto px-6 pt-12">
        {/* Back */}
        <Link
          href="/encyclopedia"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeftIcon />
          Back to Encyclopedia
        </Link>

        {/* Meta badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="secondary" className="text-xs capitalize">
            {pillar.icon} {pillar.label}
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

        {/* Title & Summary */}
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight">
          {entry.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          {entry.summary}
        </p>

        {/* Evidence declaration */}
        {evidence && (
          <div className={`mt-6 rounded-lg border p-4 ${evidence.color}`}>
            <p className="text-sm font-medium">{evidence.label}</p>
            <p className="text-xs mt-1 opacity-80">{evidence.description}</p>
          </div>
        )}

        {/* Body */}
        <div className="mt-8 prose prose-neutral max-w-none">
          {entry.body.split("\n").map((paragraph, i) => (
            <p key={i} className="text-foreground leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Key Mechanisms */}
        {entry.key_mechanisms && entry.key_mechanisms.length > 0 && (
          <section className="mt-10">
            <h2 className="font-heading text-xl font-semibold mb-4">Key Mechanisms</h2>
            <div className="flex flex-wrap gap-2">
              {entry.key_mechanisms.map((m) => (
                <span key={m} className="inline-flex items-center rounded-lg border bg-muted/50 px-3 py-1.5 text-sm">
                  {m}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Citations */}
        {entry.citations && entry.citations.length > 0 && (
          <section className="mt-10">
            <h2 className="font-heading text-xl font-semibold mb-4">References</h2>
            <div className="space-y-3">
              {entry.citations.map((c, i) => (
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
            </div>
          </section>
        )}

        {/* Tags */}
        {entry.tags.length > 0 && (
          <section className="mt-10">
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

        {/* Related entries */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-heading text-xl font-semibold mb-4">Related Entries</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.id} href={`/encyclopedia/${r.slug}`} className="group">
                  <Card className="transition-all hover:shadow-md hover:-translate-y-0.5">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{pillarMeta[r.pillar].icon}</span>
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
      </article>
    </main>
  );
}
