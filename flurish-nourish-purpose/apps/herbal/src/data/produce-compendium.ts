import produceCompendiumData from "./produce-compendium.json";

export const produceCompendium = produceCompendiumData;

export type ProduceCompendium = typeof produceCompendium;
export type ProduceCompendiumEntry = ProduceCompendium["entries"][number];

export function createProduceCompendiumIndex(
  entries: ProduceCompendiumEntry[] = produceCompendium.entries,
) {
  return new Map(entries.map((entry) => [entry.slug, entry]));
}

export const produceCompendiumIndex = createProduceCompendiumIndex();

export function buildProduceCompendiumSearchText(entry: ProduceCompendiumEntry) {
  return [
    entry.name,
    entry.canonical_name,
    ...entry.aliases,
    entry.entry_overview.abstract,
    entry.taxonomy.botanical_name ?? "",
    entry.taxonomy.produce_group,
    entry.taxonomy.broad_family,
    entry.classification.alkaline_context,
    entry.seasonality.harvest_window_summary,
    entry.seasonality.climate_profile,
    entry.seasonality.availability_profile,
    entry.seasonality.seasonality_narrative,
    entry.seasonality.procurement_posture,
    entry.sensory_profile.flavor,
    entry.sensory_profile.texture,
    entry.sensory_profile.aroma_and_behavior,
    entry.sensory_profile.ripeness_or_cooking_arc,
    ...entry.nutrition_profile.key_nutrients,
    entry.nutrition_profile.summary,
    entry.nutrition_profile.interpretive_narrative,
    ...entry.nutrition_profile.likely_support_areas,
    ...entry.culinary_intelligence.best_uses_from_source,
    ...entry.culinary_intelligence.expanded_uses,
    ...entry.culinary_intelligence.pairing_affinities,
    entry.culinary_intelligence.kitchen_strategy,
    entry.origin_and_context.source_origin,
    entry.origin_and_context.origin_narrative,
    entry.wellness_context.orientation,
    entry.wellness_context.food_strategy_reading,
    ...entry.wellness_context.cautions,
  ]
    .join(" ")
    .toLowerCase();
}