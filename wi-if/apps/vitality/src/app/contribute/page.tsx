"use client";

import { useState } from "react";
import type { Edition } from "@wi-if/types";

type SubmissionType = "ingredient" | "recipe" | "ritual" | "protocol" | "article" | "correction";

const submissionTypes: { value: SubmissionType; label: string }[] = [
  { value: "ingredient", label: "New Ingredient" },
  { value: "recipe", label: "Recipe" },
  { value: "ritual", label: "Beauty Ritual" },
  { value: "protocol", label: "Health Protocol" },
  { value: "article", label: "What-If Article" },
  { value: "correction", label: "Correction / Update" },
];

const editions: { value: Edition; label: string }[] = [
  { value: "herbal", label: "Herbal" },
  { value: "cosmetology", label: "Cosmetology" },
  { value: "vitality", label: "Vitality" },
];

export default function ContributePage() {
  const [submissionType, setSubmissionType] = useState<SubmissionType>("protocol");
  const [edition, setEdition] = useState<Edition>("vitality");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sourceTitle, setSourceTitle] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [sources, setSources] = useState<Array<{ title: string; url?: string }>>([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addSource() {
    if (!sourceTitle.trim()) return;
    setSources([...sources, { title: sourceTitle.trim(), url: sourceUrl.trim() || undefined }]);
    setSourceTitle("");
    setSourceUrl("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/community/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submission_type: submissionType,
          edition,
          title,
          content: { description },
          sources,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Submission failed");
        return;
      }

      setSuccess(true);
      setTitle("");
      setDescription("");
      setSources([]);
    } catch {
      setError("Network error — please try again");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold tracking-tight">
        Contribute to wi-if
      </h1>
      <p className="mt-2 text-muted-foreground">
        Submit ingredients, protocols, research corrections, or new entries for expert review.
        Accepted contributions earn attribution and contributor recognition.
      </p>

      {success && (
        <div className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800 dark:border-green-700 dark:bg-green-950 dark:text-green-200">
          Submission received! Our editorial team will review it and follow up.
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Type & Edition */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Submission Type</label>
            <select
              value={submissionType}
              onChange={(e) => setSubmissionType(e.target.value as SubmissionType)}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm"
            >
              {submissionTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Edition</label>
            <select
              value={edition}
              onChange={(e) => setEdition(e.target.value as Edition)}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm"
            >
              {editions.map((ed) => (
                <option key={ed.value} value={ed.value}>
                  {ed.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g., 16:8 Fasting Protocol — metabolic reset evidence"
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium">Description / Content</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={8}
            placeholder="Provide detailed information, including scientific backing where possible…"
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm"
          />
        </div>

        {/* Sources */}
        <div>
          <label className="block text-sm font-medium">Sources / References</label>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              value={sourceTitle}
              onChange={(e) => setSourceTitle(e.target.value)}
              placeholder="Source title"
              className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm"
            />
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="URL (optional)"
              className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={addSource}
              className="rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
            >
              Add
            </button>
          </div>
          {sources.length > 0 && (
            <ul className="mt-3 space-y-1">
              {sources.map((s, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">•</span>
                  {s.title}
                  {s.url && (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 underline"
                    >
                      link
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSources(sources.filter((_, j) => j !== i))}
                    className="ml-auto text-xs text-red-500 hover:text-red-700"
                  >
                    remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting || !title.trim() || !description.trim()}
          className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
        >
          {submitting ? "Submitting…" : "Submit for Review"}
        </button>
      </form>
    </div>
  );
}
