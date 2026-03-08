import { supabase } from "./client";
import type {
  Ingredient,
  SearchFilters,
  CosmetologySearchFilters,
  PaginatedResponse,
  WhatIfArticle,
  HerbalRecipe,
  RecipeFilters,
  UserCollection,
  CollectionItem,
  CollectionWithItems,
  CollectionItemType,
} from "@wi-if/types";

// ---------------------------------------------------------------------------
// Ingredient Queries
// ---------------------------------------------------------------------------

/**
 * Fetch a paginated list of ingredients, optionally filtered.
 */
export async function getIngredients(
  filters: SearchFilters = {}
): Promise<PaginatedResponse<Ingredient>> {
  const page = filters.page ?? 1;
  const perPage = filters.per_page ?? 24;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("ingredients")
    .select("*", { count: "exact" })
    .eq("status", "published")
    .range(from, to);

  if (filters.category?.length) {
    query = query.in("category", filters.category);
  }

  if (filters.edition?.length) {
    query = query.overlaps("editions", filters.edition);
  }

  if (filters.alkaline_rating?.length) {
    query = query.in("alkaline_rating", filters.alkaline_rating);
  }

  if (filters.ph_range) {
    query = query
      .gte("ph_value", filters.ph_range.min)
      .lte("ph_value", filters.ph_range.max);
  }

  if (filters.benefits?.length) {
    query = query.overlaps("benefits", filters.benefits);
  }

  const sortCol = filters.sort_by ?? "name_common";
  const sortOrder = filters.sort_order === "desc";
  query = query.order(sortCol === "name" ? "name_common" : sortCol, {
    ascending: !sortOrder,
  });

  const { data, error, count } = await query;

  if (error) throw error;

  return {
    data: (data ?? []) as Ingredient[],
    total: count ?? 0,
    page,
    per_page: perPage,
    has_more: (count ?? 0) > from + perPage,
  };
}

/**
 * Fetch a single ingredient by slug, including all edition extensions.
 */
