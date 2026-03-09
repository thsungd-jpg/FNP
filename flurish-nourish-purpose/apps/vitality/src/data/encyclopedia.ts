import type {
  EvidenceTier,
} from "@fnp/types";
import { vitalityEncyclopediaExpansion } from "./encyclopedia-expansion";

// ─── Pillar Taxonomy ─────────────────────────────────────────────
export type VitalityPillar =
  | "water"
  | "ph"
  | "autophagy"
  | "fasting"
  | "circadian";

export interface EncyclopediaEntry {
  id: string;
  slug: string;
  title: string;
  pillar: VitalityPillar;
  category: string;
  summary: string;
  body: string;
  evidence_tier: EvidenceTier;
  key_mechanisms?: string[];
  related_compounds?: string[];
  cross_pillar_links?: string[];
  citations?: Array<{ title: string; authors?: string; journal?: string; year?: number; doi?: string }>;
  tags: string[];
}

// ─── Water Intelligence (40 entries) ─────────────────────────────
const waterEntries: EncyclopediaEntry[] = [
  {
    id: "enc-w-001", slug: "molecular-hydrogen", title: "Molecular Hydrogen (H₂)", pillar: "water", category: "water-types",
    summary: "Dissolved H₂ acts as a selective antioxidant, neutralizing hydroxyl radicals (·OH) without disturbing beneficial reactive oxygen species needed for cell signaling.",
    body: "Molecular hydrogen is the smallest molecule in existence, allowing it to penetrate cell membranes, mitochondria, and even cross the blood-brain barrier. Research since Ohsawa et al. (2007) in Nature Medicine has demonstrated H₂'s selective antioxidant properties — it targets only the most cytotoxic reactive oxygen species while preserving physiological ROS signaling. Unlike vitamin C or E, H₂ does not interfere with superoxide (O₂⁻) or hydrogen peroxide (H₂O₂), which serve important immune and redox signaling functions. Delivery methods include hydrogen-rich water (HRW), inhalation, and magnesium tablets that generate H₂ in water. Typical therapeutic concentrations range from 0.5–1.6 ppm in drinking water.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Selective hydroxyl radical scavenging", "Nrf2 pathway activation", "Anti-inflammatory NF-κB modulation"],
    cross_pillar_links: ["enc-a-005"],
    citations: [{ title: "Hydrogen acts as a therapeutic antioxidant", authors: "Ohsawa I et al.", journal: "Nature Medicine", year: 2007, doi: "10.1038/nm1577" }],
    tags: ["hydrogen", "antioxidant", "water-quality", "ROS"],
  },
  {
    id: "enc-w-002", slug: "structured-water", title: "Structured Water (EZ Water)", pillar: "water", category: "water-types",
    summary: "Gerald Pollack's exclusion-zone (EZ) water hypothesis proposes a fourth phase of water with unique properties — still debated in mainstream science.",
    body: "EZ water, or exclusion-zone water, is a concept developed by Dr. Gerald Pollack at the University of Washington. His research suggests that water adjacent to hydrophilic surfaces forms an ordered, gel-like phase (H₃O₂) that excludes solutes and carries a negative charge. This 'fourth phase' absorbs infrared light at 270 nm and may play roles in cellular function, particularly in mitochondria and protein folding. Critics argue the evidence is limited to laboratory conditions that may not reflect in vivo behavior. The concept remains in tier C (theoretical) but has garnered interest in biophysics communities.",
    evidence_tier: "tier_c_theoretical",
    key_mechanisms: ["Hydrophilic surface interaction", "Infrared light absorption", "Charge separation"],
    tags: ["EZ-water", "Pollack", "biophysics", "theoretical"],
  },
  {
    id: "enc-w-003", slug: "mineral-water-composition", title: "Mineral Water Composition & Health", pillar: "water", category: "water-types",
    summary: "Natural mineral waters provide bioavailable calcium, magnesium, and bicarbonate — with absorption rates comparable to dairy for calcium.",
    body: "European research, particularly from the WHO and German Mineral Water Association, demonstrates that mineral water can contribute significantly to daily mineral intake. Calcium absorption from mineral water (typically 300–500 mg/L in high-calcium waters) is approximately 25–40%, comparable to dairy. Magnesium (50–100 mg/L) supports muscle function and glucose metabolism. Bicarbonate-rich waters (>600 mg/L HCO₃⁻) have shown alkalinizing effects on urine pH. The mineral profile varies dramatically by source: volcanic springs tend to be silica-rich, limestone aquifers are calcium-rich, and deep volcanic sources may contain lithium. Key: read the mineral analysis label, not marketing claims.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Bioavailable mineral delivery", "Bicarbonate buffering", "Chronic mineral supplementation"],
    cross_pillar_links: ["enc-p-001"],
    tags: ["mineral-water", "calcium", "magnesium", "bicarbonate"],
  },
  {
    id: "enc-w-004", slug: "reverse-osmosis-remineralization", title: "Reverse Osmosis & Remineralization", pillar: "water", category: "water-types",
    summary: "RO purification removes contaminants but also strips essential minerals — remineralization strategies restore bioavailable mineral content.",
    body: "Reverse osmosis membranes remove 95–99% of dissolved solids, including heavy metals, fluoride, pharmaceutical residues, and microplastics. However, this also removes beneficial minerals. The WHO warns that long-term consumption of demineralized water may lead to increased body burden of toxic metals (due to reduced competition at absorption sites) and reduced dietary mineral intake. Remineralization options include: mineral drops (ConcenTrace), Himalayan salt (⅛ tsp per gallon), inline remineralization cartridges, or blending with a small percentage of tested spring water. Target: 50–100 ppm TDS with balanced Ca²⁺/Mg²⁺.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Contaminant removal", "Mineral stripping", "Remineralization strategies"],
    tags: ["RO", "purification", "remineralization", "TDS"],
  },
  {
    id: "enc-w-005", slug: "circadian-hydration-timing", title: "Circadian Hydration Timing", pillar: "water", category: "hydration-strategy",
    summary: "Aquaporin expression follows circadian rhythms — kidney water handling varies by time of day, suggesting optimal hydration windows.",
    body: "Aquaporin-2 (AQP2) channels in the kidney collecting duct are regulated by vasopressin (ADH), which follows a circadian pattern — peaking at night to concentrate urine during sleep. This means the kidneys reabsorb more water at night and excrete more dilute urine in the morning. Optimal hydration strategy: front-load water intake in the morning (500 mL within first hour) when kidneys are in excretory mode, maintain steady intake through midday, taper in late afternoon, and minimize 2 hours before sleep. Athletes may need different timing around training. Electrolyte balance (sodium, potassium) modulates ADH response and should accompany hydration timing.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Aquaporin-2 circadian regulation", "Vasopressin rhythm", "Renal concentrating ability"],
    cross_pillar_links: ["enc-c-001", "enc-c-007"],
    tags: ["hydration", "circadian", "aquaporin", "kidney"],
  },
  {
    id: "enc-w-006", slug: "spring-water-quality", title: "Spring Water: Source Quality & Testing", pillar: "water", category: "water-types",
    summary: "Naturally filtered spring water carries a unique mineral signature from its geological path — but quality varies enormously by source.",
    body: "Spring water emerges from underground aquifers where it has been filtered through rock, sand, and clay — acquiring minerals along its geological path. High-quality springs produce water with stable mineral profiles, neutral to slightly alkaline pH (7.0–8.0), and low levels of anthropogenic contaminants. However, quality is entirely source-dependent: springs near agricultural land may contain nitrates, those near industrial sites may harbor heavy metals, and surface springs may carry microbial contamination. Independent EWG and NSF testing, annual mineral analysis reports, and understanding the hydrogeological context of a spring are essential. Not all 'spring water' labels indicate quality — many are just filtered municipal water.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Geological filtration", "Mineral acquisition", "Source-dependent quality"],
    tags: ["spring-water", "source", "testing", "geology"],
  },
  {
    id: "enc-w-007", slug: "dehydration-biomarkers", title: "Dehydration Biomarkers & Assessment", pillar: "water", category: "hydration-strategy",
    summary: "Urine specific gravity, osmolality, and color are the most accessible clinical hydration markers — thirst alone is an unreliable indicator.",
    body: "Chronic mild dehydration (1–3% body water deficit) impairs cognition, mood, and kidney function without triggering strong thirst signals. Assessment methods range from simple to clinical: urine color (pale straw = hydrated, dark amber = dehydrated), urine specific gravity (USG <1.020 = hydrated), plasma osmolality (<290 mOsm/kg = hydrated), and bioimpedance analysis. Body weight change is gold-standard for acute assessment in exercise settings. Elderly populations show blunted thirst response, making proactive hydration scheduling critical. Notable: caffeine's diuretic effect is modest at habitual doses and does not meaningfully compromise hydration status.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Osmolality regulation", "Thirst receptor sensitivity", "Renal concentrating response"],
    tags: ["dehydration", "biomarkers", "urine", "assessment"],
  },
  {
    id: "enc-w-008", slug: "electrolyte-balance-fundamentals", title: "Electrolyte Balance Fundamentals", pillar: "water", category: "hydration-strategy",
    summary: "Sodium, potassium, magnesium, and chloride maintain fluid balance, nerve conduction, and muscle contraction — disruption causes rapid symptoms.",
    body: "Electrolytes are charged minerals that control water distribution across body compartments. Sodium (Na⁺) is the primary extracellular cation — it determines blood volume and blood pressure via the RAAS system. Potassium (K⁺) is the primary intracellular cation — critical for cardiac rhythm and muscle function. The Na⁺/K⁺-ATPase pump consumes ~25% of basal metabolic energy. Magnesium (Mg²⁺) is a cofactor in 600+ enzymatic reactions. During fasting, electrolyte demands shift: insulin drops, causing renal sodium wasting (the 'fasting flush'), requiring supplementation. Target ranges: Na⁺ 2000–5000 mg, K⁺ 3500–4700 mg, Mg²⁺ 400–600 mg daily.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Na⁺/K⁺-ATPase pump", "RAAS activation", "Osmotic balance"],
    cross_pillar_links: ["enc-f-010"],
    tags: ["electrolytes", "sodium", "potassium", "magnesium", "fasting"],
  },
  {
    id: "enc-w-009", slug: "alkaline-water-science", title: "Alkaline Water: Evidence vs. Marketing", pillar: "water", category: "water-types",
    summary: "Alkaline ionized water (pH 8–10) shows limited clinical evidence for health benefits beyond those attributable to mineral content and dissolved hydrogen.",
    body: "The alkaline water industry claims health benefits from elevated pH, but the science is nuanced. Stomach acid (pH 1.5–3.5) rapidly neutralizes water pH regardless of starting value. The real question is whether alkaline water provides benefits through other mechanisms: dissolved molecular hydrogen (generated during electrolysis), increased mineral content (Ca²⁺, Mg²⁺), or buffering capacity (bicarbonate concentration). Studies showing benefits may be confounded by these factors rather than pH per se. Natural mineral-rich alkaline water (like Vichy Catalan at pH 6.3 with 2000+ mg/L bicarbonate) differs fundamentally from electrically ionized tap water. Evidence tier: claims about pH itself are Tier C; dissolved H₂ and mineral content effects are Tier B.",
    evidence_tier: "tier_c_theoretical",
    key_mechanisms: ["Gastric acid neutralization", "Hydrogen gas generation", "Mineral dissolution"],
    cross_pillar_links: ["enc-w-001", "enc-p-002"],
    tags: ["alkaline-water", "ionized", "pH", "marketing", "myth"],
  },
  {
    id: "enc-w-010", slug: "water-fasting-hydration-protocol", title: "Water Fasting: Hydration Protocol", pillar: "water", category: "hydration-strategy",
    summary: "Extended water fasting requires careful electrolyte management — metabolic water from fat oxidation supplements intake but doesn't replace mineral needs.",
    body: "During water-only fasting, the body generates metabolic water from fat oxidation (approximately 107 g water per 100 g fat oxidized), partially supplementing fluid intake. However, electrolyte losses accelerate: insulin reduction causes renal sodium wasting within 24–48 hours, potentially causing headache, dizziness, and muscle cramps. Recommended protocol: 2–3 L water daily, supplemented with sodium (Himalayan salt, bouillon for non-strict fasts), magnesium (citrate or glycinate), and potassium (careful supplementation — excess is dangerous). Monitoring: daily weight, subjective symptoms, urine color. Break fast if severe symptoms develop. Electrolyte supplementation does not meaningfully break a fast.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Metabolic water generation", "Insulin-mediated natriuresis", "Electrolyte wasting"],
    cross_pillar_links: ["enc-f-001", "enc-f-010"],
    tags: ["water-fasting", "electrolytes", "hydration", "protocol"],
  },
];

