// ============================================================================
// Orchestrator — Unit Tests
// ============================================================================

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the dependencies before importing orchestrate
vi.mock("../cache", () => ({
  getCached: vi.fn(),
  setCache: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("../tag-match", () => ({
  tagMatch: vi.fn(),
}));

vi.mock("../synthesizer", () => ({
  synthesize: vi.fn(),
}));

import { orchestrate } from "../orchestrator";
import { getCached, setCache } from "../cache";
import { tagMatch } from "../tag-match";
import { synthesize } from "../synthesizer";
import type { SynthesizerResponse, SynthesizerQuery } from "../types";
import type { Ingredient } from "@wi-if/types";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const mockIngredient = (id: string, name: string): Ingredient => ({
  id,
  name_common: name,
  name_scientific: `${name} scientificus`,
  slug: name.toLowerCase().replace(/ /g, "-"),
  category: "herb",
  benefits: ["immune support"],
  compounds: [],
  traditions: [],
  contraindications: [],
  editions: ["herbal"],
  status: "published",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  sources: [],
});

const mockResponse: SynthesizerResponse = {
  tier: 2,
  cached: false,
  title: "Test Synthesis",
  content: "Test content",
  sections: [{ heading: "Test", body: "body", type: "general" }],
  contraindication_flags: [],
  sources: [],
  generated_by: "tag_engine",
};

const query: SynthesizerQuery = {
  ingredient_ids: ["ing-001", "ing-002"],
  edition: "herbal",
};

const ingredients = [
  mockIngredient("ing-001", "Sea Moss"),
  mockIngredient("ing-002", "Burdock Root"),
];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe("orchestrate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns cached result from Tier 1 when available", async () => {
    const cachedResponse = { ...mockResponse, tier: 1 as const, cached: true, generated_by: "cache" as const };
    vi.mocked(getCached).mockResolvedValue(cachedResponse);

    const result = await orchestrate(query, { ingredients });

    expect(result.cached).toBe(true);
    expect(getCached).toHaveBeenCalledWith(query);
    // Should NOT call tagMatch or synthesize
    expect(tagMatch).not.toHaveBeenCalled();
    expect(synthesize).not.toHaveBeenCalled();
  });

  it("skips cache when skipCache is true", async () => {
    vi.mocked(tagMatch).mockReturnValue(mockResponse);

    const result = await orchestrate(query, { ingredients, skipCache: true });

    expect(getCached).not.toHaveBeenCalled();
    expect(tagMatch).toHaveBeenCalled();
    expect(result.tier).toBe(2);
  });

  it("falls through to Tier 2 (tag-match) on cache miss", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockReturnValue(mockResponse);

    const result = await orchestrate(query, { ingredients });

    expect(getCached).toHaveBeenCalled();
    expect(tagMatch).toHaveBeenCalledWith(query, ingredients);
    expect(result.tier).toBe(2);
    expect(result.generated_by).toBe("tag_engine");
  });

  it("caches Tier 2 results (fire and forget)", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockReturnValue(mockResponse);

    await orchestrate(query, { ingredients });

    expect(setCache).toHaveBeenCalledWith(query, mockResponse);
  });

  it("falls through to Tier 3 (AI) when tag-match returns null", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockReturnValue(null);
    vi.mocked(synthesize).mockResolvedValue({
      content: "AI generated content",
      sections: [{ heading: "AI Section", body: "ai body", type: "general" }],
      contraindication_flags: [],
      model: "claude-sonnet-4-20250514",
      usage: { input_tokens: 100, output_tokens: 200 },
      stop_reason: "end_turn",
    });

    const result = await orchestrate(query, { ingredients });

    expect(result.tier).toBe(3);
    expect(result.generated_by).toBe("claude");
    expect(result.model).toBe("claude-sonnet-4-20250514");
    expect(synthesize).toHaveBeenCalled();
  });

  it("falls through to Tier 3 when tag-match throws", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockImplementation(() => {
      throw new Error("Tag-match failure");
    });
    vi.mocked(synthesize).mockResolvedValue({
      content: "Fallback AI content",
      sections: [],
      contraindication_flags: [],
      model: "claude-sonnet-4-20250514",
      usage: { input_tokens: 50, output_tokens: 100 },
      stop_reason: "end_turn",
    });

    const result = await orchestrate(query, { ingredients });

    expect(result.tier).toBe(3);
    expect(result.generated_by).toBe("claude");
  });

  it("generates a fallback section when AI returns empty sections", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockReturnValue(null);
    vi.mocked(synthesize).mockResolvedValue({
      content: "Raw AI content with no structured sections",
      sections: [],
      contraindication_flags: [],
      model: "claude-sonnet-4-20250514",
      usage: { input_tokens: 50, output_tokens: 100 },
      stop_reason: "end_turn",
    });

    const result = await orchestrate(query, { ingredients });

    expect(result.sections).toHaveLength(1);
    expect(result.sections[0].heading).toBe("AI-Generated Synthesis");
    expect(result.sections[0].body).toBe("Raw AI content with no structured sections");
  });

  it("caches Tier 3 AI results", async () => {
    vi.mocked(getCached).mockResolvedValue(null);
    vi.mocked(tagMatch).mockReturnValue(null);
    vi.mocked(synthesize).mockResolvedValue({
      content: "AI content",
      sections: [{ heading: "AI", body: "body", type: "general" }],
      contraindication_flags: [],
      model: "claude-sonnet-4-20250514",
      usage: { input_tokens: 50, output_tokens: 100 },
      stop_reason: "end_turn",
    });

    await orchestrate(query, { ingredients });

    expect(setCache).toHaveBeenCalled();
  });

  it("handles cache errors gracefully (falls to Tier 2)", async () => {
    vi.mocked(getCached).mockRejectedValue(new Error("DB connection failed"));
    vi.mocked(tagMatch).mockReturnValue(mockResponse);

    const result = await orchestrate(query, { ingredients });

    // Should still work — falls through to tagMatch
    expect(result.tier).toBe(2);
  });
});
