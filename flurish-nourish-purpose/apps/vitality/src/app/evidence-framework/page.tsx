"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Breadcrumbs, PillarIcon } from "@fnp/ui";
import { encyclopediaEntries, pillarMeta, type VitalityPillar } from "../../data/encyclopedia";
import type { EvidenceTier } from "@fnp/types";

// ─── Evidence tier definitions ───────────────────────────────────
const TIERS: {
  tier: EvidenceTier;
  label: string;
  badge: string;
  color: string;
  border: string;
  description: string;
  criteria: string[];
  examples: string[];
}[] = [
  {
    tier: "tier_a_established",
    label: "Tier A — Established Science",
    badge: "A",
    color: "bg-emerald-50 text-emerald-900",
    border: "border-emerald-300",
    description:
      "Supported by multiple randomized controlled trials (RCTs), systematic reviews, or meta-analyses published in peer-reviewed journals. Mechanisms are well-characterized and reproducible across populations.",
    criteria: [
      "≥ 3 independent RCTs or 1 Cochrane-level systematic review",
      "Consistent effect direction across studies",
      "Plausible, well-characterized biological mechanism",
      "Replicated in diverse populations or model systems",
      "Published in indexed, peer-reviewed journals",
    ],
    examples: [
      "Circadian cortisol rhythm and HPA axis regulation",
      "Melatonin as primary sleep-onset hormone",
      "Autophagy induction via mTOR inhibition during fasting",
      "Renal acid-base buffering and dietary acid load (PRAL)",
    ],
  },
  {
    tier: "tier_b_emerging",
    label: "Tier B — Emerging Evidence",
    badge: "B",
    color: "bg-amber-50 text-amber-900",
    border: "border-amber-300",
    description:
      "Backed by preliminary human studies, well-designed animal models, or observational/epidemiological data. Promising but requires further replication or mechanistic clarification.",
    criteria: [
      "1-2 human RCTs or multiple controlled observational studies",
      "Strong animal model evidence with plausible human translation",
      "Recognized mechanism with partial pathway mapping",
      "Active research area with ongoing clinical trials",
      "No significant contradictory evidence at similar quality",
    ],
    examples: [
      "Molecular hydrogen as selective antioxidant (H₂ water)",
      "Time-restricted eating windows for cardiometabolic health",
      "Blue-light timing effects on circadian phase",
      "Spermidine supplementation and autophagy enhancement",
    ],
  },
  {
    tier: "tier_c_theoretical",
    label: "Tier C — Theoretical / Preliminary",
    badge: "C",
    color: "bg-rose-50 text-rose-900",
    border: "border-rose-300",
    description:
      "Based on in-vitro studies, mechanistic reasoning, traditional knowledge systems, or early-stage pilot data. Scientifically plausible but not yet validated in controlled human trials.",
    criteria: [
      "In-vitro or cell culture evidence only",
      "Extrapolation from related but distinct mechanisms",
      "Based on traditional/ethnobotanical knowledge pending validation",
      "Pilot or n-of-1 studies without replication",
      "Theoretical framework with limited direct evidence",
    ],
    examples: [
      "Fourth-phase exclusion-zone water biological effects",
      "Deuterium-depleted water in mitochondrial function",
      "Extended fasting (5+ day) tissue regeneration in humans",
      "Chronotype-specific meal-timing optimization",
    ],
  },
];

// ─── Pillar distribution calculation ─────────────────────────────
function getTierDistribution() {
  const distribution: Record<VitalityPillar, Record<EvidenceTier, number>> = {
    water: { tier_a_established: 0, tier_b_emerging: 0, tier_c_theoretical: 0 },
    ph: { tier_a_established: 0, tier_b_emerging: 0, tier_c_theoretical: 0 },
    autophagy: { tier_a_established: 0, tier_b_emerging: 0, tier_c_theoretical: 0 },
    fasting: { tier_a_established: 0, tier_b_emerging: 0, tier_c_theoretical: 0 },
    circadian: { tier_a_established: 0, tier_b_emerging: 0, tier_c_theoretical: 0 },
  };
  for (const entry of encyclopediaEntries) {
    distribution[entry.pillar][entry.evidence_tier]++;
  }
  return distribution;
}

const _TIER_COLORS: Record<EvidenceTier, string> = {
  tier_a_established: "bg-emerald-500",
  tier_b_emerging: "bg-amber-500",
  tier_c_theoretical: "bg-rose-400",
};

// ─── Components ──────────────────────────────────────────────────

