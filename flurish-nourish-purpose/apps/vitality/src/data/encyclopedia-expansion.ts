import type { EvidenceTier } from "@fnp/types";

type VitalityPillar = "water" | "ph" | "autophagy" | "fasting" | "circadian";

interface EncyclopediaExpansionEntry {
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
  tags: string[];
}

interface ExpansionProfile {
  slug: string;
  title: string;
  overview: string;
  mechanisms: string[];
  protocol: string;
  caution: string;
  evidence_tier: EvidenceTier;
  tags: string[];
  cross_pillar_links?: string[];
  related_compounds?: string[];
}

const pillarCodes: Record<VitalityPillar, string> = {
  water: "w",
  ph: "p",
  autophagy: "a",
  fasting: "f",
  circadian: "c",
};

const pillarStarts: Record<VitalityPillar, number> = {
  water: 11,
  ph: 9,
  autophagy: 9,
  fasting: 11,
  circadian: 9,
};

const aspectDefinitions = [
  {
    key: "fundamentals",
    titleSuffix: "Fundamentals",
    category: "mechanism",
    tags: ["fundamentals", "mechanism"],
    summary: (profile: ExpansionProfile) =>
      `${profile.overview} This entry frames the core physiology, decision points, and why the topic matters in daily practice.`,
    body: (profile: ExpansionProfile) =>
      `${profile.overview} The recurring mechanisms are ${profile.mechanisms.join(", ")}. In practical terms, this topic becomes useful when it is treated as a controllable lever rather than a binary rule. ${profile.protocol} ${profile.caution}`,
  },
  {
    key: "biomarkers",
    titleSuffix: "Biomarkers & Feedback",
    category: "assessment",
    tags: ["assessment", "biomarkers"],
    summary: (profile: ExpansionProfile) =>
      `Track ${profile.title.toLowerCase()} with repeatable feedback loops instead of one-off snapshots. Trend, context, and recovery matter more than isolated numbers.`,
    body: (profile: ExpansionProfile) =>
      `${profile.overview} The useful question is not whether a single measurement looks perfect, but whether the pattern fits the broader context. Anchor interpretation to ${profile.mechanisms.join(", ")}, then verify with repeated observations across sleep, meals, training, stress, and symptoms. ${profile.protocol} ${profile.caution}`,
  },
  {
    key: "protocol",
    titleSuffix: "Practical Protocol",
    category: "practice",
    tags: ["protocol", "practice"],
    summary: (profile: ExpansionProfile) =>
      `Apply ${profile.title.toLowerCase()} progressively: change one major input, observe the response window, and keep the system stable long enough to learn from it.`,
    body: (profile: ExpansionProfile) =>
      `${profile.overview} A workable protocol starts with a stable baseline, then introduces one major change at a time so the response is interpretable. The operating logic is built around ${profile.mechanisms.join(", ")}. ${profile.protocol} ${profile.caution}`,
  },
  {
    key: "risks",
    titleSuffix: "Risks & Common Errors",
    category: "safety",
    tags: ["risks", "safety"],
    summary: (profile: ExpansionProfile) =>
      `Most problems with ${profile.title.toLowerCase()} come from overcorrection, ignoring context, or chasing a metric long after it stopped being informative.`,
    body: (profile: ExpansionProfile) =>
      `${profile.overview} The main failure mode is treating a dynamic system as if it should behave the same way in every environment. Keep the relevant mechanisms in view: ${profile.mechanisms.join(", ")}. ${profile.caution} ${profile.protocol}`,
  },
] as const;

