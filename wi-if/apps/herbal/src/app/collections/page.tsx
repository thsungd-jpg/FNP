"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input, Card, CardContent, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@wi-if/ui";
import { useCollections } from "../../hooks/use-collections";
import type { CollectionWithItems } from "@wi-if/types";

function PlusIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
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

function CollectionCard({
  collection,
  onDelete,
}: {
  collection: CollectionWithItems;
  onDelete: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <Link href={`/collections/${collection.id}`} className="block group">
        <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/60">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {collection.name}
                </h3>
                {collection.description && (
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {collection.description}
                  </p>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDelete(collection.id);
                }}
                className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                aria-label={`Delete ${collection.name}`}
              >
                <TrashIcon />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
              <span>{collection.item_count} item{collection.item_count !== 1 ? "s" : ""}</span>
              {collection.edition && (
                <Badge variant="secondary" className="text-[10px] capitalize">
                  {collection.edition}
                </Badge>
              )}
              {collection.is_public && (
                <Badge variant="secondary" className="text-[10px]">
                  Public
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function CollectionsPage() {
  const { collections, isLoading, error, userId, create, remove } = useCollections();
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  async function handleCreate() {
    if (!newName.trim()) return;
    setIsCreating(true);
    try {
      await create({ name: newName.trim(), description: newDescription.trim() || undefined, edition: "herbal" });
      setNewName("");
      setNewDescription("");
      setCreateOpen(false);
    } catch {
      // error is set in the hook
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this collection and all its items?")) return;
    await remove(id);
  }

  // Not logged in
  if (!isLoading && !userId) {
    return (
      <main className="mx-auto w-full max-w-4xl px-6 py-12">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 text-4xl">🔒</div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Sign in to view collections
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create personal collections to save ingredients, recipes, and
            synthesis results.
          </p>
          <Link href="/login?redirect=/collections" className="mt-6">
            <Button>Sign in</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            My Collections
          </h1>
          <p className="mt-1 text-muted-foreground">
            Organize your favorite ingredients, recipes, and discoveries.
          </p>
        </div>

        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusIcon />
              <span className="ml-2">New</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create collection</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="My favorites"
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Description <span className="text-muted-foreground">(optional)</span>
                </label>
                <Input
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="A collection of…"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreate} disabled={isCreating || !newName.trim()}>
                {isCreating ? "Creating…" : "Create"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      )}

      {/* Collections grid */}
      {!isLoading && collections.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {collections.map((c) => (
              <CollectionCard key={c.id} collection={c} onDelete={handleDelete} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && collections.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 text-4xl">📚</div>
          <h3 className="text-lg font-semibold text-foreground">
            No collections yet
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first collection to start organizing what you discover.
          </p>
        </div>
      )}
    </main>
  );
}