function TierCard({
  tier,
  isExpanded,
  onToggle,
}: {
  tier: (typeof TIERS)[number];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout
      className={`rounded-xl border-2 ${tier.border} ${tier.color} p-6 transition-shadow hover:shadow-lg`}
    >
      <button onClick={onToggle} className="w-full text-left">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg ${
                tier.tier === "tier_a_established"
                  ? "bg-emerald-200 text-emerald-800"
                  : tier.tier === "tier_b_emerging"
                  ? "bg-amber-200 text-amber-800"
                  : "bg-rose-200 text-rose-800"
              }`}>
                {tier.badge}
              </span>
              <h3 className="text-xl font-semibold">{tier.label}</h3>
            </div>
            <p className="text-sm leading-relaxed opacity-80">{tier.description}</p>
          </div>
          <span className="text-lg mt-1">{isExpanded ? "▾" : "▸"}</span>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide opacity-70">
                  Inclusion Criteria
                </h4>
                <ul className="space-y-1.5">
                  {tier.criteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-current opacity-50 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide opacity-70">
                  Example Topics
                </h4>
                <ul className="space-y-1.5">
                  {tier.examples.map((e, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-current opacity-50 shrink-0" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function DistributionChart() {
  const dist = getTierDistribution();
  const pillars = Object.keys(dist) as VitalityPillar[];

  return (
    <div className="space-y-3">
      {pillars.map((pillar) => {
        const meta = pillarMeta[pillar];
        const a = dist[pillar].tier_a_established;
        const b = dist[pillar].tier_b_emerging;
        const c = dist[pillar].tier_c_theoretical;
        const total = a + b + c;
        if (total === 0) return null;

        return (
          <div key={pillar} className="flex items-center gap-3">
            <span className="w-6 flex items-center justify-center" title={meta.label}><PillarIcon pillar={pillar} className="size-5" /></span>
            <span className="w-24 text-sm font-medium truncate">{meta.label}</span>
            <div className="flex-1 flex h-6 rounded-md overflow-hidden bg-slate-100">
              {a > 0 && (
                <div
                  className="bg-emerald-500 flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: `${(a / total) * 100}%` }}
                  title={`Tier A: ${a}`}
                >
                  {a}
                </div>
              )}
              {b > 0 && (
                <div
                  className="bg-amber-500 flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: `${(b / total) * 100}%` }}
                  title={`Tier B: ${b}`}
                >
                  {b}
                </div>
              )}
              {c > 0 && (
                <div
                  className="bg-rose-400 flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: `${(c / total) * 100}%` }}
                  title={`Tier C: ${c}`}
                >
                  {c}
                </div>
              )}
            </div>
            <span className="text-xs text-slate-500 w-8 text-right">{total}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────
export default function EvidenceFrameworkPage() {
  const [expandedTier, setExpandedTier] = useState<EvidenceTier | null>("tier_a_established");

  const totalEntries = encyclopediaEntries.length;
  const tierCounts = {
    a: encyclopediaEntries.filter((e) => e.evidence_tier === "tier_a_established").length,
    b: encyclopediaEntries.filter((e) => e.evidence_tier === "tier_b_emerging").length,
    c: encyclopediaEntries.filter((e) => e.evidence_tier === "tier_c_theoretical").length,
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Evidence Framework" }]}
            className="mb-6"
          />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Evidence Framework
          </h1>
          <p className="mt-3 text-lg text-slate-600 leading-relaxed">
            Every claim in the Vitality Edition is classified into one of three evidence tiers.
            This framework ensures transparency — you always know how strong the science behind
            each topic is.
          </p>
        </div>

        {/* Summary stats */}
        <div className="mb-10 grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-700">{tierCounts.a}</div>
            <div className="text-xs font-medium text-emerald-600 mt-1">Tier A — Established</div>
          </div>
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-center">
            <div className="text-2xl font-bold text-amber-700">{tierCounts.b}</div>
            <div className="text-xs font-medium text-amber-600 mt-1">Tier B — Emerging</div>
          </div>
          <div className="rounded-lg bg-rose-50 border border-rose-200 p-4 text-center">
            <div className="text-2xl font-bold text-rose-700">{tierCounts.c}</div>
            <div className="text-xs font-medium text-rose-600 mt-1">Tier C — Theoretical</div>
          </div>
        </div>

        {/* Tier definitions */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-slate-800 mb-5">Tier Definitions</h2>
          <div className="space-y-4">
            {TIERS.map((tier) => (
              <TierCard
                key={tier.tier}
                tier={tier}
                isExpanded={expandedTier === tier.tier}
                onToggle={() =>
                  setExpandedTier((prev) => (prev === tier.tier ? null : tier.tier))
                }
              />
            ))}
          </div>
        </section>

        {/* Distribution by pillar */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Distribution by Pillar</h2>
          <p className="text-sm text-slate-500 mb-5">
            How {totalEntries} encyclopedia entries are distributed across evidence tiers within each pillar.
          </p>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <DistributionChart />
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-emerald-500" /> Tier A
              </span>
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-amber-500" /> Tier B
              </span>
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-rose-400" /> Tier C
              </span>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Our Methodology</h2>
          <div className="prose prose-slate max-w-none">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 text-sm leading-relaxed text-slate-700">
              <p>
                <strong>Source evaluation:</strong> Every entry in the Vitality Encyclopedia is
                backed by citations. We evaluate the study design (RCT &gt; observational &gt;
                in-vitro), sample size, replication status, and journal quality.
              </p>
              <p>
                <strong>Tier assignment:</strong> Entries are assigned a tier based on the
                strongest available evidence. If a topic has both Tier A and Tier C components,
                the overall tier reflects the primary claims — individual mechanisms may be noted
                at different tiers within the entry body.
              </p>
              <p>
                <strong>Living classification:</strong> Evidence tiers are not permanent. As new
                studies are published, entries may be promoted or demoted. Each update is noted in
                the entry&apos;s citation history.
              </p>
              <p>
                <strong>No health claims:</strong> The Vitality Edition provides educational
                science content. Evidence tiers describe research strength, not clinical
                recommendations. Always consult healthcare professionals for personal health
                decisions.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/encyclopedia"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-navy-700 transition-colors"
          >
            Browse the Encyclopedia →
          </Link>
        </div>
      </div>
    </main>
  );
}
