"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Button,
  Input,
  Card,
  CardContent,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@wi-if/ui";
import { createBrowserClient } from "@wi-if/auth";
import type { CollectionWithItems, CollectionItem } from "@wi-if/types";

interface CollectionDetailPageProps {
  params: { id: string };
}

function ChevronLeftIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  );
}

const ITEM_TYPE_LABELS: Record<string, string> = {
  ingredient: "Ingredient",
  herbal_synthesis: "Synthesis",
  cosmo_formulation: "Formulation",
  vitality_synthesis: "Vitality Synthesis",
  recipe: "Recipe",
  ritual: "Ritual",
  article: "Article",
  protocol: "Protocol",
};

function CollectionItemRow({
  item,
  onRemove,
}: {
  item: CollectionItem;
  onRemove: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 8 }}
      className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
    >
      <div className="flex items-center gap-3 min-w-0">
        <Badge variant="secondary" className="text-[10px] capitalize shrink-0">
          {ITEM_TYPE_LABELS[item.item_type] ?? item.item_type}
        </Badge>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {item.item_id}
          </p>
          {item.notes && (
            <p className="text-xs text-muted-foreground truncate">{item.notes}</p>
          )}
        </div>
      </div>
      <button
        onClick={() => onRemove(item.id)}
        className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        aria-label="Remove item"
      >
        <TrashIcon />
      </button>
    </motion.div>
  );
}

export default function CollectionDetailPage({ params }: CollectionDetailPageProps) {
  const router = useRouter();
  const [collection, setCollection] = useState<CollectionWithItems | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Edit dialog
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const fetchCollection = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const supabase = createBrowserClient();
      const { data, error: fetchError } = await supabase
        .from("user_collections")
        .select(`*, items:collection_items(*)`)
        .eq("id", params.id)
        .single();

      if (fetchError) throw fetchError;
      if (!data) {
        setError("Collection not found");
        return;
      }

      const raw = data as Record<string, unknown>;
      const items = ((raw.items as CollectionItem[]) ?? []).sort(
        (a, b) => a.position - b.position
      );
      setCollection({
        ...(raw as unknown as CollectionWithItems),
        items,
        item_count: items.length,
      });
      setEditName((raw.name as string) ?? "");
      setEditDescription((raw.description as string) ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load collection");
    } finally {
      setIsLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchCollection();
  }, [fetchCollection]);

  async function handleUpdate() {
    if (!editName.trim()) return;
    setIsSaving(true);
    try {
      const supabase = createBrowserClient();
      await supabase
        .from("user_collections")
        .update({
          name: editName.trim(),
          description: editDescription.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", params.id);
      setEditOpen(false);
      await fetchCollection();
    } catch {
      // silent
    } finally {
      setIsSaving(false);
    }
  }

  async function handleRemoveItem(itemId: string) {
    try {
      const supabase = createBrowserClient();
      await supabase.from("collection_items").delete().eq("id", itemId);
      await fetchCollection();
    } catch {
      // silent
    }
  }

  async function handleDeleteCollection() {
    if (!confirm("Permanently delete this collection?")) return;
    try {
      const supabase = createBrowserClient();
      await supabase.from("user_collections").delete().eq("id", params.id);
      router.push("/collections");
    } catch {
      // silent
    }
  }

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-4xl px-6 py-12">
        <div className="space-y-4">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-4 w-80 animate-pulse rounded bg-muted" />
          <div className="h-64 animate-pulse rounded-xl bg-muted" />
        </div>
      </main>
    );
  }

  if (error || !collection) {
    return (
      <main className="mx-auto w-full max-w-4xl px-6 py-12">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 text-4xl">😕</div>
          <h1 className="text-xl font-semibold text-foreground">
            {error ?? "Collection not found"}
          </h1>
          <a
            href="/collections"
            className="mt-4 text-sm text-primary underline-offset-4 hover:underline"
          >
            Back to collections
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      {/* Back */}
      <a
        href="/collections"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeftIcon />
        Back to collections
      </a>

      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            {collection.name}
          </h1>
          {collection.description && (
            <p className="mt-1 text-muted-foreground">{collection.description}</p>
          )}
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <span>{collection.item_count} item{collection.item_count !== 1 ? "s" : ""}</span>
            {collection.is_public && <Badge variant="secondary" className="text-[10px]">Public</Badge>}
            {collection.edition && (
              <Badge variant="secondary" className="text-[10px] capitalize">
                {collection.edition}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Dialog open={editOpen} onOpenChange={setEditOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                <PencilIcon />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit collection</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Input
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setEditOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdate} disabled={isSaving || !editName.trim()}>
                  {isSaving ? "Saving…" : "Save"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button variant="outline" size="icon" onClick={handleDeleteCollection}>
            <TrashIcon />
          </Button>
        </div>
      </div>

      {/* Items */}
      {collection.items.length > 0 ? (
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {collection.items.map((item) => (
              <CollectionItemRow key={item.id} item={item} onRemove={handleRemoveItem} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 text-3xl">📭</div>
            <h3 className="text-base font-semibold text-foreground">
              This collection is empty
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Save ingredients, recipes, or synthesis results from around the
              app to add them here.
            </p>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