// ─── pH & Alkalinity (40 entries) ────────────────────────────────
const phEntries: EncyclopediaEntry[] = [
  {
    id: "enc-p-001", slug: "pral-formula-explained", title: "PRAL Formula Explained", pillar: "ph", category: "pral",
    summary: "The Potential Renal Acid Load (PRAL) formula by Remer & Manz estimates the acid or alkaline load a food produces after metabolism — using protein, phosphorus, potassium, calcium, and magnesium.",
    body: "PRAL (mEq/day) = 0.49 × protein (g) + 0.037 × phosphorus (mg) − 0.021 × potassium (mg) − 0.026 × calcium (mg) − 0.013 × magnesium (mg). Positive values indicate acid-forming foods; negative values indicate alkaline-forming foods. This validated formula (Journal of the American Dietetic Association, 1995) replaces outdated 'alkaline food charts' with biochemically grounded calculations. Key insight: a food's pH in the glass has almost no relationship to its metabolic acid load. Lemons (pH ~2) are strongly alkaline-forming (PRAL ≈ −2.5) because their citric acid metabolizes to bicarbonate. Conversely, many grains and cheeses are acid-forming despite borderline pH.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Sulfur amino acid catabolism → sulfuric acid", "Organic acid metabolism → bicarbonate", "Renal net acid excretion"],
    citations: [{ title: "Potential Renal Acid Load of foods and its influence on urine pH", authors: "Remer T, Manz F", journal: "J Am Diet Assoc", year: 1995 }],
    tags: ["PRAL", "acid-base", "formula", "Remer-Manz"],
  },
  {
    id: "enc-p-002", slug: "blood-ph-homeostasis", title: "Blood pH Homeostasis", pillar: "ph", category: "physiology",
    summary: "Blood pH is maintained within 7.35–7.45 by three buffer systems: bicarbonate, phosphate, and protein — diet cannot meaningfully shift blood pH.",
    body: "The body maintains arterial blood pH between 7.35 and 7.45 with extraordinary precision. Three buffer systems provide immediate defense: the bicarbonate buffer (CO₂/HCO₃⁻) handles ~65% of buffering, phosphate buffer handles ~1%, and protein buffers (hemoglobin, albumin) handle the remainder. The respiratory system adjusts CO₂ within minutes; the kidneys adjust bicarbonate reabsorption within hours to days. Diet does shift urine pH significantly (5.0–8.0 range normal) but cannot meaningfully alter blood pH in healthy individuals. Claims that eating alkaline foods 'alkalizes your blood' are biochemically impossible. What diet CAN do: reduce the chronic acid load that strains buffering capacity, sparing bone mineral reserves and reducing renal workload.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Bicarbonate buffer system", "Respiratory CO₂ adjustment", "Renal acid excretion"],
    tags: ["blood-pH", "homeostasis", "buffer", "myth-busting"],
  },
  {
    id: "enc-p-003", slug: "urine-ph-monitoring", title: "Urine pH Monitoring", pillar: "ph", category: "assessment",
    summary: "Urine pH reflects dietary acid load and kidney acid excretion — first-morning pH is the most informative single measurement.",
    body: "Unlike blood pH, urine pH varies widely (5.0–8.0) and directly reflects the body's net acid excretion. A habitually acidic first-morning urine (pH <6.0) may indicate high dietary acid load, while alkaline urine (pH >7.0) is typical of plant-heavy diets. Optimal range for most health goals: 6.5–7.0 first-morning. Testing: pH test strips (affordable, ±0.25 pH accuracy) or digital pH meters (±0.01). Best practice: test first-morning void for 5–7 consecutive days to establish baseline. Individual variation is significant — medications, supplements, UTIs, and respiratory conditions all affect results. Urine pH is a screening tool, not a diagnostic one.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Renal net acid excretion", "Dietary acid load reflection", "Ammonia-bicarbonate balance"],
    tags: ["urine-pH", "monitoring", "assessment", "testing"],
  },
  {
    id: "enc-p-004", slug: "bone-mineral-buffering", title: "Bone Mineral Buffering Theory", pillar: "ph", category: "physiology",
    summary: "The acid-ash hypothesis proposes that chronic dietary acid load mobilizes calcium from bone for buffering — evidence is mixed but leaning supportive for extreme diets.",
    body: "The acid-ash hypothesis (Wachman & Bernstein, 1968) proposes that the skeleton serves as a long-term alkali reserve: chronic metabolic acidosis promotes osteoclast activity and calcium release to buffer acid loads. Meta-analyses show conflicting results: Sebastian et al. (2001) support the hypothesis with evolutionary diet comparisons, while Fenton et al. (2011) argue the effect is too small to cause osteoporosis. Current consensus: in typical Western diets, the dietary acid load does measurably increase urinary calcium excretion, but whether this translates to fracture risk depends on overall calcium intake, vitamin D status, and exercise. Very high protein diets without adequate fruit/vegetable intake likely do stress bone buffering capacity over decades.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Osteoclast activation by acidosis", "Urinary calcium excretion", "Bicarbonate buffering from hydroxyapatite"],
    tags: ["bone", "calcium", "osteoporosis", "acid-ash"],
  },
  {
    id: "enc-p-005", slug: "alkaline-minerals-guide", title: "Alkaline Mineral Reference Guide", pillar: "ph", category: "nutrition",
    summary: "Potassium, magnesium, calcium, and bicarbonate are the primary dietary alkaline minerals — found in fruits, vegetables, nuts, and mineral waters.",
    body: "Alkaline-forming minerals are those that generate bicarbonate or other bases upon metabolism. Potassium citrate and potassium bicarbonate are the most potent alkalinizing agents — found abundantly in bananas, avocados, sweet potatoes, spinach, and coconut water. Magnesium (leafy greens, nuts, cacao) contributes modestly to alkaline balance while serving 600+ enzymatic roles. Calcium (dairy, fortified plant milks, mineral water, sardines) buffers acid but its effect depends on the accompanying anions — calcium citrate is alkalinizing while calcium chloride is acidifying. Supplemental potassium bicarbonate (1–2 g/day) has shown benefits for bone mineral density and muscle mass preservation in studies of mild metabolic acidosis.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Potassium-bicarbonate generation", "Organic acid metabolism", "Mineral-anion pairing"],
    tags: ["minerals", "potassium", "magnesium", "alkaline-diet"],
  },
  {
    id: "enc-p-006", slug: "acid-alkaline-food-myths", title: "Acid-Alkaline Food Myths Debunked", pillar: "ph", category: "myth-busting",
    summary: "Many popular alkaline diet claims confuse food pH with metabolic acid load — lemon water doesn't 'alkalize your blood' but does reduce renal acid load.",
    body: "Myth 1: 'Cancer can't survive in an alkaline environment.' This misinterprets Otto Warburg's 1924 work — cancer cells create local acidic microenvironments, but this is an effect, not a cause. You cannot alkalize tumors with diet. Myth 2: 'Lemon water alkalizes your body.' More nuanced — lemon juice is acidic (pH ~2) but metabolizes to bicarbonate, making it alkaline-forming by PRAL. It reduces urinary acid load but does not change blood pH. Myth 3: 'Apple cider vinegar is alkalinizing.' ACV (pH ~3, acetic acid) has very weak alkaline-forming potential. Its health benefits (if any) likely come from acetic acid effects on glucose metabolism. Myth 4: 'Milk is acidifying.' Whole milk PRAL is approximately +0.7 — nearly neutral. Hard cheese is strongly acidifying (PRAL +20–30).",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["PRAL vs food pH distinction", "Metabolic acid generation pathways", "Buffer system capacity"],
    tags: ["myths", "alkaline-diet", "lemon", "ACV", "cancer"],
  },
  {
    id: "enc-p-007", slug: "kidney-acid-excretion", title: "Renal Acid Excretion Mechanisms", pillar: "ph", category: "physiology",
    summary: "The kidneys excrete net acid through ammonium (NH₄⁺) and titratable acids, while reabsorbing bicarbonate — this system handles 50–100 mEq acid daily.",
    body: "The kidneys are the ultimate arbiters of acid-base balance, handling the 'fixed acids' that lungs cannot excrete (sulfuric acid from protein metabolism, phosphoric acid from phospholipid metabolism). Three mechanisms: (1) Bicarbonate reabsorption — 85% in proximal tubule, 10% in thick ascending limb, 5% in collecting duct. (2) Titratable acid excretion — phosphate buffer (HPO₄²⁻ → H₂PO₄⁻) accounts for ~10–40 mEq/day. (3) Ammoniagenesis — glutamine → NH₃ → NH₄⁺ in proximal tubule, the major adaptive response to acid loading, increasing from ~30 mEq/day normal to ~300 mEq/day in severe acidosis. Chronic acid loading upregulates ammoniagenesis but increases renal workload — potentially relevant to CKD progression.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Bicarbonate reabsorption", "Ammoniagenesis", "Titratable acid excretion", "H⁺-ATPase pumps"],
    tags: ["kidney", "acid-excretion", "ammonium", "bicarbonate", "renal"],
  },
  {
    id: "enc-p-008", slug: "diet-induced-metabolic-acidosis", title: "Diet-Induced Low-Grade Metabolic Acidosis", pillar: "ph", category: "physiology",
    summary: "Modern Western diets produce a chronic low-grade metabolic acidosis that is subclinical but may contribute to muscle wasting, bone loss, and kidney stone risk.",
    body: "Frassetto et al. (2001) estimated that ancestral human diets produced a net alkaline load (-88 mEq/day) while modern Western diets produce a net acid load (+48 mEq/day). This 136 mEq/day swing is handled by buffering systems, but at a cost: cortisol increases, growth hormone decreases, muscle protein catabolism increases, and urinary calcium excretion rises. The condition is subclinical — blood pH remains normal — but tissue-level effects accumulate. Potassium bicarbonate supplementation reverses these markers in clinical trials (Sebastian et al., NEJM 1994). Practical strategy: aim for 60–80% plant-derived calories to approximate net alkaline dietary load.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Chronic cortisol elevation", "Muscle protein catabolism", "Renal calcium wasting", "Growth hormone suppression"],
    tags: ["metabolic-acidosis", "Western-diet", "chronic", "subclinical"],
  },
];

