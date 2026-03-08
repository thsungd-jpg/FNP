// ============================================================================
// wi-if AI Synthesizer — Tier 1: Cache Layer
// ============================================================================

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { SynthesizerQuery, SynthesizerResponse, SynthesisCacheRow } from "./types";

// ---------------------------------------------------------------------------
// Hash generation — deterministic query fingerprint
// ---------------------------------------------------------------------------
function sortedKey(query: SynthesizerQuery): string {
  const ids = [...query.ingredient_ids].sort();
  return `${query.edition}::${ids.join(",")}::${query.output_preference ?? ""}`;
}

export async function hashQuery(query: SynthesizerQuery): Promise<string> {
  const key = sortedKey(query);
  // Web Crypto API works in Node 18+ and Edge runtimes
  const encoded = new TextEncoder().encode(key);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ---------------------------------------------------------------------------
// Supabase client (lazy, uses service role for cache writes)
// ---------------------------------------------------------------------------
let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Missing Supabase env vars for cache layer");
  _client = createClient(url, key, { auth: { persistSession: false } });
  return _client;
}

// ---------------------------------------------------------------------------
// Cache operations
// ---------------------------------------------------------------------------
const CACHE_TABLE = "synthesis_cache";
const DEFAULT_TTL_DAYS = 30;

export async function getCached(
  query: SynthesizerQuery
): Promise<SynthesizerResponse | null> {
  const hash = await hashQuery(query);
  const client = getClient();

  const { data, error } = await client
    .from(CACHE_TABLE)
    .select("*")
    .eq("combination_hash", hash)
    .eq("edition", query.edition)
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (error || !data) return null;

  // Bump hit counter (fire-and-forget)
  client
    .from(CACHE_TABLE)
    .update({ hit_count: (data as SynthesisCacheRow).hit_count + 1 })
    .eq("id", data.id)
    .then(() => {});

  return (data as SynthesisCacheRow).response_payload;
}

export async function setCache(
  query: SynthesizerQuery,
  response: SynthesizerResponse,
  ttlDays = DEFAULT_TTL_DAYS
): Promise<void> {
  const hash = await hashQuery(query);
  const client = getClient();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + ttlDays);

  await client.from(CACHE_TABLE).upsert(
    {
      combination_hash: hash,
      edition: query.edition,
      tier: response.tier,
      query_payload: query,
      response_payload: response,
      hit_count: 1,
      expires_at: expiresAt.toISOString(),
    },
    { onConflict: "combination_hash,edition" }
  );
}
