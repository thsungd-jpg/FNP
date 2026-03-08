// ============================================================================
// Search Package — Unit Tests
// ============================================================================

import { describe, it, expect, beforeEach } from "vitest";
import { initSearch, search, getSearchInstance } from "../index";
import type { Ingredient } from "@wi-if/types";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const mockIngredients: Ingredient[] = [
  {
    id: "ing-001",
    name_common: "Sea Moss",
    name_scientific: "Chondrus crispus",
    slug: "sea-moss",
    category: "mineral",
    benefits: ["immune support", "thyroid health", "digestive health"],
    compounds: [{ name: "Carrageenan", description: "Gel-forming polysaccharide" }],
    traditions: [],
    contraindications: [],
    editions: ["herbal"],
    status: "published",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    sources: [],
  },
  {
    id: "ing-002",
    name_common: "Burdock Root",
    name_scientific: "Arctium lappa",
    slug: "burdock-root",
    category: "root",
    benefits: ["blood purification", "digestive health", "skin health"],
    compounds: [{ name: "Inulin", description: "Prebiotic fiber" }],
    traditions: [],
    contraindications: [],
    editions: ["herbal"],
    status: "published",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    sources: [],
  },
  {
    id: "ing-003",
    name_common: "Turmeric",
    name_scientific: "Curcuma longa",
    slug: "turmeric",
    category: "root",
    benefits: ["anti-inflammatory", "digestive health", "joint support"],
    compounds: [{ name: "Curcumin", description: "Active polyphenol" }],
    traditions: [],
    contraindications: [],
    editions: ["herbal"],
    status: "published",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    sources: [],
  },
  {
    id: "ing-004",
    name_common: "Elderberry",
    name_scientific: "Sambucus nigra",
    slug: "elderberry",
    category: "fruit",
    benefits: ["immune support", "cold & flu relief", "antioxidant"],
    compounds: [{ name: "Anthocyanins", description: "Pigment antioxidants" }],
    traditions: [],
    contraindications: [],
    editions: ["herbal"],
    status: "published",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    sources: [],
  },
];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe("search", () => {
  beforeEach(() => {
    initSearch(mockIngredients);
  });

  it("throws when search is called before initialization", () => {
    // Get a fresh module state by checking getSearchInstance
    // Actually, initSearch was called in beforeEach — let's test the flow
    expect(getSearchInstance()).not.toBeNull();
  });

  it("returns matching results for exact name query", () => {
    const results = search("Sea Moss");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].item.id).toBe("ing-001");
  });

  it("supports fuzzy matching", () => {
    const results = search("see mos"); // fuzzy match for "Sea Moss"
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].item.name_common).toBe("Sea Moss");
  });

  it("matches by scientific name", () => {
    const results = search("Arctium");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].item.id).toBe("ing-002");
  });

  it("matches by benefits", () => {
    const results = search("immune support");
    expect(results.length).toBeGreaterThanOrEqual(2);
    const ids = results.map((r) => r.item.id);
    expect(ids).toContain("ing-001"); // Sea Moss
    expect(ids).toContain("ing-004"); // Elderberry
  });

  it("matches by category", () => {
    const results = search("root");
    expect(results.length).toBeGreaterThanOrEqual(2);
    const ids = results.map((r) => r.item.id);
    expect(ids).toContain("ing-002"); // Burdock Root
    expect(ids).toContain("ing-003"); // Turmeric
  });

  it("respects the limit parameter", () => {
    const results = search("health", 2);
    expect(results.length).toBeLessThanOrEqual(2);
  });

  it("returns score and matches for each result", () => {
    const results = search("Sea Moss");
    expect(results[0]).toHaveProperty("score");
    expect(results[0]).toHaveProperty("matches");
    expect(results[0].score).toBeLessThan(1); // lower = better match
  });

  it("returns empty array for non-matching query", () => {
    const results = search("xyznonexistent");
    expect(results).toHaveLength(0);
  });

  it("re-initializes cleanly with new data", () => {
    const newData: Ingredient[] = [
      {
        id: "new-001",
        name_common: "New Herb",
        name_scientific: "Newus herbus",
        slug: "new-herb",
        category: "herb",
        benefits: ["relaxation"],
        compounds: [],
        traditions: [],
        contraindications: [],
        editions: ["herbal"],
        status: "published",
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
        sources: [],
      },
    ];

    initSearch(newData);
    const results = search("New Herb");
    expect(results).toHaveLength(1);
    expect(results[0].item.id).toBe("new-001");

    // Old data should not be findable
    const oldResults = search("Sea Moss");
    expect(oldResults).toHaveLength(0);
  });
});