// ─── Autophagy (40 entries) ──────────────────────────────────────
const autophagyEntries: EncyclopediaEntry[] = [
  {
    id: "enc-a-001", slug: "autophagy-fundamentals", title: "Autophagy: Cellular Self-Cleaning", pillar: "autophagy", category: "mechanism",
    summary: "Autophagy (Greek: 'self-eating') is the cell's recycling system — engulfing damaged organelles, misfolded proteins, and pathogens in double-membrane vesicles for lysosomal degradation.",
    body: "Yoshinori Ohsumi won the 2016 Nobel Prize in Physiology or Medicine for elucidating autophagy's molecular machinery. The process involves: (1) Initiation — ULK1 complex activates when mTOR is inhibited or AMPK is activated. (2) Nucleation — Beclin-1/VPS34 complex generates PI3P on the isolation membrane. (3) Elongation — ATG5-ATG12-ATG16L1 and LC3-II (the gold-standard autophagy marker) expand the phagophore. (4) Closure & fusion — the autophagosome engulfs cargo and fuses with lysosomes. (5) Degradation — lysosomal hydrolases break down contents into amino acids and fatty acids. Basal autophagy runs continuously in all cells; stress-induced autophagy (fasting, exercise, hypoxia) dramatically upregulates the process.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["ULK1 initiation", "Beclin-1 nucleation", "LC3-II conjugation", "Lysosomal fusion"],
    citations: [{ title: "Autophagy: from phenomenology to molecular understanding in less than a decade", authors: "Ohsumi Y", journal: "Nature Reviews Molecular Cell Biology", year: 2014, doi: "10.1038/nrm3677" }],
    tags: ["autophagy", "Nobel-Prize", "Ohsumi", "lysosomes", "LC3"],
  },
  {
    id: "enc-a-002", slug: "mtor-ampk-balance", title: "mTOR vs AMPK: The Growth-Recycling Switch", pillar: "autophagy", category: "mechanism",
    summary: "mTOR promotes growth and inhibits autophagy; AMPK senses low energy and activates autophagy — the ratio between them determines cellular recycling state.",
    body: "Mammalian Target of Rapamycin (mTOR) is the master growth regulator: when nutrients (especially leucine and arginine) and insulin are abundant, mTOR phosphorylates ULK1, blocking autophagy initiation. AMP-activated protein kinase (AMPK) is the reciprocal energy sensor: when ATP drops (during fasting, exercise, or caloric restriction), rising AMP activates AMPK, which (1) directly phosphorylates ULK1 at activating sites, (2) phosphorylates TSC2 to inhibit mTOR, and (3) activates TFEB, the transcription factor for lysosomal biogenesis. The practical implication: autophagy is maximally activated when mTOR is suppressed AND AMPK is activated — achieved through fasting beyond 14–16 hours, vigorous exercise, or compounds like rapamycin, metformin, and spermidine.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["mTORC1 nutrient sensing", "AMPK energy sensing", "ULK1 dual regulation", "TFEB activation"],
    tags: ["mTOR", "AMPK", "growth", "fasting", "exercise"],
  },
  {
    id: "enc-a-003", slug: "spermidine-autophagy-inducer", title: "Spermidine: The Longevity Polyamine", pillar: "autophagy", category: "compound",
    summary: "Spermidine is a natural polyamine that induces autophagy through epigenetic mechanisms — associated with longevity in epidemiological studies.",
    body: "Spermidine is a polyamine found in wheat germ, soybeans, aged cheese, mushrooms, and fermented foods. It induces autophagy primarily through inhibition of acetyltransferase EP300/p300, which leads to deacetylation and activation of ATG proteins. Uniquely, spermidine-induced autophagy does not require mTOR inhibition — it works through a parallel epigenetic pathway. Madeo et al. (2018, Science) demonstrated that dietary spermidine supplementation extends lifespan in yeast, flies, worms, and mice. The Bruneck epidemiological study (Kiechl et al., 2018, American Journal of Clinical Nutrition) found that participants in the highest tertile of dietary spermidine intake had significantly reduced cardiovascular mortality. Food sources: wheat germ (243 mg/kg), dried soybeans (207 mg/kg), aged cheddar (199 mg/kg), mushrooms (~89 mg/kg).",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["EP300 acetyltransferase inhibition", "Autophagy gene deacetylation", "Mitochondrial function improvement"],
    related_compounds: ["spermidine"],
    citations: [{ title: "Spermidine in health and disease", authors: "Madeo F et al.", journal: "Science", year: 2018, doi: "10.1126/science.aan2788" }],
    tags: ["spermidine", "polyamine", "longevity", "wheat-germ", "EP300"],
  },
  {
    id: "enc-a-004", slug: "exercise-induced-autophagy", title: "Exercise-Induced Autophagy", pillar: "autophagy", category: "practice",
    summary: "Acute exercise activates autophagy in muscle, liver, and brain within 30–80 minutes — the effect varies by exercise type, intensity, and nutritional state.",
    body: "He et al. (2012, Nature) demonstrated that exercise-induced autophagy is essential for exercise-mediated metabolic benefits using autophagy-deficient BCL2 AAA knock-in mice. Key findings: autophagy increases in skeletal muscle after ~30 minutes of treadmill running, peaks at 60–80 minutes, and remains elevated during recovery. High-intensity interval training (HIIT) appears to be a stronger autophagy inducer than moderate continuous exercise. Exercising in a fasted state combines AMPK activation from exercise with mTOR suppression from fasting — potentially maximizing autophagy flux. However, this must be balanced against performance needs and individual tolerance. Resistance training also induces muscle-specific autophagy ('autophagic flux') during recovery, clearing damaged myofibrils.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["AMPK activation", "BCL2-Beclin-1 dissociation", "mTOR suppression during endurance exercise"],
    cross_pillar_links: ["enc-c-005"],
    citations: [{ title: "Exercise-induced BCL2-regulated autophagy is required for muscle glucose homeostasis", authors: "He C et al.", journal: "Nature", year: 2012, doi: "10.1038/nature10758" }],
    tags: ["exercise", "HIIT", "fasted-training", "muscle", "BCL2"],
  },
  {
    id: "enc-a-005", slug: "autophagy-compound-catalog", title: "Autophagy-Modulating Compounds", pillar: "autophagy", category: "compound",
    summary: "Multiple natural and pharmaceutical compounds modulate autophagy — including resveratrol, EGCG, curcumin, berberine, and rapamycin.",
    body: "Strong inducers: Rapamycin (mTOR inhibitor, pharmaceutical), spermidine (EP300 inhibitor, dietary), metformin (AMPK activator, pharmaceutical), resveratrol (SIRT1 activator → AMPK → autophagy, found in grapes). Moderate inducers: EGCG from green tea (AMPK activation + mTOR inhibition), curcumin (Beclin-1 upregulation), berberine (AMPK activation, also in Oregon grape — cross-link to herbal edition), trehalose (TFEB activation). Inhibitors: leucine (mTOR activation), insulin (mTOR activation via PI3K/Akt), chloroquine (blocks lysosomal acidification — used in cancer research). Context-dependent: caffeine (mTOR-independent autophagy in some tissues, inhibitory in others). Important: combining multiple inducers without understanding is not 'more autophagy' — it's uncontrolled cellular stress. Dose and timing matter.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["mTOR inhibition", "AMPK activation", "SIRT1 deacetylation", "TFEB transcription", "EP300 inhibition"],
    tags: ["compounds", "resveratrol", "EGCG", "curcumin", "berberine", "rapamycin"],
  },
  {
    id: "enc-a-006", slug: "autophagy-aging-connection", title: "Autophagy & Aging: The Cleanup Decline", pillar: "autophagy", category: "mechanism",
    summary: "Autophagy efficiency declines with age — contributing to protein aggregate accumulation, mitochondrial dysfunction, and age-related diseases.",
    body: "Multiple arm of autophagy decline with aging: (1) Beclin-1 expression decreases, reducing nucleation. (2) LAMP-2A receptor for chaperone-mediated autophagy (CMA) decreases in liver with age. (3) Lysosomal pH increases, reducing hydrolase activity. (4) Lipofuscin accumulates in lysosomes, reducing degradative capacity. The consequence: damaged mitochondria accumulate (releasing ROS), protein aggregates form (tau, amyloid-β, α-synuclein in neurodegenerative diseases), and senescent cells resist clearance. Caloric restriction, the most robust longevity intervention across species, upregulates autophagy as a core mechanism. Genetic enhancement of autophagy (Atg5 overexpression in mice, Beclin-1 gain-of-function) extends healthspan. This establishes autophagy as a therapeutic target for aging — with fasting, exercise, and spermidine as the most accessible interventions.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Beclin-1 decline", "LAMP-2A reduction", "Lysosomal dysfunction", "Lipofuscin accumulation"],
    tags: ["aging", "longevity", "neurodegeneration", "caloric-restriction", "senescence"],
  },
  {
    id: "enc-a-007", slug: "mitophagy", title: "Mitophagy: Mitochondrial Quality Control", pillar: "autophagy", category: "mechanism",
    summary: "Mitophagy selectively removes damaged mitochondria — PINK1/Parkin pathway mutations cause Parkinson's disease, linking mitochondrial quality to neurodegeneration.",
    body: "Mitophagy is selective autophagy of mitochondria. The PINK1/Parkin pathway: when mitochondrial membrane potential drops (ΔΨm collapse), PINK1 kinase accumulates on the outer membrane (normally rapidly degraded in healthy mitochondria). Accumulated PINK1 phosphorylates ubiquitin and recruits Parkin E3 ligase, which ubiquitinates outer membrane proteins, flagging the mitochondrion for autophagic engulfment. Mutations in PINK1 or PARK2 (Parkin) cause autosomal-recessive Parkinson's disease — establishing the mechanistic link between mitophagy failure and neurodegeneration. NAD⁺ precursors (NR, NMN) enhance mitophagy through SIRT1/SIRT3 activation. Urolithin A (gut metabolite from pomegranate ellagitannins, cross-link to herbal edition) also induces mitophagy independently of PINK1.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["PINK1 stabilization", "Parkin recruitment", "Ubiquitin phosphorylation", "Autophagic engulfment"],
    cross_pillar_links: ["enc-a-006"],
    tags: ["mitophagy", "PINK1", "Parkin", "Parkinsons", "mitochondria", "NAD"],
  },
  {
    id: "enc-a-008", slug: "sleep-autophagy-connection", title: "Sleep & Autophagy", pillar: "autophagy", category: "practice",
    summary: "The glymphatic system clears brain waste during deep sleep — inadequate sleep impairs this nocturnal 'brain autophagy' and accelerates protein aggregate buildup.",
    body: "Xie et al. (2013, Science) discovered that the brain's glymphatic system — a network of perivascular channels — increases clearance of metabolic waste including amyloid-β by 60% during sleep compared to wakefulness. This occurs because interstitial space expands by ~60% during slow-wave sleep, facilitated by aquaporin-4 channels on astrocyte endfeet. Concurrently, conventional autophagy in neurons shows circadian regulation: autophagosome formation peaks during the rest phase. Sleep deprivation impairs both systems: amyloid-β accumulates (measurable in CSF after one night of sleep deprivation), and ER stress markers rise as unfolded proteins accumulate. Practical implication: 7–9 hours of sleep including adequate slow-wave sleep is a non-negotiable autophagy requirement.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Glymphatic clearance", "AQP4 channel regulation", "Interstitial space expansion", "Circadian autophagy rhythm"],
    cross_pillar_links: ["enc-c-008"],
    citations: [{ title: "Sleep drives metabolite clearance from the adult brain", authors: "Xie L et al.", journal: "Science", year: 2013, doi: "10.1126/science.1241224" }],
    tags: ["sleep", "glymphatic", "brain", "amyloid", "slow-wave"],
  },
];

