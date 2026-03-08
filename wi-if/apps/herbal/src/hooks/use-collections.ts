"use client";

import { useState, useEffect, useCallback } from "react";
import { createBrowserClient } from "@wi-if/auth";
import type {
  UserCollection,
  CollectionWithItems,
  CollectionItemType,
  CollectionItem,
} from "@wi-if/types";

// ---------------------------------------------------------------------------
// Auth helper — returns current user or null
// ---------------------------------------------------------------------------
async function getCurrentUserId(): Promise<string | null> {
  const supabase = createBrowserClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.id ?? null;
}

// ---------------------------------------------------------------------------
// Supabase collection operations (thin wrappers — run client-side)
// ---------------------------------------------------------------------------
function getClient() {
  return createBrowserClient();
}

// ---------------------------------------------------------------------------
// Hook: useCollections
// ---------------------------------------------------------------------------
export function useCollections() {
  const [collections, setCollections] = useState<CollectionWithItems[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Resolve user
  useEffect(() => {
    getCurrentUserId().then(setUserId);
  }, []);

  // Fetch all collections
  const refresh = useCallback(async () => {
    if (!userId) {
      setCollections([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const supabase = getClient();
      const { data, error: fetchError } = await supabase
        .from("user_collections")
        .select(`*, items:collection_items(*)`)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      const mapped: CollectionWithItems[] = (data ?? []).map(
        (c: Record<string, unknown>) => {
          const items = ((c.items as CollectionItem[]) ?? []).sort(
            (a, b) => a.position - b.position
          );
          return {
            ...(c as unknown as UserCollection),
            items,
            item_count: items.length,
          } as CollectionWithItems;
        }
      );

      setCollections(mapped);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load collections");
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Create
  const create = useCallback(
    async (params: {
      name: string;
      description?: string;
      edition?: string;
      is_public?: boolean;
    }) => {
      if (!userId) throw new Error("Not authenticated");
      const supabase = getClient();
      const { error: insertError } = await supabase
        .from("user_collections")
        .insert({
          user_id: userId,
          name: params.name,
          description: params.description ?? null,
          edition: params.edition ?? null,
          is_public: params.is_public ?? false,
        });
      if (insertError) throw insertError;
      await refresh();
    },
    [userId, refresh]
  );

  // Delete
  const remove = useCallback(
    async (collectionId: string) => {
      const supabase = getClient();
      const { error: delError } = await supabase
        .from("user_collections")
        .delete()
        .eq("id", collectionId);
      if (delError) throw delError;
      await refresh();
    },
    [refresh]
  );

  // Update
  const update = useCallback(
    async (
      collectionId: string,
      updates: { name?: string; description?: string; is_public?: boolean }
    ) => {
      const supabase = getClient();
      const { error: updateError } = await supabase
        .from("user_collections")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", collectionId);
      if (updateError) throw updateError;
      await refresh();
    },
    [refresh]
  );

  // Add item
  const addItem = useCallback(
    async (params: {
      collection_id: string;
      item_type: CollectionItemType;
      item_id: string;
      notes?: string;
    }) => {
      const supabase = getClient();

      // Get next position
      const { count } = await supabase
        .from("collection_items")
        .select("*", { count: "exact", head: true })
        .eq("collection_id", params.collection_id);

      const { error: addError } = await supabase
        .from("collection_items")
        .insert({
          collection_id: params.collection_id,
          item_type: params.item_type,
          item_id: params.item_id,
          notes: params.notes ?? null,
          position: (count ?? 0) + 1,
        });
      if (addError) throw addError;
      await refresh();
    },
    [refresh]
  );

  // Remove item
  const removeItem = useCallback(
    async (itemId: string) => {
      const supabase = getClient();
      const { error: removeError } = await supabase
        .from("collection_items")
        .delete()
        .eq("id", itemId);
      if (removeError) throw removeError;
      await refresh();
    },
    [refresh]
  );

  return {
    collections,
    isLoading,
    error,
    userId,
    refresh,
    create,
    remove,
    update,
    addItem,
    removeItem,
  };
}
