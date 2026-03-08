import type { FastingProtocol } from "@wi-if/types";

// ─── Fasting Stage Definitions ───────────────────────────────────
export interface FastingStage {
  stage: number;
  name: string;
  hours_start: number;
  hours_end: number | null;
  description: string;
  metabolic_signature: string;
  bhb_range: string;
  key_events: string[];
  electrolyte_guidance: string;
  safety_notes?: string;
}

export const fastingStages: FastingStage[] = [
  {
    stage: 1, name: "Post-Absorptive", hours_start: 0, hours_end: 4,
    description: "Digestion and absorption of the last meal. Insulin elevated, nutrients being distributed.",
    metabolic_signature: "Insulin-driven glucose uptake; hepatic glycogen synthesis",
    bhb_range: "< 0.1 mmol/L",
    key_events: ["Insulin peak from last meal", "Glucose uptake into muscle/adipose", "Glycogen replenishment"],
    electrolyte_guidance: "Normal hydration sufficient; no supplementation needed.",
  },
  {
    stage: 2, name: "Early Fasting", hours_start: 4, hours_end: 8,
    description: "Insulin falling, glucagon rising. Liver begins breaking down glycogen for glucose.",
    metabolic_signature: "Hepatic glycogenolysis; falling insulin; rising glucagon",
    bhb_range: "< 0.2 mmol/L",
    key_events: ["Glucagon:insulin ratio shifts", "Liver glycogen mobilization begins", "Free fatty acid release starts"],
    electrolyte_guidance: "Stay hydrated with water. Morning electrolytes helpful.",
  },
  {
    stage: 3, name: "Glycogen Depletion", hours_start: 8, hours_end: 16,
    description: "Liver glycogen reduced by ~75%. Transition to fat metabolism accelerates. Mild ketone production begins.",
    metabolic_signature: "Glycogen depletion; lipolysis acceleration; early β-oxidation",
    bhb_range: "0.1–0.5 mmol/L",
    key_events: ["Liver glycogen ~25% remaining", "Adipose lipolysis ramps up", "Mild ketone production", "Growth hormone begins rising"],
    electrolyte_guidance: "Add pinch of salt to water if experiencing headache or lightheadedness.",
  },
  {
    stage: 4, name: "Early Ketosis", hours_start: 16, hours_end: 24,
    description: "Significant ketone production. AMPK activation. Brain begins utilizing ketones for 10–25% of energy.",
    metabolic_signature: "Hepatic ketogenesis; AMPK activation; mTOR suppression begins",
    bhb_range: "0.5–1.0 mmol/L",
    key_events: ["Ketone-brain utilization begins", "AMPK fully activated", "mTOR suppression", "Early autophagy induction", "Growth hormone surge (2x baseline)"],
    electrolyte_guidance: "Sodium 1000–2000 mg; magnesium 200 mg. Monitor for dizziness.",
  },
  {
    stage: 5, name: "Gluconeogenesis Shift", hours_start: 24, hours_end: 48,
    description: "Liver and kidneys produce glucose from glycerol and amino acids. Deep fat metabolism. Growth hormone at 3–4x baseline.",
    metabolic_signature: "Hepatic + renal gluconeogenesis; deep lipolysis; elevated GH",
    bhb_range: "1.0–3.0 mmol/L",
    key_events: ["Gluconeogenesis from glycerol (fat) — NOT muscle protein at this stage", "Growth hormone 3–4x baseline", "Cortisol mildly elevated", "Autophagy increasing", "Inflammatory markers declining (CRP, IL-6)"],
    electrolyte_guidance: "Sodium 2000–3000 mg; potassium 1000 mg; magnesium 400 mg daily.",
    safety_notes: "Monitor energy and cognition. Break fast if severe symptoms.",
  },
  {
    stage: 6, name: "Deep Ketosis", hours_start: 48, hours_end: 72,
    description: "Maximum therapeutic effects. Brain using 50–70% ketones. Robust autophagy. Immune remodeling begins.",
    metabolic_signature: "Deep ketosis; maximal autophagy; immune cell turnover beginning",
    bhb_range: "3.0–5.0 mmol/L",
    key_events: ["Brain 50–70% ketone-fueled", "Robust autophagy flux", "Cellular debris clearance accelerated", "Old immune cells cleared", "IGF-1 significantly reduced"],
    electrolyte_guidance: "Full electrolyte protocol: Na⁺ 3000–5000 mg, K⁺ 1000–2000 mg, Mg²⁺ 400–600 mg.",
    safety_notes: "Medical supervision recommended for first extended fast. Monitor heart rate, blood pressure.",
  },
  {
    stage: 7, name: "Extended Remodeling", hours_start: 72, hours_end: null,
    description: "Stem cell activation. Immune system renewal. Deep cellular remodeling. Maximum risk zone — requires medical awareness.",
    metabolic_signature: "Hematopoietic stem cell activation; immune regeneration; deep remodeling",
    bhb_range: "4.0–7.0 mmol/L",
    key_events: ["Stem cell regeneration (Longo et al.)", "Immune system renewal", "Maximum autophagy depth", "Protein recycling from damaged cells"],
    electrolyte_guidance: "Full protocol; consider medical electrolyte panel if continuing beyond 72h.",
    safety_notes: "REFEEDING SYNDROME risk upon breaking fast. Must refeed gradually with broth, soft vegetables, small protein portions over 24–48h. Do NOT break extended fast with large carbohydrate meals.",
  },
];