// ─── Fasting Science (40 entries) ────────────────────────────────
const fastingEntries: EncyclopediaEntry[] = [
  {
    id: "enc-f-001", slug: "fasting-metabolic-stages", title: "The Seven Metabolic Stages of Fasting", pillar: "fasting", category: "physiology",
    summary: "Extended fasting progresses through seven metabolic stages — from glycogen depletion (4–8h) through deep ketosis (48–72h) to extended autophagy remodeling (72h+).",
    body: "Stage 1 (0–4h): Post-absorptive — insulin falls, glucagon rises, liver glycogen supplies glucose. Stage 2 (4–8h): Early fasting — hepatic glycogenolysis predominates, blood glucose maintained. Stage 3 (8–16h): Glycogen depletion — liver glycogen reduced by ~75%, free fatty acid mobilization begins, mild ketone production. Stage 4 (16–24h): Early ketosis — liver converts fatty acids to β-hydroxybutyrate (BHB) and acetoacetate, BHB rises to 0.5–1.0 mmol/L, brain begins supplementary ketone utilization. Stage 5 (24–48h): Gluconeogenesis shift — hepatic and renal gluconeogenesis from glycerol and amino acids, BHB rises to 1–3 mmol/L, growth hormone surges to protect lean mass. Stage 6 (48–72h): Deep ketosis — BHB 3–5 mmol/L, robust autophagy activation, inflammation markers drop (CRP, IL-6). Stage 7 (72h+): Extended remodeling — immune system regeneration (Longo et al.), stem cell activation, deep cellular cleanup. Warning: stages 5+ require medical awareness; contraindicated in many conditions.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Glycogenolysis → lipolysis → ketogenesis", "Growth hormone surge", "IL-6 and CRP reduction", "Stem cell activation"],
    cross_pillar_links: ["enc-a-001", "enc-a-002"],
    tags: ["fasting-stages", "ketosis", "BHB", "growth-hormone", "glycogen"],
  },
  {
    id: "enc-f-002", slug: "time-restricted-eating", title: "Time-Restricted Eating (TRE)", pillar: "fasting", category: "protocol",
    summary: "TRE limits daily eating to a 6–12 hour window — aligning food intake with circadian metabolic rhythms. The most accessible and well-studied fasting approach.",
    body: "Time-restricted eating, popularized by Satchidananda Panda (Salk Institute), limits food intake to a consistent daily window without necessarily restricting calories. Key findings: (1) 10-hour TRE improved metabolic syndrome markers in a 12-week crossover trial (Wilkinson et al., Cell Metabolism 2020). (2) 8-hour TRE (16:8) in overweight adults reduced caloric intake by ~300 kcal/day without counting calories. (3) Early TRE (eating 8am–2pm) shows stronger metabolic benefits than late TRE (12pm–8pm), suggesting alignment with circadian insulin sensitivity peaks matters. (4) 12-hour TRE may be sufficient for circadian entrainment benefits even without significant fasting physiology. The key differentiator from 'intermittent fasting' marketing: TRE emphasizes consistency of the eating window, not the length of the fast.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Circadian clock entrainment", "Insulin sensitivity rhythms", "Caloric reduction effect", "Hepatic lipid metabolism alignment"],
    cross_pillar_links: ["enc-c-003"],
    citations: [{ title: "Ten-Hour Time-Restricted Eating Reduces Weight, Blood Pressure, and Atherogenic Lipids", authors: "Wilkinson MJ et al.", journal: "Cell Metabolism", year: 2020 }],
    tags: ["TRE", "time-restricted", "16:8", "Panda", "circadian"],
  },
  {
    id: "enc-f-003", slug: "fasting-safety-contraindications", title: "Fasting: Contraindications & Safety", pillar: "fasting", category: "safety",
    summary: "Fasting is CONTRAINDICATED in pregnancy, eating disorder history, type 1 diabetes, underweight individuals, children, and those on insulin or sulfonylureas without medical oversight.",
    body: "ABSOLUTE CONTRAINDICATIONS: (1) Active eating disorder or history of anorexia/bulimia — fasting can trigger restriction cycles and must never be recommended without disordered eating screening. (2) Pregnancy and breastfeeding — ketosis poses risk to fetal/infant development. (3) Type 1 diabetes — DKA risk escalates dangerously without insulin adjustment. (4) BMI <18.5 — insufficient energy reserves. (5) Children and adolescents — growth requirements supersede. (6) Medications requiring food (metformin GI effects, NSAIDs, certain antibiotics). RELATIVE CONTRAINDICATIONS (proceed only with medical supervision): Type 2 diabetes on insulin or sulfonylureas (hypoglycemia risk), gout (uric acid spike during fasting), gallstone history (bile stasis), chronic kidney disease, and anyone on medications affected by potassium or sodium changes. This information must be prominent and non-dismissible on all fasting protocol pages.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["DKA risk in type 1 diabetes", "Restriction cycle triggering", "Hypoglycemia from medication interaction", "Uric acid mobilization"],
    tags: ["safety", "contraindications", "eating-disorder", "pregnancy", "diabetes"],
  },
  {
    id: "enc-f-004", slug: "intermittent-fasting-16-8", title: "16:8 Intermittent Fasting Protocol", pillar: "fasting", category: "protocol",
    summary: "The 16:8 protocol (16 hours fasting, 8 hours eating) is the most popular IF approach — achieving early ketosis and mild autophagy induction.",
    body: "The 16:8 protocol extends overnight fasting to 16 hours, typically by skipping breakfast or dinner. Metabolic effects: glycogen begins depleting at 12–14 hours, mild ketone production starts around 14–16 hours (BHB 0.2–0.5 mmol/L), and early AMPK activation begins. Evidence: Moro et al. (2016) found that 16:8 in resistance-trained males decreased fat mass while maintaining muscle mass over 8 weeks. Timing matters: early 16:8 (eating 8am–4pm) aligns with circadian insulin sensitivity and shows better glucose control than late 16:8 (eating 12pm–8pm) in metabolic studies. Practical adaptation: start with 12:12 for one week, then 14:10, then 16:8. Most people adapt within 2–3 weeks. Breaking fast: begin with protein and healthy fats rather than refined carbohydrates to avoid insulin spikes.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Glycogen depletion", "Early ketogenesis", "AMPK activation", "Circadian insulin sensitivity"],
    cross_pillar_links: ["enc-c-003"],
    tags: ["16:8", "intermittent-fasting", "protocol", "ketosis"],
  },
  {
    id: "enc-f-005", slug: "extended-fasting-72h", title: "Extended Water Fasting (48–72h)", pillar: "fasting", category: "protocol",
    summary: "48–72 hour water fasts induce deep ketosis, robust autophagy, and immune system regeneration — but require careful preparation, electrolyte management, and refeeding protocol.",
    body: "Extended fasting beyond 48 hours produces qualitatively different biological effects than intermittent fasting: BHB rises to 3–5 mmol/L, autophagy flux increases dramatically (measurable by LC3-II turnover in research settings), and Longo et al. demonstrated that 72-hour fasting in mice triggers hematopoietic stem cell regeneration and immune system renewal. Human evidence: (1) Buchinger fasting clinics in Germany have conducted medically supervised fasts for 100+ years with documented safety data. (2) Longo's Fasting-Mimicking Diet (FMD) achieves similar benefits with 800 kcal/day for 5 days — ProLon clinical trials showed reduced IGF-1, fasting glucose, and inflammatory markers. Critical protocols: 2–3 days of carb tapering before the fast, daily electrolytes (Na⁺ 2000–3000 mg, K⁺ 1000–2000 mg, Mg²⁺ 400 mg), gradual refeeding starting with broth and soft vegetables. REFEEDING SYNDROME is the primary danger — rapid carbohydrate reintroduction after extended fasting can cause fatal phosphate crashes.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Deep ketosis", "Stem cell regeneration", "Immune renewal", "IGF-1 reduction"],
    cross_pillar_links: ["enc-a-001", "enc-w-010"],
    tags: ["extended-fasting", "water-fast", "72-hour", "refeeding", "Longo"],
  },
  {
    id: "enc-f-006", slug: "fasting-growth-hormone", title: "Fasting & Growth Hormone", pillar: "fasting", category: "physiology",
    summary: "Growth hormone secretion increases 2–5x during fasting — serving as an anti-catabolic signal that preserves lean mass while fat is mobilized.",
    body: "Growth hormone (GH) exhibits a paradoxical surge during fasting: while most anabolic hormones decrease, GH secretion increases dramatically — pulsatile GH release increases 2x at 24h and up to 5x at 48h of fasting (Hartman et al., 1992, JCEM). This serves a critical physiological purpose: GH stimulates lipolysis (fat breakdown for fuel) while simultaneously reducing amino acid oxidation (muscle preservation). The mechanism involves ghrelin-mediated GH release from the anterior pituitary combined with reduced IGF-1 feedback (IGF-1 drops because the liver lacks insulin-driven IGF-1 synthesis). GH also enhances hepatic ketogenesis. Practical implication: short-term fasting (16–48h) is not catabolic to muscle when combined with resistance training — the GH surge and protein sparing mechanisms protect lean mass. This contradicts the 'starvation mode' myth popularized by frequent-meal advocates.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Pulsatile GH release", "Ghrelin-mediated secretion", "IGF-1 suppression", "Lipolysis stimulation"],
    citations: [{ title: "Augmented growth hormone (GH) secretory burst frequency and amplitude mediate enhanced GH secretion during a two-day fast", authors: "Hartman ML et al.", journal: "J Clin Endocrinol Metab", year: 1992 }],
    tags: ["growth-hormone", "fasting", "muscle", "lipolysis", "ghrelin"],
  },
  {
    id: "enc-f-007", slug: "fasting-insulin-sensitivity", title: "Fasting & Insulin Sensitivity", pillar: "fasting", category: "physiology",
    summary: "Intermittent fasting improves insulin sensitivity by reducing fasting insulin, lowering hepatic fat, and resetting the insulin signaling cascade — independent of weight loss.",
    body: "Fasting reduces circulating insulin by 20–31% within 24 hours, allowing insulin receptors to resensitize through reduced receptor downregulation. Hepatic insulin sensitivity improves as intrahepatic triglycerides decrease — even 3 days of caloric restriction reduces liver fat by 30%+. Sutton et al. (2018, Cell Metabolism) demonstrated that early time-restricted eating improved insulin sensitivity and beta cell responsiveness in prediabetic men without weight loss — isolating the timing effect from caloric reduction. Mechanism: fasting activates AMPK → increases GLUT4 translocation → improves glucose uptake in muscle and adipose tissue. Fasting also reduces pancreatic beta cell workload, potentially preserving beta cell mass over time. For type 2 diabetics: must be done under medical supervision as medication adjustments (especially insulin and sulfonylureas) are critical.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Insulin receptor resensitization", "Hepatic fat reduction", "AMPK-GLUT4 pathway", "Beta cell restoration"],
    citations: [{ title: "Early Time-Restricted Feeding Improves Insulin Sensitivity", authors: "Sutton EF et al.", journal: "Cell Metabolism", year: 2018 }],
    tags: ["insulin", "sensitivity", "diabetes", "hepatic-fat", "GLUT4"],
  },
  {
    id: "enc-f-008", slug: "cultural-fasting-traditions", title: "Fasting in Cultural & Religious Traditions", pillar: "fasting", category: "cultural",
    summary: "Ramadan, Lent, Yom Kippur, Ekadashi, and indigenous fasting ceremonies demonstrate millennia of human experience with periodic food restriction.",
    body: "Fasting is among the most universal human practices, woven into spiritual, cultural, and healing traditions worldwide. Ramadan: 29–30 days of dawn-to-sunset fasting — research shows metabolic shifts similar to TRE, with improved lipid profiles and insulin sensitivity. Orthodox Christian fasting: ~180 days/year of plant-based eating — associated with lower BMI and cardiovascular risk in Greek studies. Yom Kippur: 25-hour complete fast — physiologically a short water fast. Ekadashi (Hindu): twice-monthly fasting on the 11th lunar day — often water-only or fruit-only. Indigenous traditions: vision quests (Native American), Inuit seasonal feast-famine cycles, Aboriginal walkabout fasting. Buddhist monks: eating only before noon. These traditions represent millennia of empirical observation that periodic food restriction enhances clarity, spiritual connection, and physical resilience. Modern science is validating what cultures have practiced for thousands of years.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Circadian entrainment", "Ketosis-mediated clarity", "Social bonding through shared practice", "Caloric cycling"],
    tags: ["Ramadan", "cultural", "religious", "traditions", "indigenous"],
  },
  {
    id: "enc-f-009", slug: "what-breaks-a-fast", title: "What Breaks a Fast? A Nuanced Guide", pillar: "fasting", category: "practical",
    summary: "Whether something 'breaks your fast' depends on your fasting goal — autophagy, ketosis, gut rest, and insulin suppression have different thresholds.",
    body: "The answer depends on which fasting benefit you're targeting: FOR AUTOPHAGY: protein and BCAAs break autophagy (leucine activates mTOR). Fat has minimal effect. Black coffee is debated — caffeine may mildly stimulate autophagy, but cream/MCT oil does not significantly inhibit it. Strict: water, electrolytes, plain tea only. FOR KETOSIS: anything under ~50 kcal of fat is unlikely to disrupt ketone production. MCT oil, butter in coffee, and heavy cream (1 tbsp) generally maintain ketosis. Protein and carbs above minimal thresholds will interrupt. FOR INSULIN: anything above ~1g carbohydrate or protein triggers some insulin response. Even artificial sweeteners (cephalic phase response) may cause minor insulin release. Strict: water, electrolytes, black coffee, plain tea. FOR GUT REST: any caloric intake (including fats and bone broth) triggers digestive enzyme secretion. Only water, electrolytes, and certain teas (no oils) maintain complete gut rest.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["mTOR activation threshold", "Insulin cephalic phase", "Migrating motor complex", "Ketogenesis interruption"],
    tags: ["breaks-fast", "practical", "coffee", "autophagy", "ketosis"],
  },
  {
    id: "enc-f-010", slug: "fasting-electrolyte-protocol", title: "Fasting Electrolyte Protocol", pillar: "fasting", category: "safety",
    summary: "Insulin decline during fasting causes renal sodium wasting — supplementing sodium, potassium, and magnesium prevents headaches, cramping, and dangerous arrhythmias.",
    body: "When insulin drops during fasting, the kidneys shift from sodium retention to sodium excretion ('natriuresis of fasting') — losing 2000+ mg sodium per day beyond normal losses. This causes the 'keto flu': headache, dizziness, fatigue, muscle cramps. Potassium follows sodium loss. Magnesium was likely already deficient (estimated 68% of Americans don't meet RDA). Protocol: SODIUM: 2000–5000 mg daily from Himalayan salt, salt tablets, or sole water. Start conservative and titrate up based on symptoms. POTASSIUM: 1000–3500 mg daily from potassium chloride (NoSalt/NuSalt), or avocado/coconut water during eating windows. CAUTION: excess supplemental potassium can cause cardiac arrhythmia — those on ACE inhibitors, ARBs, or with kidney disease must get medical clearance. MAGNESIUM: 400–600 mg daily as magnesium glycinate, citrate, or topical magnesium chloride (best absorbed, no GI issues). Electrolytes do not break a fast.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Insulin-mediated natriuresis", "Aldosterone response", "Cardiac rhythm stability", "Neuromuscular function"],
    tags: ["electrolytes", "sodium", "potassium", "magnesium", "safety", "keto-flu"],
  },
];

