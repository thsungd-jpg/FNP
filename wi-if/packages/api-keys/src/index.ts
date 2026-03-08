import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { createServiceClient } from "@wi-if/database";

// ---------------------------------------------------------------------------
// API Key generation and validation
// ---------------------------------------------------------------------------

/** Generate a new API key. Returns the raw key (show once) and its hash. */
export function generateApiKey(): { rawKey: string; keyHash: string; keyPrefix: string } {
  const rawKey = `wiif_${randomBytes(32).toString("hex")}`;
  const keyHash = createHash("sha256").update(rawKey).digest("hex");
  const keyPrefix = rawKey.slice(0, 12);
  return { rawKey, keyHash, keyPrefix };
}

/** Hash a raw API key for lookup. */
export function hashApiKey(rawKey: string): string {
  return createHash("sha256").update(rawKey).digest("hex");
}

// ---------------------------------------------------------------------------
// CRUD operations
// ---------------------------------------------------------------------------

export interface ApiKeyRecord {
  id: string;
  user_id: string;
  key_prefix: string;
  name: string;
  tier: "developer" | "researcher";
  rate_limit: number;
  is_active: boolean;
  last_used_at: string | null;
  created_at: string;
  expires_at: string | null;
}

/** Create a new API key for a user. Returns the raw key (display once). */
export async function createApiKey(opts: {
  userId: string;
  name?: string;
  tier?: "developer" | "researcher";
}): Promise<{ key: string; record: ApiKeyRecord }> {
  const { rawKey, keyHash, keyPrefix } = generateApiKey();
  const supabase = createServiceClient();

  const { data, error } = await supabase
    .from("api_keys")
    .insert({
      user_id: opts.userId,
      key_hash: keyHash,
      key_prefix: keyPrefix,
      name: opts.name ?? "Default",
      tier: opts.tier ?? "developer",
      rate_limit: opts.tier === "researcher" ? 500 : 100,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create API key: ${error.message}`);
  return { key: rawKey, record: data as ApiKeyRecord };
}

/** Validate an API key. Returns the key record if valid, null otherwise. */
export async function validateApiKey(rawKey: string): Promise<ApiKeyRecord | null> {
  if (!rawKey.startsWith("wiif_")) return null;

  const keyPrefix = rawKey.slice(0, 12);
  const keyHash = hashApiKey(rawKey);
  const supabase = createServiceClient();

  // Fetch by prefix first, then compare hash with timing-safe comparison
  const { data, error } = await supabase
    .from("api_keys")
    .select("*")
    .eq("key_prefix", keyPrefix)
    .eq("is_active", true)
    .single();

  if (error || !data) return null;

  // Timing-safe comparison to prevent timing attacks
  const storedHash = Buffer.from(data.key_hash, "hex");
  const providedHash = Buffer.from(keyHash, "hex");
  if (storedHash.length !== providedHash.length || !timingSafeEqual(storedHash, providedHash)) {
    return null;
  }

  // Check expiration
  if (data.expires_at && new Date(data.expires_at) < new Date()) return null;

  // Touch last_used_at (fire and forget)
  supabase
    .from("api_keys")
    .update({ last_used_at: new Date().toISOString() })
    .eq("id", data.id)
    .then(() => {});

  return data as ApiKeyRecord;
}

/** List API keys for a user (without hashes). */
export async function listApiKeys(userId: string): Promise<ApiKeyRecord[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("api_keys")
    .select("id, user_id, key_prefix, name, tier, rate_limit, is_active, last_used_at, created_at, expires_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Failed to list API keys: ${error.message}`);
  return (data ?? []) as ApiKeyRecord[];
}

/** Revoke an API key. */
export async function revokeApiKey(keyId: string, userId: string): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase
    .from("api_keys")
    .update({ is_active: false })
    .eq("id", keyId)
    .eq("user_id", userId);

  if (error) throw new Error(`Failed to revoke API key: ${error.message}`);
}

// ---------------------------------------------------------------------------
// Rate limiting (in-memory, per-process — use Redis in production)
// ---------------------------------------------------------------------------
const rateLimitMap = new Map<string, { count: number; windowStart: number }>();
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function checkRateLimit(keyId: string, limit: number): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(keyId);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimitMap.set(keyId, { count: 1, windowStart: now });
    return { allowed: true, remaining: limit - 1 };
  }

  if (entry.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: limit - entry.count };
}
