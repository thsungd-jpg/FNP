#!/usr/bin/env tsx
/**
 * wi-if Seed Pipeline
 *
 * Imports the 100 static herbal ingredients from the local data file
 * into the Supabase `ingredients` + `herbal_ingredient_data` tables.
 *
 * Usage:
 *   pnpm db:seed              (from packages/database)
 *   pnpm --filter @wi-if/database db:seed  (from workspace root)
 */

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Resolve env
// ---------------------------------------------------------------------------
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("❌  Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false },
});

// ---------------------------------------------------------------------------
// Load the local ingredient data
// (dynamic import so the seed script stays decoupled from the app)
// ---------------------------------------------------------------------------
async function loadIngredients() {
  // Use a relative path to the herbal data file
  const mod = await import(
    "../../../apps/herbal/src/data/ingredients" as string
  );
  return mod.ingredients as Array<Record<string, unknown>>;
}

// ---------------------------------------------------------------------------
// Seed helpers
// ---------------------------------------------------------------------------
async function upsertIngredient(raw: Record<string, unknown>) {
  // Separate the herbal extension data from the hub ingredient
  const { herbal, ...hub } = raw;

  // Remove any fields that don't exist in the DB table
  const ingredient = {
    id: hub.id,
    slug: hub.slug,
    name_common: hub.name_common,
    name_scientific: hub.name_scientific ?? null,
    category: hub.category,
    description: hub.description ?? null,
    plant_family: hub.plant_family ?? null,
    geographic_origin: hub.geographic_origin ?? null,
    ph_value: hub.ph_value ?? null,
    alkaline_rating: hub.alkaline_rating ?? null,
    traditions: hub.traditions ?? null,
    compounds: hub.compounds ?? null,
    benefits: hub.benefits ?? null,
    contraindications: hub.contraindications ?? null,
    artwork_url: hub.artwork_url ?? null,
    artwork_style: hub.artwork_style ?? null,
    sources: hub.sources ?? null,
    editions: hub.editions ?? ["herbal"],
    status: hub.status ?? "published",
  };

  const { error: ingError } = await supabase
    .from("ingredients")
    .upsert(ingredient, { onConflict: "slug" });

  if (ingError) {
    console.error(`  ⚠ ingredients upsert failed for ${ingredient.slug}:`, ingError.message);
    return false;
  }

  // Insert herbal extension data if present
  if (herbal && typeof herbal === "object") {
    const herbalData = {
      ingredient_id: ingredient.id,
      nutrients: (herbal as Record<string, unknown>).nutrients ?? null,
      preparation_methods: (herbal as Record<string, unknown>).preparation_methods ?? null,
      homeopathic_uses: (herbal as Record<string, unknown>).homeopathic_uses ?? null,
      sourcing_guidance: (herbal as Record<string, unknown>).sourcing_guidance ?? null,
      quality_markers: (herbal as Record<string, unknown>).quality_markers ?? null,
      peak_season: (herbal as Record<string, unknown>).peak_season ?? null,
    };

    const { error: herbalError } = await supabase
      .from("herbal_ingredient_data")
      .upsert(herbalData, { onConflict: "ingredient_id" });

    if (herbalError) {
      console.error(`  ⚠ herbal_ingredient_data upsert failed for ${ingredient.slug}:`, herbalError.message);
    }
  }

  return true;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log("🌿  wi-if Seed Pipeline");
  console.log(`    Target: ${url}`);
  console.log("");

  const ingredients = await loadIngredients();
  console.log(`📦  Loaded ${ingredients.length} ingredients from local data`);
  console.log("");

  let success = 0;
  let failed = 0;

  for (const item of ingredients) {
    const ok = await upsertIngredient(item);
    if (ok) {
      success++;
      process.stdout.write(`\r  ✓ Seeded ${success}/${ingredients.length}`);
    } else {
      failed++;
    }
  }

  console.log("");
  console.log("");
  console.log(`✅  Seed complete: ${success} succeeded, ${failed} failed`);

  // Verify counts
  const { count } = await supabase
    .from("ingredients")
    .select("*", { count: "exact", head: true });
  console.log(`📊  Total ingredients in DB: ${count}`);
}

main().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