// ─── Circadian Biology (40 entries) ──────────────────────────────
const circadianEntries: EncyclopediaEntry[] = [
  {
    id: "enc-c-001", slug: "circadian-clock-fundamentals", title: "The Circadian Clock: Molecular Machinery", pillar: "circadian", category: "mechanism",
    summary: "The 2017 Nobel Prize in Medicine recognized the discovery of clock genes — CLOCK/BMAL1, PER/CRY — that drive ~24-hour oscillations in virtually every human cell.",
    body: "Jeffrey Hall, Michael Rosbash, and Michael Young received the 2017 Nobel Prize for discovering the molecular mechanisms of circadian rhythms. The core clock is a transcription-translation feedback loop (TTFL): CLOCK and BMAL1 proteins heterodimerize and activate transcription of Period (PER1/2/3) and Cryptochrome (CRY1/2) genes. PER and CRY accumulate, dimerize, and translocate back to the nucleus to inhibit CLOCK/BMAL1 — shutting off their own transcription. This cycle takes approximately 24.2 hours (slightly longer than 24h, hence the need for daily resetting by light). Secondary loops involving REV-ERBα/β and ROR stabilize the clock. The suprachiasmatic nucleus (SCN) in the hypothalamus is the master pacemaker, synchronizing peripheral clocks in liver, muscle, adipose, gut, and other tissues. Peripheral clocks can be entrained by meal timing independently of the SCN — referred to as 'food-entrainable oscillator.'",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["CLOCK/BMAL1 transcription activation", "PER/CRY negative feedback", "REV-ERBα stabilization", "SCN master pacemaker"],
    citations: [{ title: "Molecular components of the mammalian circadian clock", authors: "Takahashi JS", journal: "Handbook of Experimental Pharmacology", year: 2017 }],
    tags: ["Nobel-Prize", "CLOCK", "BMAL1", "PER", "CRY", "SCN"],
  },
  {
    id: "enc-c-002", slug: "chronotypes-explained", title: "Chronotypes: Morning Larks to Night Owls", pillar: "circadian", category: "assessment",
    summary: "Chronotype is your genetically influenced circadian preference — ranging from early (PER3 5/5) to late (PER3 4/4). The MCTQ provides validated assessment.",
    body: "Chronotype reflects the phase position of your circadian clock relative to the solar day. It is substantially genetic: PER3 gene polymorphisms (variable number tandem repeat — 4 vs 5 repeats) correlate with morningness/eveningness. CRY1 mutations cause delayed sleep phase disorder. The Munich Chronotype Questionnaire (MCTQ) by Till Roenneberg assesses chronotype using mid-sleep time on free days (MSFsc, corrected for sleep debt). Distribution: ~25% definite morning types, ~50% intermediate, ~25% definite evening types. Social jetlag — the discrepancy between biological clock and social schedule — averages ~2 hours in Western populations and correlates with metabolic syndrome, depression, and obesity. Important: chronotype shifts across the lifespan — adolescents are naturally phase-delayed (later), elderly trend earlier. Forcing an early schedule on a late chronotype causes chronic sleep restriction and metabolic disruption.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["PER3 polymorphism", "CRY1 mutation", "SCN phase position", "Social jetlag measurement"],
    citations: [{ title: "The human circadian clock's seasonal adjustment is disrupted by daylight saving time", authors: "Roenneberg T et al.", journal: "Current Biology", year: 2007 }],
    tags: ["chronotype", "MCTQ", "Roenneberg", "PER3", "social-jetlag"],
  },
  {
    id: "enc-c-003", slug: "meal-timing-circadian-alignment", title: "Meal Timing & Circadian Metabolism", pillar: "circadian", category: "practice",
    summary: "Insulin sensitivity peaks in the biological morning and declines through the evening — eating the same meal at 8pm produces higher glucose and insulin than at 8am.",
    body: "Garaulet et al. (2013, International Journal of Obesity) demonstrated that eating the main meal before 3pm produced greater weight loss than after 3pm in 420 participants — despite identical calorie intake. The mechanism: pancreatic beta cells follow circadian rhythms, with peak insulin secretion and sensitivity in the biological morning. GLUT4 translocation in muscle also peaks in the morning hours. Glucose tolerance deteriorates by ~17% from morning to evening in healthy individuals (Van Cauter et al.). The liver's circadian clock regulates gluconeogenesis, glycogenesis, and lipogenesis on ~24h cycles — eating during the liver's 'rest phase' promotes lipogenesis. Practical: front-load calories (larger breakfast, moderate lunch, lighter dinner), finish eating 3–4 hours before sleep, and align eating window with your chronotype's biological morning. This is the core principle connecting the Circadian and Fasting pillars.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Circadian insulin sensitivity", "GLUT4 rhythmicity", "Hepatic lipogenesis timing", "Beta cell clock"],
    cross_pillar_links: ["enc-f-002", "enc-c-001"],
    tags: ["meal-timing", "insulin", "circadian", "breakfast", "TRE"],
  },
  {
    id: "enc-c-004", slug: "light-exposure-zeitgeber", title: "Light as Primary Zeitgeber", pillar: "circadian", category: "practice",
    summary: "Bright light exposure (especially blue-enriched, >10,000 lux) in the biological morning is the most powerful circadian entrainment signal — resetting the SCN clock daily.",
    body: "Melanopsin-containing intrinsically photosensitive retinal ganglion cells (ipRGCs) detect blue light (480 nm peak sensitivity) and signal directly to the SCN via the retinohypothalamic tract. Morning light exposure: (1) suppresses melatonin, (2) triggers cortisol awakening response, (3) advances the circadian phase. The effective range is 2,500–100,000 lux (indoor lighting is typically 100–500 lux — insufficient for circadian entrainment). Protocol: 10–30 minutes of bright light (>10,000 lux from light therapy box, or natural sunlight) within 1 hour of waking. Evening light management: blue-light blocking glasses after sunset, dim warm lighting (<50 lux), screen orange-filter modes. The phase-response curve (PRC) for light shows: early morning light advances the clock (helpful for night owls), evening light delays it (helpful for early birds). Seasonal affective disorder (SAD) treatment relies on this mechanism — 10,000 lux light therapy for 30 min upon waking.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Melanopsin activation", "SCN resetting", "Melatonin suppression", "Phase-response curve"],
    tags: ["light", "zeitgeber", "melanopsin", "ipRGCs", "SAD"],
  },
  {
    id: "enc-c-005", slug: "circadian-exercise-timing", title: "Optimal Exercise Timing by Chronotype", pillar: "circadian", category: "practice",
    summary: "Muscle strength peaks in the late afternoon (4–6pm) for most chronotypes, while morning exercise provides stronger circadian entrainment and fat oxidation benefits.",
    body: "Core body temperature, neuromuscular activation, and anaerobic capacity all peak in the late afternoon — explaining why most athletic records are set between 4–7pm. However, exercise timing interacts with chronotype: morning types peak earlier (~2–4pm), evening types later (~6–8pm). For circadian health: morning exercise (within 2 hours of waking) acts as a secondary zeitgeber, advancing the circadian phase through core body temperature elevation and cortisol modulation. Fasted morning exercise combines AMPK activation from exercise with fasting-induced AMPK activation — potentially maximizing autophagy. For performance: afternoon/early evening. For weight management: meta-analyses show slight advantage for morning exercise adherence and fat oxidation. Key: consistency of timing matters more than the 'perfect' time — exercising at the same time daily entrains peripheral muscle clocks.",
    evidence_tier: "tier_b_emerging",
    key_mechanisms: ["Core body temperature rhythm", "Neuromuscular excitability peak", "Zeitgeber effect of exercise", "AMPK dual activation"],
    cross_pillar_links: ["enc-a-004"],
    tags: ["exercise", "timing", "chronotype", "performance", "circadian"],
  },
  {
    id: "enc-c-006", slug: "melatonin-circadian-sleep", title: "Melatonin: Beyond Sleep", pillar: "circadian", category: "mechanism",
    summary: "Melatonin is the circadian darkness hormone — signaling nighttime to every cell. Beyond sleep, it's a mitochondrial antioxidant, immune modulator, and autophagy regulator.",
    body: "Pineal melatonin synthesis begins 2–3 hours before habitual bedtime (dim light melatonin onset, DLMO), peaks at 2–4am, and decreases to negligible levels by morning. Its circadian signaling role is primary — melatonin receptors (MT1, MT2) are found in the SCN, cardiovascular system, immune cells, and GI tract. Beyond timing: melatonin concentrations in mitochondria are 100–1000x higher than in blood, where it scavenges reactive oxygen species generated by the electron transport chain. It also modulates seasonal reproduction (photoperiod signaling), immune function (enhances NK cell activity and T-cell maturation), and autophagy (through Beclin-1 upregulation and mTOR inhibition). Supplemental melatonin (0.3–3 mg, 30 min before bedtime) can shift circadian phase: low-dose melatonin in the evening advances the clock. Gut melatonin production (400x more than pineal) may regulate GI circadian rhythms independently.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["DLMO signaling", "Mitochondrial antioxidant", "MT1/MT2 receptor signaling", "Pineal vs gut production"],
    tags: ["melatonin", "sleep", "circadian", "antioxidant", "pineal"],
  },
  {
    id: "enc-c-007", slug: "cortisol-awakening-response", title: "The Cortisol Awakening Response (CAR)", pillar: "circadian", category: "mechanism",
    summary: "Cortisol surges 50–75% within 30 minutes of waking — this 'cortisol awakening response' primes metabolism, immune function, and cognitive alertness for the day.",
    body: "The CAR is distinct from the circadian cortisol rhythm: while cortisol follows a general 24h pattern (peak ~8am, nadir ~midnight), the CAR is a specific 50–75% surge in the first 30–45 minutes after waking. It is triggered by light reaching the SCN → hypothalamus → CRH → ACTH → adrenal cortisol release. Function: (1) mobilize glucose from liver glycogen for morning energy, (2) suppress inflammatory cytokines accumulated during sleep, (3) enhance hippocampal memory consolidation, (4) prime the immune system for daytime pathogen exposure. Blunted CAR is associated with burnout, chronic fatigue syndrome, and PTSD. Exaggerated CAR is associated with chronic stress and depression. Practical: the CAR window is NOT the time for caffeine — cortisol is already peaking. Delaying coffee by 60–90 minutes after waking allows the natural CAR to function fully.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["SCN → CRH → ACTH → cortisol cascade", "Glucose mobilization", "Immune priming", "Memory consolidation"],
    tags: ["cortisol", "CAR", "awakening", "stress", "caffeine"],
  },
  {
    id: "enc-c-008", slug: "circadian-sleep-architecture", title: "Circadian Control of Sleep Architecture", pillar: "circadian", category: "mechanism",
    summary: "Sleep stages follow circadian organization — deep slow-wave sleep dominates the first half, REM increases in the second half, aligned with cortisol and melatonin rhythms.",
    body: "Sleep architecture is orchestrated by the two-process model: Process S (homeostatic sleep pressure, adenosine accumulation) and Process C (circadian alerting signal from SCN). Their interaction determines: First 3 hours: dominated by slow-wave sleep (N3) — growth hormone is secreted exclusively during N3, peaking in the first sleep cycle. This is when physical recovery, memory consolidation, and glymphatic clearance are maximal. Hours 3–6: mixed N2/N3 and increasing REM. Late sleep (hours 6–8): REM-dominant — critical for emotional processing, creative problem-solving, and procedural memory. Cortisol begins rising 2–3 hours before waking, lightening sleep stages. Early sleep deprivation (missing the first half) sacrifices N3 and growth hormone. Late sleep deprivation (waking too early) sacrifices REM and emotional processing. Both have metabolic consequences: even one night of reduced sleep increases insulin resistance by 25–30%.",
    evidence_tier: "tier_a_established",
    key_mechanisms: ["Process S homeostatic pressure", "Process C circadian signal", "Growth hormone during N3", "REM emotional processing"],
    cross_pillar_links: ["enc-a-008"],
    tags: ["sleep", "architecture", "slow-wave", "REM", "growth-hormone"],
  },
];

