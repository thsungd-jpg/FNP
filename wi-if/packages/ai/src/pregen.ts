#!/usr/bin/env tsx
/**
 * wi-if — Pre-generate & Cache Top 200 Combinations
 *
 * Runs each combination through the tag-match engine (Tier 2) and writes
 * results to the Supabase synthesis_cache table. This ensures first-time
 * user requests for popular combinations resolve from cache (Tier 1).
 *
 * Usage:
 *   pnpm pregen             (from packages/ai)
 *   pnpm --filter @wi-if/ai pregen  (from workspace root)
 *
 * Env vars required:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */

import "dotenv/config";
import type { Ingredient } from "@wi-if/types";
import type { SynthesizerQuery } from "./types";
import { tagMatch } from "./tag-match";
import { setCache, hashQuery } from "./cache";
import { TOP_200_COMBINATIONS } from "./combinations";

// ---------------------------------------------------------------------------
// Load ingredients — re-use the herbal app's data
// ---------------------------------------------------------------------------
async function loadIngredients(): Promise<Map<string, Ingredient>> {
  const mod = await import(
    "../../../apps/herbal/src/data/ingredients" as string
  );
  const items = mod.ingredients as Ingredient[];
  const map = new Map<string, Ingredient>();
  for (const i of items) map.set(i.id, i);
  return map;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log("🔄 wi-if Pre-generation: Top 200 Combinations\n");

  const ingredientMap = await loadIngredients();
  console.log(`  📦 Loaded ${ingredientMap.size} ingredients\n`);

  let cached = 0;
  let skipped = 0;
  let failed = 0;
  const latencies: number[] = [];

  for (let idx = 0; idx < TOP_200_COMBINATIONS.length; idx++) {
    const ids = TOP_200_COMBINATIONS[idx];
    const ingredients = ids
      .map((id) => ingredientMap.get(id))
      .filter(Boolean) as Ingredient[];

    if (ingredients.length < 2) {
      skipped++;
      continue;
    }

    const names = ingredients.map((i) => i.name_common).join(" + ");
    const query: SynthesizerQuery = {
      ingredient_ids: ids,
      edition: "herbal",
    };

    const start = performance.now();

    try {
      // Run tag-match (Tier 2 — no API call)
      const result = tagMatch(query, ingredients);
      const elapsed = performance.now() - start;
      latencies.push(elapsed);

      if (!result) {
        console.log(`  ⏭️  [${idx + 1}/${TOP_200_COMBINATIONS.length}] ${names} — no tag match (skipped)`);
        skipped++;
        continue;
      }

      // Write to cache
      await setCache(query, result, 90); // 90-day TTL for pre-generated

      cached++;
      const hash = await hashQuery(query);
      console.log(
        `  ✅ [${idx + 1}/${TOP_200_COMBINATIONS.length}] ${names} — ${result.sections.length} sections, ${elapsed.toFixed(1)}ms, hash: ${hash.slice(0, 12)}…`
      );
    } catch (err) {
      failed++;
      console.error(
        `  ❌ [${idx + 1}/${TOP_200_COMBINATIONS.length}] ${names} — error:`,
        err instanceof Error ? err.message : err
      );
    }
  }

  // Summary
  const avgLatency = latencies.length > 0
    ? latencies.reduce((a, b) => a + b, 0) / latencies.length
    : 0;
  const maxLatency = latencies.length > 0 ? Math.max(...latencies) : 0;
  const p95 = latencies.length > 0
    ? latencies.sort((a, b) => a - b)[Math.floor(latencies.length * 0.95)]
    : 0;

  console.log("\n" + "=".repeat(60));
  console.log("📊 Pre-generation Summary");
  console.log("=".repeat(60));
  console.log(`  Total combinations: ${TOP_200_COMBINATIONS.length}`);
  console.log(`  ✅ Cached:   ${cached}`);
  console.log(`  ⏭️  Skipped:  ${skipped}`);
  console.log(`  ❌ Failed:   ${failed}`);
  console.log(`  ⏱  Avg latency:  ${avgLatency.toFixed(1)}ms`);
  console.log(`  ⏱  P95 latency:  ${p95.toFixed(1)}ms`);
  console.log(`  ⏱  Max latency:  ${maxLatency.toFixed(1)}ms`);
  console.log(`  ${maxLatency < 500 ? "✅" : "⚠️"}  Target < 500ms: ${maxLatency < 500 ? "PASS" : "FAIL"}`);
  console.log("=".repeat(60));

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
