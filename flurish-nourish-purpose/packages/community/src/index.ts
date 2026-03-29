import type { SupabaseClient } from "@supabase/supabase-js";
import { createServiceClient } from "@fnp/database";
import type { Edition, Source } from "@fnp/types";

function getDbClient(client?: SupabaseClient) {
  return client ?? createServiceClient();
}

// ---------------------------------------------------------------------------
// Submission types
// ---------------------------------------------------------------------------
export type SubmissionType =
  | "ingredient"
  | "recipe"
  | "ritual"
  | "protocol"
  | "article"
  | "correction";

export type SubmissionStatus =
  | "pending"
  | "in_review"
  | "revision_requested"
  | "approved"
  | "rejected"
  | "published";

export interface Submission {
  id: string;
  user_id: string;
  submission_type: SubmissionType;
  edition: Edition;
  title: string;
  content: Record<string, unknown>;
  status: SubmissionStatus;
  reviewer_id: string | null;
  reviewer_notes: string | null;
  sources: Source[];
  created_at: string;
  updated_at: string;
}

// ---------------------------------------------------------------------------
// Create a new submission
// ---------------------------------------------------------------------------
export async function createSubmission(opts: {
  userId: string;
  submissionType: SubmissionType;
  edition: Edition;
  title: string;
  content: Record<string, unknown>;
  sources?: Source[];
  client?: SupabaseClient;
}): Promise<Submission> {
  const supabase = getDbClient(opts.client);

  const { data, error } = await supabase
    .from("community_submissions")
    .insert({
      user_id: opts.userId,
      submission_type: opts.submissionType,
      edition: opts.edition,
      title: opts.title,
      content: opts.content,
      sources: opts.sources ?? [],
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create submission: ${error.message}`);
  return data as Submission;
}

// ---------------------------------------------------------------------------
// List submissions (for user's own or reviewer dashboard)
// ---------------------------------------------------------------------------
export async function listSubmissions(opts: {
  userId?: string;
  status?: SubmissionStatus;
  edition?: Edition;
  submissionType?: SubmissionType;
  page?: number;
  perPage?: number;
  client?: SupabaseClient;
}): Promise<{ data: Submission[]; total: number }> {
  const supabase = getDbClient(opts.client);
  const page = opts.page ?? 1;
  const perPage = opts.perPage ?? 20;

  let query = supabase
    .from("community_submissions")
    .select("*", { count: "exact" });

  if (opts.userId) query = query.eq("user_id", opts.userId);
  if (opts.status) query = query.eq("status", opts.status);
  if (opts.edition) query = query.eq("edition", opts.edition);
  if (opts.submissionType) query = query.eq("submission_type", opts.submissionType);

  query = query
    .order("created_at", { ascending: false })
    .range((page - 1) * perPage, page * perPage - 1);

  const { data, error, count } = await query;

  if (error) throw new Error(`Failed to list submissions: ${error.message}`);
  return { data: (data ?? []) as Submission[], total: count ?? 0 };
}

// ---------------------------------------------------------------------------
// Update submission status (reviewer action)
// ---------------------------------------------------------------------------
export async function updateSubmissionStatus(opts: {
  submissionId: string;
  reviewerId: string;
  status: SubmissionStatus;
  reviewerNotes?: string;
  client?: SupabaseClient;
}): Promise<Submission> {
  const supabase = getDbClient(opts.client);

  const { data, error } = await supabase
    .from("community_submissions")
    .update({
      status: opts.status,
      reviewer_id: opts.reviewerId,
      reviewer_notes: opts.reviewerNotes ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", opts.submissionId)
    .select()
    .single();

  if (error) throw new Error(`Failed to update submission: ${error.message}`);
  return data as Submission;
}

// ---------------------------------------------------------------------------
// Update submission content (author revision)
// ---------------------------------------------------------------------------
export async function updateSubmissionContent(opts: {
  submissionId: string;
  userId: string;
  title?: string;
  content?: Record<string, unknown>;
  sources?: Source[];
  client?: SupabaseClient;
}): Promise<Submission> {
  const supabase = getDbClient(opts.client);

  const updates: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
    status: "pending", // Reset to pending after revision
  };
  if (opts.title) updates.title = opts.title;
  if (opts.content) updates.content = opts.content;
  if (opts.sources) updates.sources = opts.sources;

  const { data, error } = await supabase
    .from("community_submissions")
    .update(updates)
    .eq("id", opts.submissionId)
    .eq("user_id", opts.userId)
    .in("status", ["pending", "revision_requested"])
    .select()
    .single();

  if (error) throw new Error(`Failed to update submission: ${error.message}`);
  return data as Submission;
}

// ---------------------------------------------------------------------------
// Create attribution when a submission is published
// ---------------------------------------------------------------------------
export async function createAttribution(opts: {
  submissionId: string;
  userId: string;
  itemType: string;
  itemId: string;
  note?: string;
}) {
  const supabase = createServiceClient();

  const { error } = await supabase
    .from("contributor_attributions")
    .insert({
      submission_id: opts.submissionId,
      user_id: opts.userId,
      item_type: opts.itemType,
      item_id: opts.itemId,
      attribution_note: opts.note,
    });

  if (error) throw new Error(`Failed to create attribution: ${error.message}`);
}

// ---------------------------------------------------------------------------
// Get contributor stats for a user
// ---------------------------------------------------------------------------
export async function getContributorStats(userId: string) {
  const supabase = createServiceClient();

  const { count: totalSubmissions } = await supabase
    .from("community_submissions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  const { count: publishedCount } = await supabase
    .from("community_submissions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("status", "published");

  const { count: pendingCount } = await supabase
    .from("community_submissions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .in("status", ["pending", "in_review"]);

  return {
    total: totalSubmissions ?? 0,
    published: publishedCount ?? 0,
    pending: pendingCount ?? 0,
  };
}