// ─── Fasting Protocols ───────────────────────────────────────────
export const fastingProtocols: FastingProtocol[] = [
  {
    id: "fp-001", slug: "circadian-12-12", name: "Circadian 12:12",
    protocol_type: "tre_12_16", fast_hours: 12, eating_window_hours: 12,
    structure_description: "12-hour overnight fast aligned with natural light-dark cycle. The gentlest introduction to time-restricted eating.",
    biological_effects: [
      { effect: "Circadian entrainment", onset_hours: 0, description: "Consistent meal timing synchronizes peripheral clocks" },
      { effect: "Mild glycogen depletion", onset_hours: 10, description: "Liver glycogen begins depleting by hour 10–12" },
    ],
    autophagy_level: "Minimal — primarily circadian benefit",
    experience_level: "beginner",
    evidence_tier: "tier_a_established",
  },
  {
    id: "fp-002", slug: "time-restricted-16-8", name: "16:8 (Leangains)",
    protocol_type: "if_16_8", fast_hours: 16, eating_window_hours: 8,
    structure_description: "16-hour fast with 8-hour eating window. Most popular intermittent fasting protocol. Achieves early ketosis and mild autophagy.",
    biological_effects: [
      { effect: "Glycogen depletion", onset_hours: 12, description: "Liver glycogen significantly reduced" },
      { effect: "Ketone production", onset_hours: 14, description: "BHB rises to 0.2–0.5 mmol/L" },
      { effect: "AMPK activation", onset_hours: 16, description: "Cellular energy sensor engaged" },
      { effect: "Growth hormone increase", onset_hours: 16, description: "GH pulsatility increases ~2x" },
    ],
    autophagy_level: "Mild — early induction in later hours",
    experience_level: "beginner",
    evidence_tier: "tier_a_established",
  },
  {
    id: "fp-003", slug: "one-meal-a-day", name: "OMAD (One Meal A Day)",
    protocol_type: "omad", fast_hours: 22, eating_window_hours: 2,
    structure_description: "~22-hour fast with a single daily meal. Achieves moderate ketosis and autophagy. Requires nutritional awareness to meet daily requirements in one meal.",
    biological_effects: [
      { effect: "Moderate ketosis", onset_hours: 16, description: "BHB 0.5–1.5 mmol/L" },
      { effect: "Autophagy activation", onset_hours: 18, description: "mTOR fully suppressed, AMPK activated" },
      { effect: "Growth hormone surge", onset_hours: 20, description: "GH 3x baseline" },
      { effect: "Fat oxidation peak", onset_hours: 20, description: "Deep into fat-adapted metabolism" },
    ],
    autophagy_level: "Moderate — significant induction daily",
    experience_level: "intermediate",
    evidence_tier: "tier_b_emerging",
  },
  {
    id: "fp-004", slug: "five-two-diet", name: "5:2 Diet",
    protocol_type: "five_two", fast_hours: undefined, eating_window_hours: undefined,
    structure_description: "Eat normally 5 days per week, restrict to 500–600 kcal on 2 non-consecutive days. Achieves caloric restriction benefits without daily fasting.",
    biological_effects: [
      { effect: "Weekly caloric reduction", onset_hours: 0, description: "~25% weekly caloric reduction" },
      { effect: "Insulin sensitization", onset_hours: 8, description: "Low-calorie days reduce fasting insulin" },
      { effect: "Mild ketosis on fast days", onset_hours: 16, description: "Some ketone production on restriction days" },
    ],
    autophagy_level: "Minimal on fast days — primarily caloric restriction benefit",
    experience_level: "beginner",
    evidence_tier: "tier_a_established",
  },
  {
    id: "fp-005", slug: "alternate-day-fasting", name: "Alternate Day Fasting",
    protocol_type: "alternate_day", fast_hours: 36, eating_window_hours: 12,
    structure_description: "Alternate between regular eating days and fasting days (36h fast from dinner to breakfast two days later). Significant metabolic benefits.",
    biological_effects: [
      { effect: "Deep glycogen depletion", onset_hours: 16, description: "Complete liver glycogen exhaustion" },
      { effect: "Sustained ketosis", onset_hours: 20, description: "BHB 1–3 mmol/L" },
      { effect: "Robust autophagy", onset_hours: 24, description: "Full autophagy machinery activated" },
      { effect: "Growth hormone peak", onset_hours: 36, description: "GH 4–5x baseline" },
    ],
    autophagy_level: "Significant — robust activation every other day",
    experience_level: "intermediate",
    evidence_tier: "tier_b_emerging",
  },
  {
    id: "fp-006", slug: "water-fast-72h", name: "72-Hour Water Fast",
    protocol_type: "water_fast_72h", fast_hours: 72, eating_window_hours: 0,
    structure_description: "Three-day water-only fast for maximum autophagy and immune renewal. Requires preparation, electrolyte management, and careful refeeding protocol.",
    biological_effects: [
      { effect: "Deep ketosis", onset_hours: 24, description: "BHB 3–5 mmol/L" },
      { effect: "Maximum autophagy", onset_hours: 48, description: "Peak cellular recycling and debris clearance" },
      { effect: "Immune remodeling", onset_hours: 72, description: "Old immune cells cleared, stem cells activated" },
      { effect: "IGF-1 reduction", onset_hours: 48, description: "Growth signaling reduced, repair mode engaged" },
    ],
    autophagy_level: "Maximum — deep cellular remodeling",
    experience_level: "advanced",
    evidence_tier: "tier_b_emerging",
  },
  {
    id: "fp-007", slug: "fasting-mimicking-diet", name: "Fasting-Mimicking Diet (FMD)",
    protocol_type: "fasting_mimicking", fast_hours: undefined, eating_window_hours: undefined,
    structure_description: "5-day protocol consuming 800–1100 kcal/day (specific macronutrient ratios: high fat, low protein, low carb). Achieves many fasting benefits while eating. ProLon is the commercial version (Valter Longo).",
    biological_effects: [
      { effect: "Moderate ketosis", onset_hours: 24, description: "BHB 1–2 mmol/L by day 2" },
      { effect: "IGF-1 reduction", onset_hours: 48, description: "Growth factor reduction similar to water fasting" },
      { effect: "Autophagy activation", onset_hours: 48, description: "Meaningful autophagy by day 3" },
      { effect: "Stem cell priming", onset_hours: 96, description: "Day 4–5 primes regeneration upon refeeding" },
    ],
    autophagy_level: "Moderate-to-high — mimics extended fast effects",
    experience_level: "intermediate",
    evidence_tier: "tier_a_established",
  },
];

// ─── Utility Functions ───────────────────────────────────────────
export function getStageAtHour(hours: number): FastingStage {
  for (let i = fastingStages.length - 1; i >= 0; i--) {
    if (hours >= fastingStages[i].hours_start) {
      return fastingStages[i];
    }
  }
  return fastingStages[0];
}

export function getProtocolBySlug(slug: string): FastingProtocol | undefined {
  return fastingProtocols.find((p) => p.slug === slug);
}

export function getProtocolsByLevel(level: FastingProtocol["experience_level"]): FastingProtocol[] {
  return fastingProtocols.filter((p) => p.experience_level === level);
}
