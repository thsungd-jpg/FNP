// ============================================================================
// FNP AI Synthesizer — Shared Types
// ============================================================================

import type { Edition, Source, SynthesisTier } from "@fnp/types";

/** Input sent to the synthesis pipeline. */
export interface SynthesizerQuery {
  ingredient_ids: string[];
  edition: Edition;
  output_preference?: string;
  requester_id?: string;
}

/** Structured result returned from any tier. */
export interface SynthesizerResponse {
  tier: SynthesisTier;
  cached: boolean;
  title: string;
  content: string;
  sections: SynthesisSection[];
  contraindication_flags: ContraindicationFlag[];
  sources: Source[];
  generated_by: "cache" | "tag_engine" | "claude";
  model?: string;
  usage?: { input_tokens: number; output_tokens: number };
}

export interface SynthesisSection {
  heading: string;
  body: string;
  type: "synergy" | "protocol" | "recipe" | "preparation" | "safety" | "general";
}

export interface ContraindicationFlag {
  ingredient_id: string;
  ingredient_name: string;
  description: string;
  severity: "mild" | "moderate" | "severe";
}

/** Cache table row shape. */
export interface SynthesisCacheRow {
  id: string;
  combination_hash: string;
  edition: Edition;
  tier: SynthesisTier;
  query_payload: SynthesizerQuery;
  response_payload: SynthesizerResponse;
  hit_count: number;
  created_at: string;
  expires_at: string;
}
