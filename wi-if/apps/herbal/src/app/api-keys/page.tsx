"use client";

import { useState, useEffect, useCallback } from "react";

interface ApiKeyRecord {
  id: string;
  key_prefix: string;
  name: string | null;
  tier: "developer" | "researcher";
  is_active: boolean;
  last_used_at: string | null;
  created_at: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyTier, setNewKeyTier] = useState<"developer" | "researcher">("developer");
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchKeys = useCallback(async () => {
    try {
      const res = await fetch("/api/keys");
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to load keys");
        return;
      }
      const data = await res.json();
      setKeys(data.keys ?? []);
    } catch {
      setError("Failed to load API keys");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKeys();
  }, [fetchKeys]);

  async function handleCreate() {
    setCreating(true);
    setError(null);
    setRevealedKey(null);

    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newKeyName.trim() || undefined, tier: newKeyTier }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to create key");
        return;
      }

      const data = await res.json();
      setRevealedKey(data.key);
      setNewKeyName("");
      await fetchKeys();
    } catch {
      setError("Network error — please try again");
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(keyId: string) {
    setError(null);
    try {
      const res = await fetch("/api/keys", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyId }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to revoke key");
        return;
      }

      await fetchKeys();
    } catch {
      setError("Network error — please try again");
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold tracking-tight">
        API Keys
      </h1>
      <p className="mt-2 text-muted-foreground">
        Manage your API keys for programmatic access to the wi-if ingredient and
        synthesis database. Available to Practitioner tier and above.
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Revealed key warning */}
      {revealedKey && (
        <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
            Your new API key (shown only once):
          </p>
          <code className="mt-2 block break-all rounded bg-amber-100 px-3 py-2 font-mono text-sm text-amber-900 dark:bg-amber-900 dark:text-amber-100">
            {revealedKey}
          </code>
          <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
            Copy this key now. It will not be shown again.
          </p>
        </div>
      )}

      {/* Create new key */}
      <div className="mt-8 rounded-xl border p-6">
        <h2 className="font-serif text-lg font-bold">Create New Key</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <input
            type="text"
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            placeholder="Key name (optional)"
            className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm"
          />
          <select
            value={newKeyTier}
            onChange={(e) => setNewKeyTier(e.target.value as "developer" | "researcher")}
            className="rounded-lg border bg-background px-3 py-2 text-sm"
          >
            <option value="developer">Developer (100 req/hr)</option>
            <option value="researcher">Researcher (500 req/hr)</option>
          </select>
          <button
            onClick={handleCreate}
            disabled={creating}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
          >
            {creating ? "Creating…" : "Generate Key"}
          </button>
        </div>
      </div>

      {/* Key list */}
      <div className="mt-8">
        <h2 className="font-serif text-lg font-bold">Your Keys</h2>
        {loading ? (
          <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
        ) : keys.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            No API keys yet. Create one above.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {keys.map((k) => (
              <div
                key={k.id}
                className={`flex items-center justify-between rounded-lg border p-4 ${
                  !k.is_active ? "opacity-50" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <code className="font-mono text-sm">{k.key_prefix}…</code>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        k.tier === "researcher"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                      }`}
                    >
                      {k.tier}
                    </span>
                    {!k.is_active && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                        Revoked
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex gap-4 text-xs text-muted-foreground">
                    {k.name && <span>{k.name}</span>}
                    <span>Created {new Date(k.created_at).toLocaleDateString()}</span>
                    {k.last_used_at && (
                      <span>Last used {new Date(k.last_used_at).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                {k.is_active && (
                  <button
                    onClick={() => handleRevoke(k.id)}
                    className="ml-4 rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-950"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rate limits info */}
      <div className="mt-12 rounded-xl border border-dashed p-6">
        <h3 className="font-serif text-sm font-bold uppercase tracking-wide text-muted-foreground">
          Rate Limits
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium">Developer Tier</p>
            <p className="text-xs text-muted-foreground">100 requests per hour</p>
          </div>
          <div>
            <p className="text-sm font-medium">Researcher Tier</p>
            <p className="text-xs text-muted-foreground">500 requests per hour</p>
          </div>
        </div>
      </div>
    </div>
  );
}