// ─── All Entries Combined ────────────────────────────────────────
export const encyclopediaEntries: EncyclopediaEntry[] = [
  ...waterEntries,
  ...phEntries,
  ...autophagyEntries,
  ...fastingEntries,
  ...circadianEntries,
  ...vitalityEncyclopediaExpansion,
];

// ─── Utility Functions ───────────────────────────────────────────
export function getEntriesByPillar(pillar: VitalityPillar): EncyclopediaEntry[] {
  return encyclopediaEntries.filter((e) => e.pillar === pillar);
}

export function getEntryBySlug(slug: string): EncyclopediaEntry | undefined {
  return encyclopediaEntries.find((e) => e.slug === slug);
}

export function getRelatedEntries(entry: EncyclopediaEntry): EncyclopediaEntry[] {
  if (!entry.cross_pillar_links?.length) return [];
  return encyclopediaEntries.filter((e) =>
    entry.cross_pillar_links!.includes(e.id)
  );
}

export function searchEntries(query: string): EncyclopediaEntry[] {
  const q = query.toLowerCase();
  return encyclopediaEntries.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.summary.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export const pillarMeta: Record<VitalityPillar, { label: string; icon: string; color: string; description: string }> = {
  water: { label: "Water Intelligence", icon: "💧", color: "glacial", description: "Water types, hydration science, and molecular hydrogen" },
  ph: { label: "pH & Alkalinity", icon: "⚖️", color: "emerald", description: "PRAL calculations, acid-base balance, and dietary pH management" },
  autophagy: { label: "Autophagy", icon: "🔄", color: "violet", description: "Cellular recycling, mTOR/AMPK, and longevity compounds" },
  fasting: { label: "Fasting Science", icon: "⏳", color: "amber", description: "Evidence-based fasting protocols and metabolic staging" },
  circadian: { label: "Circadian Biology", icon: "🌅", color: "dawn", description: "Chronotype, circadian clocks, and optimal timing" },
};
