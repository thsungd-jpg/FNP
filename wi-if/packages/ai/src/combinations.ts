// ============================================================================
// wi-if — Top 200 Common Ingredient Combinations
// Used by the pre-generation script to warm the synthesis cache
// ============================================================================

/**
 * Each entry is a tuple of ingredient IDs that represent common / popular
 * herbal pairings drawn from alkaline herbalism, Ayurveda, TCM, and
 * Caribbean bush medicine traditions.
 *
 * These combos will be run through the tag-match (Tier 2) engine and
 * cached so that first-time user requests resolve instantly.
 */
export const TOP_200_COMBINATIONS: string[][] = [
  // ── Classic Alkaline Pairs ───────────────────────────────────────────
  ["ing-001", "ing-002"],               // Sea Moss + Burdock Root
  ["ing-001", "ing-003"],               // Sea Moss + Sarsaparilla
  ["ing-002", "ing-003"],               // Burdock Root + Sarsaparilla
  ["ing-001", "ing-002", "ing-003"],    // Sea Moss + Burdock Root + Sarsaparilla (Sebi Trio)
  ["ing-001", "ing-005"],               // Sea Moss + Dandelion
  ["ing-001", "ing-006"],               // Sea Moss + Turmeric
  ["ing-002", "ing-005"],               // Burdock Root + Dandelion
  ["ing-003", "ing-005"],               // Sarsaparilla + Dandelion
  ["ing-001", "ing-002", "ing-005"],    // Sea Moss + Burdock + Dandelion
  ["ing-001", "ing-003", "ing-005"],    // Sea Moss + Sarsaparilla + Dandelion

  // ── Immune Support ──────────────────────────────────────────────────
  ["ing-004", "ing-006"],               // Elderberry + Turmeric
  ["ing-004", "ing-001"],               // Elderberry + Sea Moss
  ["ing-004", "ing-007"],               // Elderberry + Echinacea (ing-007)
  ["ing-004", "ing-008"],               // Elderberry + Astragalus (ing-008)
  ["ing-004", "ing-006", "ing-007"],    // Elderberry + Turmeric + Echinacea
  ["ing-007", "ing-008"],               // Echinacea + Astragalus
  ["ing-001", "ing-004", "ing-007"],    // Sea Moss + Elderberry + Echinacea
  ["ing-006", "ing-007"],               // Turmeric + Echinacea
  ["ing-006", "ing-008"],               // Turmeric + Astragalus
  ["ing-001", "ing-007", "ing-008"],    // Sea Moss + Echinacea + Astragalus

  // ── Anti-inflammatory ───────────────────────────────────────────────
  ["ing-006", "ing-009"],               // Turmeric + Ginger (ing-009)
  ["ing-006", "ing-010"],               // Turmeric + Ashwagandha (ing-010)
  ["ing-009", "ing-010"],               // Ginger + Ashwagandha
  ["ing-006", "ing-009", "ing-010"],    // Turmeric + Ginger + Ashwagandha
  ["ing-006", "ing-002"],               // Turmeric + Burdock Root
  ["ing-009", "ing-001"],               // Ginger + Sea Moss
  ["ing-006", "ing-003"],               // Turmeric + Sarsaparilla
  ["ing-009", "ing-005"],               // Ginger + Dandelion
  ["ing-006", "ing-009", "ing-002"],    // Turmeric + Ginger + Burdock
  ["ing-010", "ing-002"],               // Ashwagandha + Burdock Root

  // ── Detox & Liver ───────────────────────────────────────────────────
  ["ing-005", "ing-011"],               // Dandelion + Milk Thistle (ing-011)
  ["ing-002", "ing-011"],               // Burdock Root + Milk Thistle
  ["ing-005", "ing-002", "ing-011"],    // Dandelion + Burdock + Milk Thistle
  ["ing-003", "ing-011"],               // Sarsaparilla + Milk Thistle
  ["ing-005", "ing-003", "ing-011"],    // Dandelion + Sarsaparilla + Milk Thistle
  ["ing-002", "ing-003", "ing-011"],    // Burdock + Sarsaparilla + Milk Thistle
  ["ing-005", "ing-006"],               // Dandelion + Turmeric
  ["ing-011", "ing-006"],               // Milk Thistle + Turmeric
  ["ing-005", "ing-009"],               // Dandelion + Ginger
  ["ing-011", "ing-009"],               // Milk Thistle + Ginger

  // ── Adaptogen Stacks ────────────────────────────────────────────────
  ["ing-010", "ing-012"],               // Ashwagandha + Rhodiola (ing-012)
  ["ing-010", "ing-013"],               // Ashwagandha + Holy Basil (ing-013)
  ["ing-012", "ing-013"],               // Rhodiola + Holy Basil
  ["ing-010", "ing-012", "ing-013"],    // Triple adaptogen
  ["ing-010", "ing-008"],               // Ashwagandha + Astragalus
  ["ing-012", "ing-008"],               // Rhodiola + Astragalus
  ["ing-013", "ing-008"],               // Holy Basil + Astragalus
  ["ing-010", "ing-014"],               // Ashwagandha + Reishi (ing-014)
  ["ing-012", "ing-014"],               // Rhodiola + Reishi
  ["ing-013", "ing-014"],               // Holy Basil + Reishi

  // ── Mushroom Blends ─────────────────────────────────────────────────
  ["ing-014", "ing-015"],               // Reishi + Lion's Mane (ing-015)
  ["ing-014", "ing-016"],               // Reishi + Chaga (ing-016)
  ["ing-015", "ing-016"],               // Lion's Mane + Chaga
  ["ing-014", "ing-015", "ing-016"],    // Triple mushroom
  ["ing-014", "ing-017"],               // Reishi + Cordyceps (ing-017)
  ["ing-015", "ing-017"],               // Lion's Mane + Cordyceps
  ["ing-016", "ing-017"],               // Chaga + Cordyceps
  ["ing-014", "ing-015", "ing-016", "ing-017"], // Quad mushroom
  ["ing-014", "ing-010"],               // Reishi + Ashwagandha
  ["ing-015", "ing-010"],               // Lion's Mane + Ashwagandha

  // ── Digestive Support ───────────────────────────────────────────────
  ["ing-009", "ing-018"],               // Ginger + Peppermint (ing-018)
  ["ing-009", "ing-019"],               // Ginger + Fennel (ing-019)
  ["ing-018", "ing-019"],               // Peppermint + Fennel
  ["ing-009", "ing-018", "ing-019"],    // Ginger + Peppermint + Fennel
  ["ing-005", "ing-009"],               // Dandelion + Ginger
  ["ing-005", "ing-018"],               // Dandelion + Peppermint
  ["ing-006", "ing-009", "ing-018"],    // Turmeric + Ginger + Peppermint
  ["ing-019", "ing-005"],               // Fennel + Dandelion
  ["ing-009", "ing-020"],               // Ginger + Chamomile (ing-020)
  ["ing-018", "ing-020"],               // Peppermint + Chamomile

  // ── Respiratory ─────────────────────────────────────────────────────
  ["ing-001", "ing-021"],               // Sea Moss + Mullein (ing-021)
  ["ing-021", "ing-022"],               // Mullein + Thyme (ing-022)
  ["ing-001", "ing-022"],               // Sea Moss + Thyme
  ["ing-021", "ing-004"],               // Mullein + Elderberry
  ["ing-001", "ing-021", "ing-022"],    // Sea Moss + Mullein + Thyme
  ["ing-021", "ing-009"],               // Mullein + Ginger
  ["ing-022", "ing-009"],               // Thyme + Ginger
  ["ing-001", "ing-004", "ing-021"],    // Sea Moss + Elderberry + Mullein
  ["ing-021", "ing-018"],               // Mullein + Peppermint
  ["ing-004", "ing-022"],               // Elderberry + Thyme

  // ── Women's Health ──────────────────────────────────────────────────
  ["ing-023", "ing-024"],               // Red Raspberry Leaf (ing-023) + Nettle (ing-024)
  ["ing-023", "ing-020"],               // Red Raspberry Leaf + Chamomile
  ["ing-024", "ing-005"],               // Nettle + Dandelion
  ["ing-023", "ing-024", "ing-020"],    // Red Raspberry + Nettle + Chamomile
  ["ing-024", "ing-002"],               // Nettle + Burdock Root
  ["ing-023", "ing-009"],               // Red Raspberry Leaf + Ginger
  ["ing-024", "ing-006"],               // Nettle + Turmeric
  ["ing-023", "ing-024", "ing-005"],    // Red Raspberry + Nettle + Dandelion
  ["ing-024", "ing-010"],               // Nettle + Ashwagandha
  ["ing-020", "ing-025"],               // Chamomile + Lavender (ing-025)

  // ── Sleep & Calm ────────────────────────────────────────────────────
  ["ing-020", "ing-026"],               // Chamomile + Valerian (ing-026)
  ["ing-025", "ing-026"],               // Lavender + Valerian
  ["ing-020", "ing-025"],               // Chamomile + Lavender
  ["ing-020", "ing-025", "ing-026"],    // Triple sleep
  ["ing-025", "ing-013"],               // Lavender + Holy Basil
  ["ing-020", "ing-013"],               // Chamomile + Holy Basil
  ["ing-026", "ing-010"],               // Valerian + Ashwagandha
  ["ing-020", "ing-018"],               // Chamomile + Peppermint
  ["ing-025", "ing-010"],               // Lavender + Ashwagandha
  ["ing-013", "ing-026"],               // Holy Basil + Valerian

  // ── Skin & Beauty ───────────────────────────────────────────────────
  ["ing-002", "ing-024"],               // Burdock Root + Nettle
  ["ing-003", "ing-006"],               // Sarsaparilla + Turmeric
  ["ing-002", "ing-006"],               // Burdock Root + Turmeric
  ["ing-024", "ing-005"],               // Nettle + Dandelion
  ["ing-002", "ing-024", "ing-006"],    // Burdock + Nettle + Turmeric
  ["ing-003", "ing-002", "ing-024"],    // Sarsaparilla + Burdock + Nettle
  ["ing-001", "ing-027"],               // Sea Moss + Aloe Vera (ing-027)
  ["ing-006", "ing-027"],               // Turmeric + Aloe Vera
  ["ing-027", "ing-024"],               // Aloe Vera + Nettle
  ["ing-002", "ing-003", "ing-006"],    // Burdock + Sarsaparilla + Turmeric

  // ── Brain & Focus ───────────────────────────────────────────────────
  ["ing-015", "ing-028"],               // Lion's Mane + Gotu Kola (ing-028)
  ["ing-015", "ing-012"],               // Lion's Mane + Rhodiola
  ["ing-028", "ing-012"],               // Gotu Kola + Rhodiola
  ["ing-015", "ing-028", "ing-012"],    // Triple nootropic
  ["ing-015", "ing-013"],               // Lion's Mane + Holy Basil
  ["ing-028", "ing-010"],               // Gotu Kola + Ashwagandha
  ["ing-028", "ing-013"],               // Gotu Kola + Holy Basil
  ["ing-015", "ing-010"],               // Lion's Mane + Ashwagandha
  ["ing-028", "ing-006"],               // Gotu Kola + Turmeric
  ["ing-015", "ing-006"],               // Lion's Mane + Turmeric

  // ── Energy & Vitality ───────────────────────────────────────────────
  ["ing-029", "ing-010"],               // Maca (ing-029) + Ashwagandha
  ["ing-029", "ing-012"],               // Maca + Rhodiola
  ["ing-029", "ing-017"],               // Maca + Cordyceps
  ["ing-010", "ing-017"],               // Ashwagandha + Cordyceps
  ["ing-029", "ing-010", "ing-012"],    // Maca + Ashwagandha + Rhodiola
  ["ing-029", "ing-010", "ing-017"],    // Maca + Ashwagandha + Cordyceps
  ["ing-030", "ing-029"],               // Moringa (ing-030) + Maca
  ["ing-030", "ing-001"],               // Moringa + Sea Moss
  ["ing-030", "ing-010"],               // Moringa + Ashwagandha
  ["ing-030", "ing-006"],               // Moringa + Turmeric

  // ── Heart & Circulation ─────────────────────────────────────────────
  ["ing-031", "ing-006"],               // Hawthorn (ing-031) + Turmeric
  ["ing-031", "ing-009"],               // Hawthorn + Ginger
  ["ing-031", "ing-024"],               // Hawthorn + Nettle
  ["ing-031", "ing-005"],               // Hawthorn + Dandelion
  ["ing-031", "ing-006", "ing-009"],    // Hawthorn + Turmeric + Ginger
  ["ing-009", "ing-032"],               // Ginger + Cayenne (ing-032)
  ["ing-032", "ing-006"],               // Cayenne + Turmeric
  ["ing-032", "ing-009", "ing-006"],    // Cayenne + Ginger + Turmeric
  ["ing-031", "ing-032"],               // Hawthorn + Cayenne
  ["ing-031", "ing-032", "ing-009"],    // Hawthorn + Cayenne + Ginger

  // ── Mineral-Rich ────────────────────────────────────────────────────
  ["ing-001", "ing-030"],               // Sea Moss + Moringa
  ["ing-001", "ing-024"],               // Sea Moss + Nettle
  ["ing-030", "ing-024"],               // Moringa + Nettle
  ["ing-001", "ing-030", "ing-024"],    // Sea Moss + Moringa + Nettle (mineral trio)
  ["ing-001", "ing-005", "ing-030"],    // Sea Moss + Dandelion + Moringa
  ["ing-024", "ing-005"],               // Nettle + Dandelion
  ["ing-001", "ing-033"],               // Sea Moss + Spirulina (ing-033)
  ["ing-033", "ing-030"],               // Spirulina + Moringa
  ["ing-033", "ing-024"],               // Spirulina + Nettle
  ["ing-001", "ing-030", "ing-033"],    // Sea Moss + Moringa + Spirulina

  // ── Sebi Protocol Stacks ────────────────────────────────────────────
  ["ing-001", "ing-002", "ing-003", "ing-005"],     // Core cleanse
  ["ing-001", "ing-002", "ing-003", "ing-021"],     // Respiratory + cleanse
  ["ing-001", "ing-003", "ing-002", "ing-006"],     // Anti-inflammatory cleanse
  ["ing-002", "ing-003", "ing-005", "ing-011"],     // Liver detox stack
  ["ing-001", "ing-002", "ing-005", "ing-024"],     // Mineral + cleanse
  ["ing-003", "ing-002", "ing-011", "ing-006"],     // Deep detox
  ["ing-001", "ing-002", "ing-003", "ing-005", "ing-011"], // 5-herb cleanse
  ["ing-001", "ing-002", "ing-003", "ing-005", "ing-006"], // Comprehensive
  ["ing-001", "ing-003", "ing-022", "ing-021"],     // Respiratory protocol
  ["ing-001", "ing-002", "ing-003", "ing-009", "ing-006"], // Anti-inflammatory protocol

  // ── Ayurvedic Pairs ─────────────────────────────────────────────────
  ["ing-006", "ing-034"],               // Turmeric + Black Pepper (ing-034)
  ["ing-010", "ing-013"],               // Ashwagandha + Holy Basil
  ["ing-006", "ing-009", "ing-034"],    // Turmeric + Ginger + Black Pepper (Golden Milk)
  ["ing-013", "ing-006"],               // Holy Basil + Turmeric
  ["ing-010", "ing-006"],               // Ashwagandha + Turmeric
  ["ing-035", "ing-019"],               // Cumin (ing-035) + Fennel
  ["ing-013", "ing-009"],               // Holy Basil + Ginger
  ["ing-010", "ing-009"],               // Ashwagandha + Ginger
  ["ing-006", "ing-010", "ing-013"],    // Turmeric + Ashwagandha + Holy Basil
  ["ing-013", "ing-020"],               // Holy Basil + Chamomile

  // ── Caribbean Bush Medicine ─────────────────────────────────────────
  ["ing-001", "ing-036"],               // Sea Moss + Soursop Leaf (ing-036)
  ["ing-036", "ing-009"],               // Soursop Leaf + Ginger
  ["ing-001", "ing-037"],               // Sea Moss + Cerasee (ing-037)
  ["ing-037", "ing-006"],               // Cerasee + Turmeric
  ["ing-036", "ing-004"],               // Soursop Leaf + Elderberry
  ["ing-001", "ing-036", "ing-009"],    // Sea Moss + Soursop + Ginger
  ["ing-037", "ing-009"],               // Cerasee + Ginger
  ["ing-036", "ing-037"],               // Soursop + Cerasee
  ["ing-001", "ing-036", "ing-037"],    // Sea Moss + Soursop + Cerasee
  ["ing-037", "ing-005"],               // Cerasee + Dandelion
];
