"use client";

import { useState, useEffect, useCallback } from "react";

interface Submission {
  id: string;
  submission_type: string;
  edition: string;
  title: string;
  status: string;
  reviewer_notes: string | null;
  created_at: string;
  updated_at: string;
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  in_review: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  revision_requested: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  published: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  in_review: "In Review",
  revision_requested: "Revision Requested",
  approved: "Approved",
  rejected: "Rejected",
  published: "Published",
};

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [error, setError] = useState<string | null>(null);

  const fetchSubmissions = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filter !== "all") params.set("status", filter);
      const res = await fetch(`/api/community/submissions?${params}`);
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to load submissions");
        return;
      }
      const data = await res.json();
      setSubmissions(data.submissions ?? data.data ?? []);
    } catch {
      setError("Failed to load submissions");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">
            My Submissions
          </h1>
          <p className="mt-2 text-muted-foreground">
            Track the status of your community contributions.
          </p>
        </div>
        <a
          href="/contribute"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          New Submission
        </a>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Status filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {["all", "pending", "in_review", "revision_requested", "approved", "published"].map(
          (s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {s === "all" ? "All" : statusLabels[s] ?? s}
            </button>
          )
        )}
      </div>

      {/* Submissions list */}
      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : submissions.length === 0 ? (
          <div className="rounded-xl border border-dashed p-12 text-center">
            <p className="text-muted-foreground">No submissions yet.</p>
            <a
              href="/contribute"
              className="mt-3 inline-block text-sm font-medium text-primary underline"
            >
              Submit your first contribution
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            {submissions.map((s) => (
              <div key={s.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium">{s.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="capitalize">{s.submission_type.replace("_", " ")}</span>
                      <span>·</span>
                      <span className="capitalize">{s.edition}</span>
                      <span>·</span>
                      <span>{new Date(s.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      statusColors[s.status] ?? "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {statusLabels[s.status] ?? s.status}
                  </span>
                </div>
                {s.reviewer_notes && (
                  <div className="mt-3 rounded-lg bg-muted/50 p-3 text-sm">
                    <p className="text-xs font-medium text-muted-foreground">Reviewer notes:</p>
                    <p className="mt-1">{s.reviewer_notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