const profilesByPillar: Record<VitalityPillar, ExpansionProfile[]> = {
  water: [
    {
      slug: "hydration-status",
      title: "Hydration Status",
      overview: "Hydration status is a moving balance between intake, losses, hormones, and mineral availability rather than a fixed liters-per-day target.",
      mechanisms: ["plasma osmolality", "vasopressin signaling", "renal concentrating capacity"],
      protocol: "Use body size, climate, training load, sodium intake, and urine trends to set fluid targets instead of copying generic hydration advice.",
      caution: "Large water intakes without sodium replacement can worsen fatigue, headaches, and dilutional symptoms.",
      evidence_tier: "tier_a_established",
      tags: ["hydration", "osmolality", "vasopressin"],
      cross_pillar_links: ["enc-c-007", "enc-f-010"],
    },
    {
      slug: "sodium-water-coupling",
      title: "Sodium-Water Coupling",
      overview: "Water follows sodium across compartments, so sodium intake is one of the strongest determinants of blood volume, exercise tolerance, and orthostatic resilience.",
      mechanisms: ["extracellular osmotic balance", "aldosterone regulation", "blood volume maintenance"],
      protocol: "Raise sodium deliberately during fasting, heavy sweating, sauna exposure, low-carb transitions, and long-duration exercise.",
      caution: "Sodium strategies must account for blood pressure, kidney disease, and medications that alter renal handling.",
      evidence_tier: "tier_a_established",
      tags: ["sodium", "electrolytes", "blood-volume"],
      cross_pillar_links: ["enc-f-010", "enc-w-008"],
    },
    {
      slug: "exercise-rehydration",
      title: "Exercise Rehydration",
      overview: "Effective rehydration after training depends on replacing both fluid and the minerals lost in sweat, with timing adjusted to session length and environmental stress.",
      mechanisms: ["sweat sodium losses", "glycogen-associated water", "gastric emptying"],
      protocol: "Match the aggressiveness of rehydration to session duration, sweat rate, and whether another session follows later in the day.",
      caution: "Replacing only plain water after high-sweat sessions can delay recovery and increase cramping risk.",
      evidence_tier: "tier_a_established",
      tags: ["exercise", "rehydration", "sweat"],
      cross_pillar_links: ["enc-c-005"],
    },
    {
      slug: "heat-adaptation",
      title: "Heat Adaptation",
      overview: "Heat exposure changes sweat rate, plasma volume, and perceived exertion, which means hydration strategies should evolve as acclimation improves.",
      mechanisms: ["plasma volume expansion", "sweat gland efficiency", "thermoregulation"],
      protocol: "Increase fluid and sodium support early in a heat block, then refine once sweat response and tolerance stabilize.",
      caution: "Heat adaptation improves capacity, but it does not remove the need to monitor dizziness, heart rate drift, or overnight dehydration.",
      evidence_tier: "tier_b_emerging",
      tags: ["heat", "acclimation", "thermoregulation"],
      cross_pillar_links: ["enc-c-005"],
    },
    {
      slug: "water-filtration-standards",
      title: "Water Filtration Standards",
      overview: "Filtration quality is best judged by contaminant reduction standards and source testing, not marketing language about purity or structure.",
      mechanisms: ["membrane selectivity", "carbon adsorption", "contaminant-specific removal"],
      protocol: "Choose filtration based on the local water report and the contaminants most likely in the actual supply you drink.",
      caution: "A high-end filter that is not matched to the local contaminant profile can still underperform where it matters.",
      evidence_tier: "tier_a_established",
      tags: ["filtration", "water-quality", "testing"],
    },
    {
      slug: "microplastics-drinking-water",
      title: "Microplastics in Drinking Water",
      overview: "Microplastics are now detectable across bottled water, municipal systems, and food packaging pathways, but exposure reduction remains more practical than complete avoidance.",
      mechanisms: ["particle ingestion", "bottling-related contamination", "surface adsorption"],
      protocol: "Reduce exposure with glass or steel storage, matched filtration, and less reliance on single-use plastic beverages.",
      caution: "The evidence is still developing, so response should focus on risk reduction rather than exaggerated detox claims.",
      evidence_tier: "tier_b_emerging",
      tags: ["microplastics", "contaminants", "bottled-water"],
    },
    {
      slug: "mineral-density-water",
      title: "Mineral Density in Water",
      overview: "Water can be a meaningful mineral delivery route when calcium, magnesium, bicarbonate, and trace elements are present in useful concentrations.",
      mechanisms: ["mineral bioavailability", "bicarbonate buffering", "electrolyte support"],
      protocol: "Compare labels by actual milligrams per liter and use mineral density strategically when diet or fasting increases mineral demand.",
      caution: "Total dissolved solids alone do not prove quality; the specific mineral pattern matters.",
      evidence_tier: "tier_a_established",
      tags: ["minerals", "magnesium", "calcium", "bicarbonate"],
      cross_pillar_links: ["enc-p-005"],
    },
    {
      slug: "lymphatic-fluid-movement",
      title: "Lymphatic Fluid Movement",
      overview: "Lymph flow depends more on movement, respiration, and tissue pressure changes than on simply drinking more water.",
      mechanisms: ["skeletal muscle pump", "diaphragmatic pressure shifts", "interstitial fluid return"],
      protocol: "Pair hydration work with walking, nasal breathing, positional changes, and recovery sessions that keep fluid moving through tissue beds.",
      caution: "Edema, persistent swelling, or one-sided fluid issues require medical assessment rather than generic hydration advice.",
      evidence_tier: "tier_b_emerging",
      tags: ["lymph", "movement", "interstitial-fluid"],
      cross_pillar_links: ["enc-c-005"],
    },
  ],
  ph: [
    {
      slug: "net-endogenous-acid-production",
      title: "Net Endogenous Acid Production",
      overview: "Net endogenous acid production estimates the acid load created by metabolism after the body finishes processing a meal, making it more useful than food pH alone.",
      mechanisms: ["sulfur amino acid metabolism", "organic anion metabolism", "renal acid excretion"],
      protocol: "Use acid-load tools to compare whole meal patterns across days rather than interpreting single foods out of context.",
      caution: "Acid load can be moderated without turning eating into a rigid purity system.",
      evidence_tier: "tier_a_established",
      tags: ["NEAP", "acid-load", "meal-patterns"],
      cross_pillar_links: ["enc-p-001"],
    },
    {
      slug: "urinary-citrate",
      title: "Urinary Citrate",
      overview: "Urinary citrate is a practical marker of alkali status because citrate excretion usually rises when dietary base load improves and stone risk decreases.",
      mechanisms: ["citrate handling in proximal tubule", "alkali reserve", "calcium binding in urine"],
      protocol: "Consider urinary citrate alongside urine pH, hydration, and stone history when evaluating acid-base patterns.",
      caution: "Low urinary citrate can reflect multiple pressures at once, including dehydration and high acid load.",
      evidence_tier: "tier_a_established",
      tags: ["citrate", "kidney-stones", "urine-testing"],
      cross_pillar_links: ["enc-p-003"],
    },
    {
      slug: "potassium-bicarbonate",
      title: "Potassium Bicarbonate",
      overview: "Potassium bicarbonate is a direct alkali donor that can reduce net acid load and support muscle and bone under high-acid dietary conditions.",
      mechanisms: ["bicarbonate generation", "potassium repletion", "renal buffering support"],
      protocol: "Use food-first potassium strategies when possible, then reserve supplements for well-defined contexts with clinical awareness.",
      caution: "Supplemental potassium is not casual; kidney disease and certain medications materially change the safety picture.",
      evidence_tier: "tier_b_emerging",
      tags: ["potassium", "bicarbonate", "alkali"],
      cross_pillar_links: ["enc-p-005", "enc-f-010"],
    },
    {
      slug: "sulfur-amino-acids",
      title: "Sulfur Amino Acids",
      overview: "Methionine and cysteine are nutritionally essential, but high intake without sufficient mineral-rich plant foods can raise the acid burden handled by the kidneys.",
      mechanisms: ["sulfuric acid generation", "renal sulfate handling", "buffer consumption"],
      protocol: "Balance high-protein phases with vegetables, legumes, and alkali-rich side dishes instead of assuming protein quality solves the whole equation.",
      caution: "The goal is acid-load balance, not avoidance of essential amino acids.",
      evidence_tier: "tier_a_established",
      tags: ["methionine", "cysteine", "protein"],
    },
    {
      slug: "dietary-phosphate-load",
      title: "Dietary Phosphate Load",
      overview: "Phosphate load rises sharply with processed foods and cola intake, and it influences both PRAL scores and renal handling of acid.",
      mechanisms: ["phosphate buffering", "renal phosphorus excretion", "processed food additives"],
      protocol: "Differentiate naturally phosphorus-rich whole foods from highly absorbable phosphate additives in processed products.",
      caution: "Renal stress and mineral imbalance become more relevant when phosphate additives are habitual and hydration is poor.",
      evidence_tier: "tier_a_established",
      tags: ["phosphate", "additives", "PRAL"],
      cross_pillar_links: ["enc-p-001"],
    },
    {
      slug: "kidney-stone-ph-context",
      title: "Kidney Stone pH Context",
      overview: "Urine pH matters in kidney stone risk, but the relevant interpretation changes with stone type, citrate status, hydration, sodium intake, and calcium handling.",
      mechanisms: ["urine supersaturation", "citrate binding", "calcium and oxalate balance"],
      protocol: "Interpret urine pH together with stone history and lab context rather than chasing highly alkaline urine for everyone.",
      caution: "Different stone chemistries respond differently; generic alkaline advice can miss the actual problem.",
      evidence_tier: "tier_a_established",
      tags: ["kidney-stones", "urine-pH", "citrate"],
      cross_pillar_links: ["enc-p-003"],
    },
    {
      slug: "alkaline-reserve-capacity",
      title: "Alkaline Reserve Capacity",
      overview: "The body carries multiple layers of alkali reserve, but those reserves are finite and work best when diet, respiration, and renal function are aligned.",
      mechanisms: ["bicarbonate buffering", "bone mineral reserve", "renal adaptation"],
      protocol: "Think in terms of buffering capacity over time, especially during stress, hard training blocks, or very high protein intake.",
      caution: "A normal blood pH does not mean the underlying buffering workload is low.",
      evidence_tier: "tier_b_emerging",
      tags: ["buffering", "bicarbonate", "reserve"],
    },
    {
      slug: "respiratory-renal-compensation",
      title: "Respiratory-Renal Compensation",
      overview: "Acid-base balance is jointly regulated by breathing and kidney function, so diet is only one input into the overall system.",
      mechanisms: ["carbon dioxide retention or clearance", "bicarbonate reabsorption", "compensatory pH control"],
      protocol: "Account for breathing patterns, altitude, training state, and kidney health before over-attributing acid-base shifts to food alone.",
      caution: "A dietary framework should not override clear respiratory or renal causes of acid-base disruption.",
      evidence_tier: "tier_a_established",
      tags: ["respiration", "kidney", "compensation"],
      cross_pillar_links: ["enc-p-002", "enc-c-004"],
    },
  ],
  autophagy: [
    {
      slug: "lysosomal-health",
      title: "Lysosomal Health",
      overview: "Autophagy only finishes well when lysosomes are acidic, enzyme-rich, and able to fuse efficiently with incoming cargo.",
      mechanisms: ["lysosomal acidification", "hydrolase activity", "autophagosome fusion"],
      protocol: "Evaluate stressors that impair the cleanup endpoint, not just interventions that start autophagosome formation.",
      caution: "Stimulating autophagy upstream is less useful when the degradation machinery is sluggish downstream.",
      evidence_tier: "tier_a_established",
      tags: ["lysosome", "acidification", "autophagic-flux"],
      cross_pillar_links: ["enc-a-001"],
    },
    {
      slug: "tfeb-signaling",
      title: "TFEB Signaling",
      overview: "TFEB is a transcriptional control node that expands lysosomal capacity and supports longer-term cleanup adaptation under stress or nutrient scarcity.",
      mechanisms: ["lysosomal biogenesis", "nuclear TFEB translocation", "stress adaptation"],
      protocol: "Treat TFEB-supportive practices as capacity building rather than a shortcut to instant cleanup.",
      caution: "More signaling is not automatically better if recovery, protein intake, and sleep are chronically poor.",
      evidence_tier: "tier_b_emerging",
      tags: ["TFEB", "lysosomal-biogenesis", "stress-response"],
      related_compounds: ["trehalose", "spermidine"],
    },
    {
      slug: "chaperone-mediated-autophagy",
      title: "Chaperone-Mediated Autophagy",
      overview: "Chaperone-mediated autophagy selectively escorts damaged soluble proteins to lysosomes, adding precision to the broader bulk-cleanup story.",
      mechanisms: ["Hsc70 substrate recognition", "LAMP-2A transport", "selective protein turnover"],
      protocol: "Consider selective cleanup pathways when the problem is protein quality control rather than bulk organelle damage.",
      caution: "Aging and metabolic disease can reduce pathway efficiency even when overall autophagy markers appear unchanged.",
      evidence_tier: "tier_b_emerging",
      tags: ["CMA", "LAMP-2A", "protein-quality"],
    },
    {
      slug: "endoplasmic-reticulum-stress",
      title: "Endoplasmic Reticulum Stress",
      overview: "Endoplasmic reticulum stress can trigger autophagy as a rescue mechanism when misfolded proteins accumulate faster than the cell can process them.",
      mechanisms: ["unfolded protein response", "protein folding pressure", "stress signaling"],
      protocol: "Reduce recurring overload from sleep loss, hypercaloric intake, alcohol excess, and chronic inflammatory pressure while using fasting judiciously.",
      caution: "Autophagy is compensatory here; it does not erase the need to remove the upstream stressor.",
      evidence_tier: "tier_a_established",
      tags: ["ER-stress", "UPR", "misfolded-proteins"],
      cross_pillar_links: ["enc-a-008"],
    },
    {
      slug: "protein-aggregate-clearance",
      title: "Protein Aggregate Clearance",
      overview: "Autophagy helps remove protein aggregates that are too large for the proteasome, making it central to resilience against neurodegenerative load.",
      mechanisms: ["aggregate sequestration", "p62 signaling", "lysosomal degradation"],
      protocol: "Support aggregate clearance with sleep, exercise, protein turnover, and sufficient recovery rather than relying on supplements alone.",
      caution: "Late-stage disease biology is more complex than simply 'turning on' cleanup pathways.",
      evidence_tier: "tier_a_established",
      tags: ["aggregates", "p62", "neurodegeneration"],
      cross_pillar_links: ["enc-a-006", "enc-a-008"],
    },
    {
      slug: "caloric-restriction-mimetics",
      title: "Caloric Restriction Mimetics",
      overview: "Caloric restriction mimetics aim to recreate parts of the fasting signal without a full fast, usually through AMPK, sirtuin, or lysosomal pathways.",
      mechanisms: ["AMPK activation", "sirtuin signaling", "nutrient-sensing modulation"],
      protocol: "Use compounds only as supports to a coherent program of sleep, training, meal timing, and recovery.",
      caution: "Stacking multiple mimetics can create a high-stress environment without obvious short-term warning signs.",
      evidence_tier: "tier_b_emerging",
      tags: ["mimetics", "AMPK", "sirtuins"],
      related_compounds: ["resveratrol", "berberine", "spermidine", "EGCG"],
      cross_pillar_links: ["enc-f-002"],
    },
    {
      slug: "circadian-autophagy-rhythm",
      title: "Circadian Autophagy Rhythm",
      overview: "Autophagy is not flat across the day; clock timing influences when cleanup programs rise, especially in liver, gut, and brain tissue.",
      mechanisms: ["clock gene control", "feeding-fasting rhythm", "rest-phase cleanup bias"],
      protocol: "Keep meal timing, light timing, and sleep timing stable enough for cleanup windows to recur predictably.",
      caution: "Irregular schedules can flatten a pathway even when fasting hours look adequate on paper.",
      evidence_tier: "tier_b_emerging",
      tags: ["circadian", "timing", "autophagy-rhythm"],
      cross_pillar_links: ["enc-c-001", "enc-c-008"],
    },
    {
      slug: "immune-cell-autophagy",
      title: "Immune Cell Autophagy",
      overview: "Immune cells rely on autophagy for pathogen handling, antigen presentation, inflammatory tone, and stress adaptation.",
      mechanisms: ["pathogen clearance", "inflammasome regulation", "immune cell renewal"],
      protocol: "Interpret immune benefits of fasting or recovery practices through the lens of total stress load, infection risk, and refeeding quality.",
      caution: "Aggressive fasting while already under-recovered can impair resilience rather than improve it.",
      evidence_tier: "tier_b_emerging",
      tags: ["immune", "inflammation", "cell-renewal"],
      cross_pillar_links: ["enc-f-005"],
    },
  ],
  fasting: [
    {
      slug: "fasting-adaptation-curve",
      title: "Fasting Adaptation Curve",
      overview: "Most people experience a repeatable adaptation curve as the nervous system, liver, and appetite signals learn to tolerate longer fasting windows.",
      mechanisms: ["fuel switching", "ghrelin entrainment", "sympathetic adaptation"],
      protocol: "Lengthen fasting windows progressively and hold each stage long enough for symptoms and performance to stabilize.",
      caution: "A difficult first week does not prove the method is wrong, but persistent dysfunction means the setup needs revision.",
      evidence_tier: "tier_a_established",
      tags: ["adaptation", "ghrelin", "fuel-switching"],
      cross_pillar_links: ["enc-f-002", "enc-f-004"],
    },
    {
      slug: "refeeding-strategy",
      title: "Refeeding Strategy",
      overview: "The quality of refeeding determines whether a fast ends as a useful recovery signal or a chaotic rebound event.",
      mechanisms: ["electrolyte redistribution", "insulin reintroduction", "digestive reactivation"],
      protocol: "Break longer fasts with modest portions, hydration, minerals, and foods that are easy to digest before returning to larger meals.",
      caution: "The longer the fast, the less room there is for impulsive refeeding decisions.",
      evidence_tier: "tier_a_established",
      tags: ["refeeding", "insulin", "electrolytes"],
      cross_pillar_links: ["enc-f-005", "enc-w-010"],
    },
    {
      slug: "women-hormonal-context",
      title: "Women, Fasting, and Hormonal Context",
      overview: "Fasting responses in women can vary substantially with energy availability, training status, sleep debt, cycle phase, and total life stress.",
      mechanisms: ["hypothalamic signaling", "energy availability", "cortisol-reproductive interplay"],
      protocol: "Use fasting more flexibly when training volume is high, recovery is poor, or cycle-related symptoms indicate poor tolerance.",
      caution: "Rigid fasting rules can backfire in the presence of low energy availability or existing hormonal disruption.",
      evidence_tier: "tier_b_emerging",
      tags: ["women", "cycle", "energy-availability"],
    },
    {
      slug: "resistance-training-while-fasting",
      title: "Resistance Training While Fasting",
      overview: "Resistance training during a fast can work well when session timing, intensity, and refeed structure are matched to the actual goal.",
      mechanisms: ["glycogen availability", "catecholamine support", "post-training refeed signaling"],
      protocol: "Keep fasted lifting sessions shorter and cleaner when performance matters, then use the eating window to restore protein and carbohydrate strategically.",
      caution: "High-volume lifting plus aggressive fasting plus poor sleep is usually a recovery problem waiting to surface.",
      evidence_tier: "tier_b_emerging",
      tags: ["resistance-training", "fasted-training", "recovery"],
      cross_pillar_links: ["enc-c-005", "enc-f-006"],
    },
    {
      slug: "glucose-variability-during-fasts",
      title: "Glucose Variability During Fasts",
      overview: "Glucose behavior during fasting is shaped by liver output, stress hormones, sleep quality, and insulin sensitivity rather than by fasting duration alone.",
      mechanisms: ["hepatic glucose output", "cortisol response", "counter-regulatory hormones"],
      protocol: "Interpret unexpected glucose readings in light of sleep, stress, caffeine, and workout timing before assuming the fast failed.",
      caution: "Continuous glucose monitors can be useful, but they still need context to avoid false narratives.",
      evidence_tier: "tier_a_established",
      tags: ["glucose", "CGM", "counter-regulation"],
      cross_pillar_links: ["enc-c-007"],
    },
    {
      slug: "hunger-hormone-dynamics",
      title: "Hunger Hormone Dynamics",
      overview: "Hunger comes in waves because ghrelin, dopamine expectation, meal timing memory, and stress all shape appetite pulses across the day.",
      mechanisms: ["ghrelin pulsatility", "dopamine anticipation", "habit entrainment"],
      protocol: "Use consistent timing, caffeine discipline, and movement breaks to ride appetite waves instead of reacting to each one as an emergency.",
      caution: "Severe persistent hunger usually means something in the broader setup is off, not that willpower is too weak.",
      evidence_tier: "tier_a_established",
      tags: ["ghrelin", "hunger", "appetite"],
      cross_pillar_links: ["enc-f-002"],
    },
    {
      slug: "fasted-cognition",
      title: "Fasted Cognition",
      overview: "Some people think more clearly in a fasted state because catecholamines rise and meal-related dips disappear, but the effect is highly context dependent.",
      mechanisms: ["catecholamine tone", "ketone availability", "stable post-absorptive alertness"],
      protocol: "Use fasted work blocks for focused cognition only if sleep, hydration, and overall energy availability are solid.",
      caution: "If focus is worse, it may reflect under-recovery, dehydration, or an overly aggressive fasting window.",
      evidence_tier: "tier_b_emerging",
      tags: ["cognition", "focus", "ketones"],
      cross_pillar_links: ["enc-c-004", "enc-c-007"],
    },
    {
      slug: "travel-and-fasting-timing",
      title: "Travel, Jet Lag, and Fasting Timing",
      overview: "Fasting can sometimes reduce travel friction by simplifying meal timing during circadian disruption, but it should support re-entrainment rather than become another stressor.",
      mechanisms: ["meal-timing entrainment", "digestive load reduction", "circadian resetting"],
      protocol: "Use short strategic fasts around travel when they make the destination schedule easier to adopt.",
      caution: "Long flights, dehydration, alcohol, and sleep loss already raise strain; do not layer extreme fasting on top.",
      evidence_tier: "tier_b_emerging",
      tags: ["travel", "jet-lag", "meal-timing"],
      cross_pillar_links: ["enc-c-002", "enc-c-004"],
    },
  ],
  circadian: [
    {
      slug: "core-body-temperature-rhythm",
      title: "Core Body Temperature Rhythm",
      overview: "Core body temperature rises and falls on a circadian curve that influences alertness, exercise performance, and sleep onset pressure.",
      mechanisms: ["thermoregulatory rhythm", "sleep onset cooling", "afternoon performance peak"],
      protocol: "Use light, exercise timing, meal timing, and evening cooling cues to reinforce the natural temperature arc.",
      caution: "Late hard training or hot environments can push the temperature curve in the wrong direction for sleep.",
      evidence_tier: "tier_a_established",
      tags: ["temperature", "sleep-onset", "performance"],
      cross_pillar_links: ["enc-c-005", "enc-c-008"],
    },
    {
      slug: "social-jetlag-recovery",
      title: "Social Jetlag Recovery",
      overview: "Social jetlag accumulates when weekday and weekend schedules drift apart enough to force repeated circadian realignment.",
      mechanisms: ["phase shifting", "sleep debt compensation", "clock misalignment"],
      protocol: "Recover by stabilizing wake time first, then correcting light exposure, caffeine timing, and meal timing before chasing supplements.",
      caution: "Weekend recovery strategies that move sleep even later often prolong the same problem they were meant to fix.",
      evidence_tier: "tier_a_established",
      tags: ["social-jetlag", "wake-time", "schedule"],
      cross_pillar_links: ["enc-c-002"],
    },
    {
      slug: "shift-work-damage-control",
      title: "Shift Work Damage Control",
      overview: "Shift work disrupts light timing, meal timing, and sleep architecture at the same time, so mitigation needs to address all three.",
      mechanisms: ["light mistiming", "melatonin disruption", "meal-phase conflict"],
      protocol: "Use targeted light blocks, meal consolidation, and tightly protected anchor sleep to reduce the damage where full alignment is impossible.",
      caution: "Some degree of biological strain remains inherent to night work even with excellent execution.",
      evidence_tier: "tier_a_established",
      tags: ["shift-work", "night-shift", "mitigation"],
      cross_pillar_links: ["enc-c-004", "enc-f-002"],
    },
    {
      slug: "evening-light-hygiene",
      title: "Evening Light Hygiene",
      overview: "Evening light hygiene is less about fear of screens and more about controlling the timing, intensity, and spectrum of late-day light exposure.",
      mechanisms: ["melanopsin sensitivity", "melatonin suppression", "phase delay"],
      protocol: "Dim the environment early, narrow screen intensity, and avoid bright overhead light in the last hours before sleep.",
      caution: "A single low-brightness screen is usually less disruptive than a brightly lit room that is ignored because it feels normal.",
      evidence_tier: "tier_a_established",
      tags: ["evening-light", "melatonin", "screens"],
      cross_pillar_links: ["enc-c-004", "enc-c-006"],
    },
    {
      slug: "circadian-digestion",
      title: "Circadian Digestion",
      overview: "Digestive capacity follows circadian timing, with gastric emptying, enzyme readiness, and insulin handling generally favoring earlier feeding.",
      mechanisms: ["digestive enzyme rhythm", "gastric motility", "insulin sensitivity"],
      protocol: "Place the most demanding meals when digestive capacity and glucose handling are strongest for the individual schedule.",
      caution: "Large late meals compete with melatonin onset and can degrade both glycemic control and sleep architecture.",
      evidence_tier: "tier_a_established",
      tags: ["digestion", "meal-timing", "glucose"],
      cross_pillar_links: ["enc-c-003", "enc-f-002"],
    },
    {
      slug: "temperature-minimum-timing",
      title: "Temperature Minimum Timing",
      overview: "The core body temperature minimum is a key circadian reference point because it marks the deepest biological night and predicts when phase shifting is easiest.",
      mechanisms: ["circadian phase marker", "sleep timing anchor", "phase response timing"],
      protocol: "Use wake time, light timing, and consistent sleep windows to infer and gradually shift the temperature minimum where needed.",
      caution: "Trying to force rapid shifts without controlling light exposure usually fails because the phase marker barely moves.",
      evidence_tier: "tier_b_emerging",
      tags: ["temperature-minimum", "phase-shift", "circadian-marker"],
      cross_pillar_links: ["enc-c-004"],
    },
    {
      slug: "circadian-blood-pressure-rhythm",
      title: "Circadian Blood Pressure Rhythm",
      overview: "Healthy blood pressure usually dips overnight, and loss of this dip is linked to metabolic strain, poor sleep, and higher cardiovascular risk.",
      mechanisms: ["autonomic cycling", "overnight dipping", "vascular recovery"],
      protocol: "Assess blood pressure rhythm with sleep quality, stress load, and meal timing in mind rather than treating office readings as the whole story.",
      caution: "Non-dipping patterns can reflect clinically important sleep or cardiovascular issues that deserve formal workup.",
      evidence_tier: "tier_a_established",
      tags: ["blood-pressure", "dipping", "cardiovascular"],
      cross_pillar_links: ["enc-c-008"],
    },
    {
      slug: "strategic-napping",
      title: "Strategic Napping",
      overview: "Short, well-timed naps can improve alertness and learning, but long or late naps can steal sleep pressure from the coming night.",
      mechanisms: ["adenosine relief", "sleep pressure distribution", "circadian timing"],
      protocol: "Keep most naps short and earlier in the day unless a shift-work schedule makes a different placement necessary.",
      caution: "Frequent long naps can hide insufficient nighttime sleep rather than solve it.",
      evidence_tier: "tier_a_established",
      tags: ["naps", "sleep-pressure", "alertness"],
      cross_pillar_links: ["enc-c-008"],
    },
  ],
};

export const vitalityEncyclopediaExpansion: EncyclopediaExpansionEntry[] = (
  Object.entries(profilesByPillar) as Array<[VitalityPillar, ExpansionProfile[]]>
).flatMap(([pillar, profiles]) =>
  profiles.flatMap((profile, profileIndex) =>
    aspectDefinitions.map((aspect, aspectIndex) => {
      const numericId = pillarStarts[pillar] + profileIndex * aspectDefinitions.length + aspectIndex;

      return {
        id: `enc-${pillarCodes[pillar]}-${String(numericId).padStart(3, "0")}`,
        slug: `${profile.slug}-${aspect.key}`,
        title: `${profile.title}: ${aspect.titleSuffix}`,
        pillar,
        category: aspect.category,
        summary: aspect.summary(profile),
        body: aspect.body(profile),
        evidence_tier: profile.evidence_tier,
        key_mechanisms: profile.mechanisms,
        related_compounds: profile.related_compounds,
        cross_pillar_links: profile.cross_pillar_links,
        tags: [...profile.tags, ...aspect.tags],
      };
    })
  )
);