export async function getIngredientBySlug(slug: string) {
  const { data: ingredient, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;
  if (!ingredient) return null;

  // Fetch edition-specific data in parallel
  const [herbalRes, cosmoRes, vitalityRes] = await Promise.all([
    supabase
      .from("herbal_ingredient_data")
      .select("*")
      .eq("ingredient_id", ingredient.id)
      .maybeSingle(),
    supabase
      .from("cosmetology_ingredient_data")
      .select("*")
      .eq("ingredient_id", ingredient.id)
      .maybeSingle(),
    supabase
      .from("vitality_compounds")
      .select("*")
      .eq("ingredient_id", ingredient.id),
  ]);

  return {
    ...ingredient,
    herbal: herbalRes.data ?? null,
    cosmetology: cosmoRes.data ?? null,
    vitality_compounds: vitalityRes.data ?? [],
  };
}

/**
 * Check synthesis cache before calling AI.
 */
export async function checkSynthesisCache(
  table: "herbal_syntheses" | "cosmetology_formulations",
  combinationHash: string
) {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .eq("combination_hash", combinationHash)
    .maybeSingle();

  if (error) throw error;
  return data;
}

/**
 * Get synergies for a given ingredient.
 */
export async function getIngredientSynergies(ingredientId: string) {
  const { data, error } = await supabase
    .from("ingredient_synergies")
    .select(`
      *,
      ingredient_a:ingredients!ingredient_a_id(id, slug, name_common, artwork_url),
      ingredient_b:ingredients!ingredient_b_id(id, slug, name_common, artwork_url)
    `)
    .or(`ingredient_a_id.eq.${ingredientId},ingredient_b_id.eq.${ingredientId}`);

  if (error) throw error;
  return data ?? [];
}

// ---------------------------------------------------------------------------
// What-If Article Queries (S4-01)
// ---------------------------------------------------------------------------

/**
 * Fetch all What-If articles, optionally filtered by tag.
 */
export async function getWhatIfArticles(
  options: { tag?: string; featured?: boolean; page?: number; per_page?: number } = {}
): Promise<PaginatedResponse<WhatIfArticle>> {
  const page = options.page ?? 1;
  const perPage = options.per_page ?? 20;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("what_if_articles")
    .select("*", { count: "exact" })
    .range(from, to)
    .order("created_at", { ascending: false });

  if (options.tag) {
    query = query.contains("tags", [options.tag]);
  }

  if (options.featured !== undefined) {
    query = query.eq("featured", options.featured);
  }

  const { data, error, count } = await query;
  if (error) throw error;

  return {
    data: (data ?? []) as WhatIfArticle[],
    total: count ?? 0,
    page,
    per_page: perPage,
    has_more: (count ?? 0) > from + perPage,
  };
}

/**
 * Fetch a single What-If article by slug.
 */
export async function getWhatIfArticleBySlug(
  slug: string
): Promise<WhatIfArticle | null> {
  const { data, error } = await supabase
    .from("what_if_articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return (data as WhatIfArticle) ?? null;
}

// ---------------------------------------------------------------------------
// Recipe Queries (S4-02)
// ---------------------------------------------------------------------------

/**
 * Fetch paginated recipes with multi-faceted filtering.
 */
export async function getRecipes(
  filters: RecipeFilters = {}
): Promise<PaginatedResponse<HerbalRecipe>> {
  const page = filters.page ?? 1;
  const perPage = filters.per_page ?? 24;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("herbal_recipes")
    .select("*", { count: "exact" })
    .range(from, to);

  if (filters.benefit_tags?.length) {
    query = query.overlaps("benefit_tags", filters.benefit_tags);
  }

  if (filters.tradition) {
    query = query.eq("tradition", filters.tradition);
  }

  if (filters.complexity?.length) {
    query = query.in("complexity", filters.complexity);
  }

  if (filters.prep_time_max) {
    query = query.lte("prep_time_minutes", filters.prep_time_max);
  }

  if (filters.season) {
    query = query.contains("season", [filters.season]);
  }

  const sortCol = filters.sort_by ?? "title";
  const sortDesc = filters.sort_order === "desc";
  query = query.order(sortCol, { ascending: !sortDesc });

  const { data, error, count } = await query;
  if (error) throw error;

  return {
    data: (data ?? []) as HerbalRecipe[],
    total: count ?? 0,
    page,
    per_page: perPage,
    has_more: (count ?? 0) > from + perPage,
  };
}

/**
 * Fetch a single recipe by slug.
 */
export async function getRecipeBySlug(
  slug: string
): Promise<HerbalRecipe | null> {
  const { data, error } = await supabase
    .from("herbal_recipes")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return (data as HerbalRecipe) ?? null;
}

// ---------------------------------------------------------------------------
// User Collection Queries (S4-03)
// ---------------------------------------------------------------------------

/**
 * Fetch all collections for a user.
 */
export async function getUserCollections(
  userId: string
): Promise<CollectionWithItems[]> {
  const { data, error } = await supabase
    .from("user_collections")
    .select(`
      *,
      items:collection_items(*)
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((c: Record<string, unknown>) => ({
    ...(c as unknown as UserCollection),
    items: ((c.items as CollectionItem[]) ?? []).sort(
      (a, b) => a.position - b.position
    ),
    item_count: ((c.items as CollectionItem[]) ?? []).length,
  }));
}

/**
 * Fetch a single collection by ID with its items.
 */
export async function getCollectionById(
  collectionId: string
): Promise<CollectionWithItems | null> {
  const { data, error } = await supabase
    .from("user_collections")
    .select(`
      *,
      items:collection_items(*)
    `)
    .eq("id", collectionId)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  if (!data) return null;

  const raw = data as Record<string, unknown>;
  return {
    ...(raw as unknown as UserCollection),
    items: ((raw.items as CollectionItem[]) ?? []).sort(
      (a, b) => a.position - b.position
    ),
    item_count: ((raw.items as CollectionItem[]) ?? []).length,
  };
}

/**
 * Create a new collection.
 */
export async function createCollection(params: {
  user_id: string;
  name: string;
  description?: string;
  edition?: string;
  is_public?: boolean;
}): Promise<UserCollection> {
  const { data, error } = await supabase
    .from("user_collections")
    .insert({
      user_id: params.user_id,
      name: params.name,
      description: params.description ?? null,
      edition: params.edition ?? null,
      is_public: params.is_public ?? false,
    })
    .select()
    .single();

  if (error) throw error;
  return data as UserCollection;
}

/**
 * Update a collection's metadata.
 */
export async function updateCollection(
  collectionId: string,
  updates: { name?: string; description?: string; is_public?: boolean }
): Promise<UserCollection> {
  const { data, error } = await supabase
    .from("user_collections")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", collectionId)
    .select()
    .single();

  if (error) throw error;
  return data as UserCollection;
}

/**
 * Delete a collection and all its items (CASCADE).
 */
export async function deleteCollection(collectionId: string): Promise<void> {
  const { error } = await supabase
    .from("user_collections")
    .delete()
    .eq("id", collectionId);

  if (error) throw error;
}

/**
 * Add an item to a collection.
 */
export async function addCollectionItem(params: {
  collection_id: string;
  item_type: CollectionItemType;
  item_id: string;
  notes?: string;
}): Promise<CollectionItem> {
  // Get the next position
  const { count } = await supabase
    .from("collection_items")
    .select("*", { count: "exact", head: true })
    .eq("collection_id", params.collection_id);

  const { data, error } = await supabase
    .from("collection_items")
    .insert({
      collection_id: params.collection_id,
      item_type: params.item_type,
      item_id: params.item_id,
      notes: params.notes ?? null,
      position: (count ?? 0) + 1,
    })
    .select()
    .single();

  if (error) throw error;
  return data as CollectionItem;
}

/**
 * Remove an item from a collection.
 */
export async function removeCollectionItem(itemId: string): Promise<void> {
  const { error } = await supabase
    .from("collection_items")
    .delete()
    .eq("id", itemId);

  if (error) throw error;
}

/**
 * Reorder items within a collection.
 */
export async function reorderCollectionItems(
  items: Array<{ id: string; position: number }>
): Promise<void> {
  // Use individual updates (Supabase doesn't support batch upsert on non-PK conflicts easily)
  const updates = items.map(({ id, position }) =>
    supabase
      .from("collection_items")
      .update({ position })
      .eq("id", id)
  );

  const results = await Promise.all(updates);
  const failed = results.find((r) => r.error);
  if (failed?.error) throw failed.error;
}

/**
 * Fetch a public collection by its share slug (no auth required).
 */
export async function getPublicCollectionBySlug(
  shareSlug: string
): Promise<CollectionWithItems | null> {
  const { data, error } = await supabase
    .from("user_collections")
    .select(`
      *,
      items:collection_items(*)
    `)
    .eq("share_slug", shareSlug)
    .eq("is_public", true)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  if (!data) return null;

  const raw = data as Record<string, unknown>;
  return {
    ...(raw as unknown as UserCollection),
    items: ((raw.items as CollectionItem[]) ?? []).sort(
      (a, b) => a.position - b.position
    ),
    item_count: ((raw.items as CollectionItem[]) ?? []).length,
  };
}

// ---------------------------------------------------------------------------
// Cosmetology Ingredient Queries (S5-01)
// ---------------------------------------------------------------------------

/**
 * Fetch paginated cosmetology ingredients with multi-faceted filtering.
 * Joins ingredients (hub) with cosmetology_ingredient_data (spoke).
 */
export async function getCosmetologyIngredients(
  filters: CosmetologySearchFilters = {}
): Promise<PaginatedResponse<Ingredient>> {
  const page = filters.page ?? 1;
  const perPage = filters.per_page ?? 24;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("ingredients")
    .select(
      `
      *,
      cosmetology_ingredient_data!inner(*)
    `,
      { count: "exact" }
    )
    .eq("status", "published")
    .overlaps("editions", ["cosmetology"])
    .range(from, to);

  // Hub filters
  if (filters.category?.length) {
    query = query.in("category", filters.category);
  }

  if (filters.alkaline_rating?.length) {
    query = query.in("alkaline_rating", filters.alkaline_rating);
  }

  if (filters.benefits?.length) {
    query = query.overlaps("benefits", filters.benefits);
  }

  // Cosmetology spoke filters
  if (filters.skin_types?.length) {
    query = query.overlaps("cosmetology_ingredient_data.skin_types", filters.skin_types);
  }

  if (filters.hair_types?.length) {
    query = query.overlaps("cosmetology_ingredient_data.hair_types", filters.hair_types);
  }

  if (filters.comedogenic_rating_max !== undefined) {
    query = query.lte(
      "cosmetology_ingredient_data.comedogenic_rating",
      filters.comedogenic_rating_max
    );
  }

  if (filters.concern_tags?.length) {
    query = query.overlaps("cosmetology_ingredient_data.concern_tags", filters.concern_tags);
  }

  if (filters.phase?.length) {
    query = query.in("cosmetology_ingredient_data.phase", filters.phase);
  }

  if (filters.extraction_method?.length) {
    query = query.in(
      "cosmetology_ingredient_data.extraction_method",
      filters.extraction_method
    );
  }

  if (filters.safety_tier?.length) {
    query = query.in("cosmetology_ingredient_data.safety_tier", filters.safety_tier);
  }

  const sortCol = filters.sort_by ?? "name_common";
  const sortOrder = filters.sort_order === "desc";
  query = query.order(sortCol === "name" ? "name_common" : sortCol, {
    ascending: !sortOrder,
  });

  const { data, error, count } = await query;
  if (error) throw error;

  return {
    data: (data ?? []) as Ingredient[],
    total: count ?? 0,
    page,
    per_page: perPage,
    has_more: (count ?? 0) > from + perPage,
  };
}

/**
 * Fetch a single cosmetology ingredient by slug (hub + spoke).
 */
export async function getCosmetologyIngredientBySlug(slug: string) {
  const { data: ingredient, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;
  if (!ingredient) return null;

  const { data: cosmoData } = await supabase
    .from("cosmetology_ingredient_data")
    .select("*")
    .eq("ingredient_id", ingredient.id)
    .maybeSingle();

  return {
    ...ingredient,
    cosmetology: cosmoData ?? null,
  };
}
