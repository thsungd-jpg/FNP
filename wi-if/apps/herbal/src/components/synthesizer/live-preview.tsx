"use client";

import { Badge, Card, CardContent, CardHeader, CardTitle, Skeleton } from "@wi-if/ui";
import type { HerbalIngredient } from "../../data/ingredients";
import type { Contraindication } from "@wi-if/types";

interface LivePreviewProps {
  selected: HerbalIngredient[];
  sharedBenefits: Array<{ benefit: string; count: number }>;
  sharedTraditions: Array<{ tradition: string; count: number }>;
  contraindications: Array<Contraindication & { ingredient: string }>;
  isLoading: boolean;
}

export function LivePreview({
  selected,
  sharedBenefits,
  sharedTraditions,
  contraindications,
  isLoading,
}: LivePreviewProps) {
  // Empty state
  if (selected.length === 0) {
    return (
      <Card className="border-dashed lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Live Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-3 text-muted-foreground">
            <span className="text-4xl">🔍</span>
            <p className="text-sm">
              Select ingredients to see a real-time synergy preview before
              synthesizing.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Synthesizing…</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    );
  }

  // Compute average pH
  const phValues = selected.filter((s) => s.ph_value != null).map((s) => s.ph_value!);
  const avgPh = phValues.length > 0
    ? (phValues.reduce((a, b) => a + b, 0) / phValues.length).toFixed(1)
    : null;

  // Alkaline balance
  const alkalineCounts = { alkaline: 0, acidic: 0, neutral: 0 };
  for (const s of selected) {
    if (s.alkaline_rating === "alkaline" || s.alkaline_rating === "mildly_alkaline") {
      alkalineCounts.alkaline++;
    } else if (s.alkaline_rating === "acidic" || s.alkaline_rating === "mildly_acidic") {
      alkalineCounts.acidic++;
    } else {
      alkalineCounts.neutral++;
    }
  }

  const severeContra = contraindications.filter((c) => c.severity === "severe");
  const moderateContra = contraindications.filter((c) => c.severity === "moderate");

  return (
    <Card className="lg:sticky lg:top-24 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-herbal-50 to-herbal-100/50 dark:from-herbal-950/40 dark:to-herbal-900/20 pb-4">
        <CardTitle className="font-heading text-lg flex items-center gap-2">
          <span>🧪</span> Live Preview
          <Badge variant="outline" className="ml-auto text-xs">
            {selected.length} ingredient{selected.length !== 1 ? "s" : ""}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        {/* pH Summary */}
        {avgPh && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              pH Balance
            </h4>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold font-mono text-herbal-700">
                {avgPh}
              </span>
              <div className="flex-1 space-y-1">
                <div className="flex gap-1.5">
                  {selected.map((s) => (
                    <div
                      key={s.id}
                      className="h-2 flex-1 rounded-full"
                      style={{
                        backgroundColor: phColor(s.ph_value ?? 7),
                      }}
                      title={`${s.name_common}: pH ${s.ph_value}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Acidic</span>
                  <span>Neutral</span>
                  <span>Alkaline</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                {alkalineCounts.alkaline} alkaline
              </Badge>
              <Badge variant="secondary" className="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                {alkalineCounts.neutral} neutral
              </Badge>
              <Badge variant="secondary" className="bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                {alkalineCounts.acidic} acidic
              </Badge>
            </div>
          </div>
        )}

        {/* Shared Benefits */}
        {sharedBenefits.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Shared Benefits ({sharedBenefits.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {sharedBenefits.map(({ benefit, count }) => (
                <Badge key={benefit} variant="secondary" className="text-xs">
                  {benefit}
                  <span className="ml-1 text-[10px] opacity-70">
                    {count}/{selected.length}
                  </span>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Shared Traditions */}
        {sharedTraditions.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Common Traditions
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {sharedTraditions.map(({ tradition, count }) => (
                <Badge key={tradition} variant="outline" className="text-xs border-herbal-300 text-herbal-700">
                  📖 {tradition}
                  <span className="ml-1 text-[10px] opacity-70">{count}×</span>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Synergy Strength Indicator */}
        {selected.length >= 2 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Estimated Synergy
            </h4>
            <SynergyMeter
              sharedBenefits={sharedBenefits.length}
              sharedTraditions={sharedTraditions.length}
              ingredientCount={selected.length}
            />
          </div>
        )}

        {/* Contraindication Warnings */}
        {contraindications.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              ⚠️ Safety Notes ({contraindications.length})
            </h4>

            {severeContra.length > 0 && (
              <div className="rounded-lg border border-red-200 bg-red-50 dark:border-red-800/50 dark:bg-red-900/20 p-3 space-y-1.5">
                {severeContra.map((c, i) => (
                  <p key={i} className="text-xs text-red-700 dark:text-red-300">
                    <strong>{c.ingredient}:</strong> {c.description}
                  </p>
                ))}
              </div>
            )}

            {moderateContra.length > 0 && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800/50 dark:bg-amber-900/20 p-3 space-y-1.5">
                {moderateContra.map((c, i) => (
                  <p key={i} className="text-xs text-amber-700 dark:text-amber-300">
                    <strong>{c.ingredient}:</strong> {c.description}
                  </p>
                ))}
              </div>
            )}

            {contraindications.filter((c) => c.severity === "mild").length > 0 && (
              <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800/50 dark:bg-blue-900/20 p-3 space-y-1.5">
                {contraindications
                  .filter((c) => c.severity === "mild")
                  .map((c, i) => (
                    <p key={i} className="text-xs text-blue-700 dark:text-blue-300">
                      <strong>{c.ingredient}:</strong> {c.description}
                    </p>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Quick stats */}
        <div className="pt-2 border-t">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-lg font-bold text-herbal-700">
                {new Set(selected.flatMap((s) => s.benefits ?? [])).size}
              </p>
              <p className="text-[10px] text-muted-foreground">Benefits</p>
            </div>
            <div>
              <p className="text-lg font-bold text-herbal-700">
                {new Set(selected.flatMap((s) => (s.compounds ?? []).map((c) => c.name))).size}
              </p>
              <p className="text-[10px] text-muted-foreground">Compounds</p>
            </div>
            <div>
              <p className="text-lg font-bold text-herbal-700">
                {new Set(selected.flatMap((s) => (s.traditions ?? []).map((t) => t.name))).size}
              </p>
              <p className="text-[10px] text-muted-foreground">Traditions</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// pH → Color helper
function phColor(ph: number): string {
  if (ph >= 8) return "#16a34a";      // green (alkaline)
  if (ph >= 7) return "#65a30d";      // lime (mildly alkaline)
  if (ph >= 6) return "#eab308";      // yellow (neutral-ish)
  if (ph >= 5) return "#f97316";      // orange (mildly acidic)
  return "#ef4444";                    // red (acidic)
}

// Synergy Meter sub-component
function SynergyMeter({
  sharedBenefits,
  sharedTraditions,
  ingredientCount,
}: {
  sharedBenefits: number;
  sharedTraditions: number;
  ingredientCount: number;
}) {
  // Simple heuristic: max ~10 points
  const score = Math.min(
    10,
    sharedBenefits * 2 + sharedTraditions * 1.5 + Math.min(ingredientCount, 4)
  );
  const pct = (score / 10) * 100;
  const label =
    pct >= 80 ? "Excellent" : pct >= 60 ? "Strong" : pct >= 40 ? "Moderate" : pct >= 20 ? "Mild" : "Low";
  const color =
    pct >= 80
      ? "bg-emerald-500"
      : pct >= 60
        ? "bg-herbal-500"
        : pct >= 40
          ? "bg-amber-500"
          : pct >= 20
            ? "bg-orange-400"
            : "bg-gray-300 dark:bg-gray-600";

  return (
    <div className="space-y-1">
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Synergy strength: <span className="font-medium">{label}</span>
      </p>
    </div>
  );
}
