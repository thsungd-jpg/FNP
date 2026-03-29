"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Breadcrumbs,
  Input,
  Card,
  CardContent,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  useLocalStorage,
  CategoryIcon,
} from "@fnp/ui";
import {
  ingredients as allIngredients,
  type CosmetologyIngredient,
} from "../../data/ingredients";
import {
  analyzeFormulation,
  scaleToBatch,
  generateINCILabel,
  type FormulationResult,
  type FormulationWarning,
} from "../../lib/formulation-engine";
import {
  getFormulationBySlug,
  presetFormulations,
  hydrateFormulationSelections,
  type FormulationPreset,
} from "../../data/formulations";

// ---------------------------------------------------------------------------
// Sub-types
// ---------------------------------------------------------------------------

interface SelectedIngredient {
  ingredient: CosmetologyIngredient;
  percentage: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatLabel(s: string) {
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const phaseColor: Record<string, string> = {
  oil_phase:
    "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300",
  water_phase:
    "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300",
  cool_down:
    "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300",
  either:
    "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300",
};

const severityStyle: Record<string, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300",
  warning:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300",
  critical:
    "border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300",
};

const severityIcon: Record<string, string> = {
  info: "ℹ️",
  warning: "⚠️",
  critical: "🚨",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function FormulatorPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useLocalStorage<SelectedIngredient[]>("fnp:formulator:selected", []);
  const [searchQuery, setSearchQuery] = useState("");
  const [batchSize, setBatchSize] = useLocalStorage<number>("fnp:formulator:batch-size", 100);
  const [result, setResult] = useState<FormulationResult | null>(null);
  const [activePreset, setActivePreset] = useState<FormulationPreset | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  const updatePresetParam = useCallback(
    (slug: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (slug) {
        params.set("preset", slug);
      } else {
        params.delete("preset");
      }

      const nextUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
      router.replace(nextUrl, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const resetFormulator = useCallback(() => {
    setSelected([]);
    setBatchSize(100);
    setResult(null);
    setActivePreset(null);
    updatePresetParam(null);
  }, [setSelected, setBatchSize, updatePresetParam]);

  const loadPreset = useCallback(
    (preset: FormulationPreset, syncUrl = true) => {
      const hydrated = hydrateFormulationSelections(preset);
      setSelected(
        hydrated.map((selection) => ({
          ingredient: selection.ingredient,
          percentage: selection.percentage,
        }))
      );
      setActivePreset(preset);
      setResult(null);
      setShowPresets(false);

      if (syncUrl) {
        updatePresetParam(preset.slug);
      }
    },
    [updatePresetParam]
  );

  useEffect(() => {
    const presetSlug = searchParams.get("preset");

    if (!presetSlug || activePreset?.slug === presetSlug) {
      return;
    }

    const preset = getFormulationBySlug(presetSlug);
    if (preset) {
      loadPreset(preset, false);
    }
  }, [activePreset?.slug, loadPreset, searchParams]);

  // Search ingredients
  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return allIngredients.slice(0, 20);
    const q = searchQuery.toLowerCase();
    return allIngredients
      .filter(
        (i) =>
          i.name_common.toLowerCase().includes(q) ||
          (i.cosmetology?.inci_name ?? "").toLowerCase().includes(q) ||
          i.category.includes(q) ||
          (i.benefits ?? []).some((b) => b.toLowerCase().includes(q))
      )
      .slice(0, 20);
  }, [searchQuery]);

  const isSelected = useCallback(
    (id: string) => selected.some((s) => s.ingredient.id === id),
    [selected]
  );

  const addIngredient = (ingredient: CosmetologyIngredient) => {
    if (isSelected(ingredient.id)) return;
    setSelected((prev) => [...prev, { ingredient, percentage: 5 }]);
    setResult(null);
  };

  const removeIngredient = (id: string) => {
    setSelected((prev) => prev.filter((s) => s.ingredient.id !== id));
    setResult(null);
  };

  const updatePercentage = (id: string, pct: number) => {
    setSelected((prev) =>
      prev.map((s) =>
        s.ingredient.id === id ? { ...s, percentage: Math.max(0, Math.min(100, pct)) } : s
      )
    );
    setResult(null);
  };

  const totalPct = selected.reduce((s, i) => s + i.percentage, 0);

  const handleAnalyze = () => {
    if (selected.length === 0) return;
    const analysis = analyzeFormulation(selected);
    setResult(analysis);
  };

  const handleClear = () => {
    setSelected([]);
    setResult(null);
    setActivePreset(null);
    updatePresetParam(null);
  };

  return (
    <main className="flex-1 px-6 py-10 max-w-7xl mx-auto w-full">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Formulator" }]} className="mb-6" />
      {/* Header */}
      <div className="text-center mb-10 space-y-3">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-plum-800 dark:text-plum-200">
          ⚗️ Formulation Engine
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Build cosmetic formulations with real-time HLB calculations, phase
          management, comedogenicity scoring, and preservation guidance.
        </p>
      </div>

      {/* Preset Browser */}
      <div className="mb-8">
        <button
          onClick={() => setShowPresets((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-plum-600 dark:text-plum-300 hover:text-plum-800 dark:hover:text-plum-100 transition-colors"
        >
          <span>{showPresets ? "▾" : "▸"}</span>
          <span>Preset Formulations ({presetFormulations.length})</span>
        </button>

        {showPresets && (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {presetFormulations.map((preset) => (
              <button
                key={preset.slug}
                onClick={() => loadPreset(preset)}
                className={`text-left rounded-xl border p-4 transition-all hover:border-plum-400 hover:bg-plum-50/50 dark:hover:bg-plum-900/20 ${
                  activePreset?.slug === preset.slug
                    ? "border-plum-500 bg-plum-50 dark:bg-plum-900/30"
                    : "border-border"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-heading text-sm font-semibold truncate">
                    {preset.title}
                  </span>
                  {preset.featured && (
                    <Badge variant="secondary" className="text-[10px] shrink-0">
                      Featured
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {preset.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="text-[10px]">
                    {preset.product_type}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">
                    {preset.recipe.length} ingredients
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Ingredient Picker (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Add Ingredients
            </label>
            <Input
              type="search"
              placeholder="Search by name, INCI, category, or benefit…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 rounded-xl border-plum-200 focus:border-plum-500"
            />
          </div>

          {/* Suggestions grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
            {filtered.map((ingredient) => {
              const sel = isSelected(ingredient.id);
              return (
                <button
                  key={ingredient.id}
                  onClick={() => !sel && addIngredient(ingredient)}
                  disabled={sel}
                  className={`flex items-center gap-3 rounded-lg border p-3 text-left text-sm transition-all
                    ${
                      sel
                        ? "opacity-40 cursor-not-allowed border-muted"
                        : "cursor-pointer hover:border-plum-300 hover:bg-plum-50/50 dark:hover:bg-plum-900/20 border-border"
                    }`}
                >
                  <span className="text-xl shrink-0 text-plum-600 dark:text-plum-400">
                    <CategoryIcon category={ingredient.category} className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {ingredient.name_common}
                    </p>
                    {ingredient.cosmetology?.inci_name && (
                      <p className="text-xs font-mono text-muted-foreground truncate">
                        {ingredient.cosmetology.inci_name}
                      </p>
                    )}
                  </div>
                  {ingredient.cosmetology?.phase && (
                    <Badge
                      variant="secondary"
                      className={`ml-auto text-[10px] shrink-0 ${phaseColor[ingredient.cosmetology.phase] ?? ""}`}
                    >
                      {formatLabel(ingredient.cosmetology.phase)}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Ingredients Table */}
          {selected.length > 0 && (
            <div className="space-y-3">
              {activePreset && (
                <div className="rounded-lg border border-plum-200 dark:border-plum-800 bg-plum-50/60 dark:bg-plum-900/20 px-4 py-3">
                  <p className="text-sm font-semibold text-plum-700 dark:text-plum-300">
                    {activePreset.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {activePreset.description}
                  </p>
                  {activePreset.instructions.length > 0 && (
                    <ol className="mt-2 space-y-1 text-xs text-muted-foreground list-decimal list-inside">
                      {activePreset.instructions.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  )}
                </div>
              )}
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Formula ({selected.length} ingredient{selected.length !== 1 ? "s" : ""})
                </h3>
                <button
                  onClick={handleClear}
                  className="text-xs text-plum-500 hover:text-plum-700 dark:text-plum-400 dark:hover:text-plum-200 underline"
                >
                  Clear all
                </button>
              </div>

              <div className="rounded-xl border divide-y">
                {selected.map(({ ingredient, percentage }) => (
                  <div
                    key={ingredient.id}
                    className="flex items-center gap-3 px-4 py-3"
                  >
                    <span className="text-lg shrink-0 text-plum-600 dark:text-plum-400">
                      <CategoryIcon category={ingredient.category} className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">
                        {ingredient.name_common}
                      </p>
                      {ingredient.cosmetology?.phase && (
                        <span className="text-[10px] text-muted-foreground capitalize">
                          {formatLabel(ingredient.cosmetology.phase)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        step={0.5}
                        value={percentage}
                        onChange={(e) =>
                          updatePercentage(
                            ingredient.id,
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-20 h-8 text-center text-sm"
                      />
                      <span className="text-xs text-muted-foreground">%</span>
                      <button
                        onClick={() => removeIngredient(ingredient.id)}
                        className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        aria-label={`Remove ${ingredient.name_common}`}
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total bar */}
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Total</span>
                <span
                  className={`font-bold ${
                    totalPct > 100.5
                      ? "text-red-600"
                      : totalPct >= 99.5
                        ? "text-emerald-600"
                        : "text-muted-foreground"
                  }`}
                >
                  {totalPct.toFixed(1)}%
                </span>
              </div>

              {/* Batch scaling */}
              <div className="flex items-center gap-3">
                <label className="text-sm text-muted-foreground whitespace-nowrap">
                  Batch size:
                </label>
                <Input
                  type="number"
                  min={1}
                  value={batchSize}
                  onChange={(e) =>
                    setBatchSize(Math.max(1, parseInt(e.target.value) || 100))
                  }
                  className="w-24 h-8 text-sm"
                />
                <span className="text-sm text-muted-foreground">grams</span>
              </div>

              {/* Analyze button */}
              <div className="flex gap-2">
                <Button
                  size="lg"
                  onClick={handleAnalyze}
                  disabled={selected.length === 0}
                  className="flex-1 h-14 rounded-xl font-heading font-semibold text-base"
                >
                  Analyze Formulation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={resetFormulator}
                  disabled={selected.length === 0}
                  className="h-14 rounded-xl px-4"
                >
                  Reset
                </Button>
              </div>
            </div>
          )}

          {selected.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-4xl mb-3">⚗️</p>
              <p className="text-base font-medium">
                Search and add ingredients to start formulating
              </p>
              <p className="text-sm mt-1">
                The engine will calculate HLB, comedogenicity, phase assignment,
                and preservation needs automatically.
              </p>
            </div>
          )}
        </div>

        {/* Right: Results (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <FormulationResultPanel result={result} batchSize={batchSize} />
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-3xl mb-3">📊</p>
                <p className="text-sm font-medium text-muted-foreground">
                  Analysis will appear here
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Add ingredients and click &quot;Analyze Formulation&quot;
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Result Panel
// ---------------------------------------------------------------------------

function FormulationResultPanel({
  result,
  batchSize,
}: {
  result: FormulationResult;
  batchSize: number;
}) {
  const scaled = scaleToBatch(result.entries, batchSize);
  const inciLabel = generateINCILabel(result.entries);

  return (
    <div className="space-y-5">
      {/* Validity badge */}
      <div className="flex items-center gap-2">
        <Badge
          variant={result.isValid ? "default" : "destructive"}
          className="text-sm px-3 py-1"
        >
          {result.isValid ? "✅ Valid" : "❌ Issues Found"}
        </Badge>
        <span className="text-sm text-muted-foreground">
          {result.totalPercent.toFixed(1)}% total
        </span>
      </div>

      <Tabs defaultValue="phases">
        <TabsList className="w-full">
          <TabsTrigger value="phases" className="flex-1">
            Phases
          </TabsTrigger>
          <TabsTrigger value="analysis" className="flex-1">
            Analysis
          </TabsTrigger>
          <TabsTrigger value="batch" className="flex-1">
            Batch
          </TabsTrigger>
        </TabsList>

        {/* Phases Tab */}
        <TabsContent value="phases" className="space-y-4 pt-2">
          <PhaseGroup
            title="Oil Phase"
            emoji="🫒"
            entries={result.phases.oil}
            color="amber"
          />
          <PhaseGroup
            title="Water Phase"
            emoji="💧"
            entries={result.phases.water}
            color="blue"
          />
          <PhaseGroup
            title="Cool-Down Phase"
            emoji="❄️"
            entries={result.phases.coolDown}
            color="purple"
          />
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4 pt-2">
          {/* HLB */}
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="font-heading text-sm font-semibold">
                HLB Analysis
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Required HLB</p>
                  <p className="font-bold text-lg">
                    {result.hlb.requiredHLB.toFixed(1)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Emulsion Type</p>
                  <p className="font-bold text-lg uppercase">
                    {result.hlb.emulsionType === "none"
                      ? "N/A"
                      : result.hlb.emulsionType}
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {result.hlb.recommendation}
              </p>
            </CardContent>
          </Card>

          {/* Comedogenicity */}
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="font-heading text-sm font-semibold">
                Comedogenicity
              </h4>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold">
                  {result.comedogenicityComposite.toFixed(1)}
                </span>
                <span className="text-sm text-muted-foreground">/5</span>
                <Badge variant="secondary">{result.comedogenicityLabel}</Badge>
              </div>
              {/* Visual bar */}
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`flex-1 h-2.5 rounded-full ${
                      level <= Math.round(result.comedogenicityComposite)
                        ? level <= 1
                          ? "bg-emerald-500"
                          : level <= 3
                            ? "bg-amber-500"
                            : "bg-red-500"
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Preservation */}
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="font-heading text-sm font-semibold">
                Preservation
              </h4>
              <Badge variant="secondary">{result.preservation.system}</Badge>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {result.preservation.reason}
              </p>
              <p className="text-xs text-muted-foreground">
                Typical %: {result.preservation.typicalPct}
              </p>
            </CardContent>
          </Card>

          {/* Warnings */}
          {result.warnings.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-semibold">
                Warnings ({result.warnings.length})
              </h4>
              {result.warnings.map((w, i) => (
                <WarningCard key={i} warning={w} />
              ))}
            </div>
          )}

          {/* INCI Label */}
          {inciLabel && (
            <Card>
              <CardContent className="p-4 space-y-2">
                <h4 className="font-heading text-sm font-semibold">
                  INCI Label (Descending Order)
                </h4>
                <p className="text-xs font-mono leading-relaxed text-muted-foreground break-words">
                  {inciLabel}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Batch Tab */}
        <TabsContent value="batch" className="space-y-4 pt-2">
          <Card>
            <CardContent className="p-4">
              <h4 className="font-heading text-sm font-semibold mb-3">
                Batch: {batchSize}g
              </h4>
              <div className="divide-y">
                {scaled.map((entry) => (
                  <div
                    key={entry.ingredient.id}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-plum-600 dark:text-plum-400">
                        <CategoryIcon category={entry.ingredient.category} className="size-4" />
                      </span>
                      <span className="truncate">
                        {entry.ingredient.name_common}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 text-right">
                      <span className="text-muted-foreground">
                        {entry.percentage}%
                      </span>
                      <span className="font-semibold w-16">
                        {entry.grams.toFixed(1)}g
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t flex items-center justify-between font-semibold text-sm">
                <span>Total</span>
                <span>
                  {scaled
                    .reduce((s, e) => s + e.grams, 0)
                    .toFixed(1)}
                  g
                </span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function PhaseGroup({
  title,
  emoji,
  entries,
  color,
}: {
  title: string;
  emoji: string;
  entries: Array<{ ingredient: CosmetologyIngredient; percentage: number }>;
  color: string;
}) {
  if (entries.length === 0) return null;
  const total = entries.reduce((s, e) => s + e.percentage, 0);

  return (
    <Card>
      <CardContent className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="font-heading text-sm font-semibold flex items-center gap-2">
            <span>{emoji}</span> {title}
          </h4>
          <span className={`text-xs font-medium text-${color}-600 dark:text-${color}-400`}>
            {total.toFixed(1)}%
          </span>
        </div>
        <div className="space-y-1">
          {entries.map((e) => (
            <div
              key={e.ingredient.id}
              className="flex items-center justify-between text-sm"
            >
              <span className="truncate text-muted-foreground">
                {e.ingredient.name_common}
              </span>
              <span className="font-medium shrink-0 ml-2">{e.percentage}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function WarningCard({ warning }: { warning: FormulationWarning }) {
  return (
    <div
      className={`rounded-lg border p-3 text-sm ${severityStyle[warning.severity]}`}
    >
      <div className="flex items-start gap-2">
        <span className="shrink-0">{severityIcon[warning.severity]}</span>
        <div>
          <p className="leading-relaxed">{warning.message}</p>
          {warning.ingredient && (
            <p className="text-xs mt-1 opacity-75">
              Ingredient: {warning.ingredient}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
