import type { Ingredient, HerbalIngredientData } from "@fnp/types";
import { enrichIngredientPhysicalCharacteristics } from "@fnp/utils";

import { expandedIngredients } from "./ingredient-expansion";

// ============================================================================
// 100 Starter Herbal Ingredients — Mock Data
// Covers herbs, roots, seeds, fruits, superfoods, fungi, minerals, oils
// Each entry mirrors the Ingredient hub type + HerbalIngredientData spoke
// ============================================================================

export interface HerbalIngredient extends Ingredient {
  herbal?: Partial<HerbalIngredientData>;
}

export const ingredients: HerbalIngredient[] = [
  // ── 1–10  Foundational Herbs ─────────────────────────────────────────────
  {
    id: "ing-001", slug: "sea-moss", name_common: "Sea Moss", name_scientific: "Chondrus crispus",
    category: "herb", description: "A red algae rich in 92 of the 102 minerals the body needs. Prized in Caribbean and Irish traditions for respiratory and thyroid support.",
    plant_family: "Gigartinaceae", geographic_origin: ["Caribbean", "Ireland", "Atlantic Coast"],
    ph_value: 9.0, alkaline_rating: "alkaline",
    traditions: [{ name: "Caribbean Folk Medicine", description: "Used as a tonic for colds, mucus, and male vitality." }, { name: "Irish Moss Tradition", description: "Eaten during the Irish famine; used in blancmange and as a thickener." }],
    compounds: [{ name: "Carrageenan", description: "Natural thickening agent" }, { name: "Iodine", concentration: "47 mcg/g" }],
    benefits: ["Thyroid support", "Mucus membrane health", "Mineral replenishment", "Digestive coating"],
    contraindications: [{ description: "Excess iodine may affect thyroid medication", severity: "moderate" }],
    editions: ["herbal", "vitality"], status: "published", artwork_url: "/images/ingredients/sea_moss_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iodine: 47, potassium: 63, calcium: 72 }, preparation_methods: [{ method: "Gel", instructions: "Soak in spring water 12–24 h, blend until smooth, refrigerate." }], quality_markers: ["Wild-harvested", "Sun-dried", "No pool-grown"] }
  },
  {
    id: "ing-002", slug: "burdock-root", name_common: "Burdock Root", name_scientific: "Arctium lappa",
    category: "root", description: "A powerful blood purifier and liver tonic used across European and Asian herbalism.",
    plant_family: "Asteraceae", geographic_origin: ["Europe", "Asia", "North America"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Known as niúbàng, used to clear wind-heat and detoxify." }, { name: "European Herbalism", description: "Blood cleanser, skin remedy in folk practice." }],
    compounds: [{ name: "Inulin", description: "Prebiotic fiber" }, { name: "Arctigenin", description: "Lignan with anti-inflammatory properties" }],
    benefits: ["Blood purification", "Liver support", "Skin health", "Prebiotic fiber"],
    contraindications: [{ description: "May interact with blood thinners", severity: "moderate" }],
    editions: ["herbal"], status: "published", artwork_url: "/images/ingredients/burdock_root_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { fiber: 3.5, potassium: 308, iron: 0.8 }, preparation_methods: [{ method: "Decoction", instructions: "Simmer sliced root in water for 20 min." }, { method: "Tincture", instructions: "Macerate root in vodka 4–6 weeks." }], quality_markers: ["Organic", "Freshly dried"] }
  },
  {
    id: "ing-003", slug: "sarsaparilla", name_common: "Sarsaparilla", name_scientific: "Smilax ornata",
    category: "root", description: "A tropical root valued for blood cleansing and hormonal balance. Central to many alkaline-herbal protocols.",
    plant_family: "Smilacaceae", geographic_origin: ["Central America", "South America", "Caribbean"],
    ph_value: 8.2, alkaline_rating: "alkaline",
    traditions: [{ name: "Mesoamerican Herbalism", description: "Used for skin diseases, rheumatism, and as a tonic." }, { name: "Dr. Sebi Protocol", description: "Core blood cleanser in the African Bio Mineral Balance." }],
    compounds: [{ name: "Saponins", description: "Steroidal saponins with anti-inflammatory action" }, { name: "Flavonoids" }],
    benefits: ["Blood cleansing", "Hormonal balance", "Skin clarity", "Anti-inflammatory"],
    contraindications: [{ description: "May increase absorption of other medications", severity: "mild" }],
    editions: ["herbal"], artwork_url: "/images/ingredients/sarsaparilla_sketch.png", status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Decoction", instructions: "Boil root pieces 30 min, strain." }] }
  },
  {
    id: "ing-004", slug: "elderberry", name_common: "Elderberry", name_scientific: "Sambucus nigra",
    category: "fruit", description: "Dark purple berries packed with anthocyanins. A premier immune-support berry used for centuries across Europe.",
    plant_family: "Adoxaceae", geographic_origin: ["Europe", "North America"],
    ph_value: 4.5, alkaline_rating: "mildly_acidic",
    traditions: [{ name: "European Folk Medicine", description: "Called 'the medicine chest of the country people' — used for flu, colds, and fevers." }],
    compounds: [{ name: "Anthocyanins", description: "Potent antioxidant pigments" }, { name: "Vitamin C", concentration: "36 mg/100g" }],
    benefits: ["Immune support", "Antioxidant", "Cold & flu relief", "Anti-viral properties"],
    contraindications: [{ description: "Raw berries and leaves contain cyanogenic glycosides — must be cooked", severity: "severe" }],
    editions: ["herbal", "vitality"], status: "published", artwork_url: "/images/ingredients/elderberry_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminC: 36, fiber: 7, potassium: 280 }, preparation_methods: [{ method: "Syrup", instructions: "Simmer berries 45 min, strain, add raw honey." }], quality_markers: ["European cultivar", "Organic"] }
  },
  {
    id: "ing-005", slug: "dandelion", name_common: "Dandelion", name_scientific: "Taraxacum officinale",
    category: "herb", description: "Every part of the dandelion is medicinal — root for liver, leaf for kidneys, flower for antioxidants.",
    plant_family: "Asteraceae", geographic_origin: ["Worldwide"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Pú gōng yīng — clears heat, resolves dampness." }, { name: "European Herbalism", description: "Diuretic, liver tonic, spring cleansing herb." }],
    compounds: [{ name: "Taraxacin", description: "Bitter compound supporting digestion" }, { name: "Inulin", description: "Prebiotic fiber in root" }],
    benefits: ["Liver detoxification", "Kidney support", "Digestive aid", "Rich in vitamins A, C, K"],
    contraindications: [{ description: "May interact with lithium or diuretic medications", severity: "moderate" }],
    editions: ["herbal"], artwork_url: "/images/ingredients/dandelion_sketch.png", status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminA: 508, vitaminC: 35, vitaminK: 778 }, preparation_methods: [{ method: "Tea", instructions: "Steep fresh or dried leaves 10 min." }, { method: "Root Decoction", instructions: "Simmer dried root 15 min." }] }
  },
  {
    id: "ing-006", slug: "turmeric", name_common: "Turmeric", name_scientific: "Curcuma longa",
    category: "root", description: "The golden root of Ayurveda — one of the most researched anti-inflammatory herbs on earth.",
    plant_family: "Zingiberaceae", geographic_origin: ["India", "Southeast Asia"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Haridra — used for inflammation, skin, digestion, and as a sacred dye." }, { name: "Traditional Chinese Medicine", description: "Jiāng huáng — moves qi and blood." }],
    compounds: [{ name: "Curcumin", description: "Primary bioactive curcuminoid" }, { name: "Turmerone", description: "Aromatic sesquiterpene" }],
    benefits: ["Anti-inflammatory", "Antioxidant", "Joint support", "Brain health", "Digestive aid"],
    contraindications: [{ description: "High doses may thin blood; caution with anticoagulants", severity: "moderate" }],
    editions: ["herbal", "vitality", "cosmetology"], status: "published", artwork_url: "/images/ingredients/turmeric_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iron: 41.4, manganese: 19.8, fiber: 22.7 }, preparation_methods: [{ method: "Golden Milk", instructions: "Simmer turmeric paste with coconut milk and black pepper." }, { method: "Tea", instructions: "Grate fresh root, steep 10 min with black pepper." }], quality_markers: ["High curcumin content (3%+)", "Organic"] }
  },
  {
    id: "ing-007", slug: "moringa", name_common: "Moringa", name_scientific: "Moringa oleifera",
    category: "herb", description: "Called the 'miracle tree' — leaves contain all essential amino acids, exceptional mineral density.",
    plant_family: "Moringaceae", geographic_origin: ["India", "East Africa", "Philippines"],
    ph_value: 9.2, alkaline_rating: "alkaline",
    traditions: [{ name: "Ayurveda", description: "Shigru — used for over 300 conditions in classical texts." }, { name: "West African Herbalism", description: "Zogale — nutritional powerhouse for mothers and children." }],
    compounds: [{ name: "Isothiocyanates", description: "Anti-inflammatory glucosinolate metabolites" }, { name: "Quercetin" }],
    benefits: ["Nutrient density", "Anti-inflammatory", "Blood sugar regulation", "Lactation support"],
    contraindications: [{ description: "Root bark may have toxic alkaloid spirochin — avoid root consumption", severity: "severe" }],
    editions: ["herbal", "vitality"], status: "published", artwork_url: "/images/ingredients/moringa_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminA: 378, calcium: 185, iron: 4, protein: 9.4 }, preparation_methods: [{ method: "Powder", instructions: "Add 1 tsp dried leaf powder to smoothies or water." }], quality_markers: ["Shade-dried leaves", "No stems"] }
  },
  {
    id: "ing-008", slug: "neem", name_common: "Neem", name_scientific: "Azadirachta indica",
    category: "herb", description: "The 'village pharmacy' of India. Powerful bitter herb for skin, blood, and immune health.",
    plant_family: "Meliaceae", geographic_origin: ["India", "Southeast Asia", "Africa"],
    ph_value: 8.1, alkaline_rating: "alkaline",
    traditions: [{ name: "Ayurveda", description: "Nimba — blood purifier, anti-parasitic, skin healer." }],
    compounds: [{ name: "Azadirachtin", description: "Bitter triterpenoid with insecticidal and medicinal properties" }, { name: "Nimbin" }],
    benefits: ["Skin health", "Blood purification", "Anti-parasitic", "Oral health", "Immune support"],
    contraindications: [{ description: "Not recommended during pregnancy or for children under 12", severity: "severe" }],
    artwork_url: "/images/ingredients/neem_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep 5–7 dried leaves in hot water 10 min." }] }
  },
  {
    id: "ing-009", slug: "ashwagandha", name_common: "Ashwagandha", name_scientific: "Withania somnifera",
    category: "root", description: "The premier adaptogen of Ayurveda — supports stress resilience, sleep, and vitality.",
    plant_family: "Solanaceae", geographic_origin: ["India", "Middle East", "North Africa"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Ashwagandha — 'smell of horse' — grants the strength of a stallion." }],
    compounds: [{ name: "Withanolides", description: "Steroidal lactones responsible for adaptogenic effects" }],
    benefits: ["Stress reduction", "Sleep support", "Hormonal balance", "Cognitive function", "Muscle recovery"],
    contraindications: [{ description: "May interact with thyroid and immunosuppressant medications", severity: "moderate" }],
    editions: ["herbal", "vitality"], status: "published", artwork_url: "/images/ingredients/ashwagandha_sketch.png", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iron: 3.3, alkaloids: 0.13 }, preparation_methods: [{ method: "Milk Decoction", instructions: "Simmer 1 tsp root powder in warm milk with honey." }, { method: "Capsule", instructions: "300–600 mg standardized extract daily." }], quality_markers: ["KSM-66 or Sensoril extract", "Root-only"] }
  },
  {
    id: "ing-010", slug: "bladderwrack", name_common: "Bladderwrack", name_scientific: "Fucus vesiculosus",
    category: "herb", description: "A brown seaweed extraordinarily rich in iodine. Traditionally used for thyroid and metabolic support.",
    plant_family: "Fucaceae", geographic_origin: ["North Atlantic", "Baltic Sea"],
    ph_value: 8.5, alkaline_rating: "alkaline",
    traditions: [{ name: "European Herbalism", description: "Used since the 18th century for goiter (iodine deficiency)." }],
    compounds: [{ name: "Fucoidan", description: "Sulfated polysaccharide with immune-modulating properties" }, { name: "Iodine", concentration: "600 mcg/g" }],
    benefits: ["Thyroid function", "Metabolic support", "Mineral-rich", "Joint health"],
    contraindications: [{ description: "Very high iodine — contraindicated in hyperthyroidism", severity: "severe" }],
    artwork_url: "/images/ingredients/bladderwrack_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iodine: 600, calcium: 150, magnesium: 300 }, preparation_methods: [{ method: "Capsule", instructions: "500 mg 1–2x daily with food." }] }
  },

  // ── 11–20  More Roots & Barks ────────────────────────────────────────────
  {
    id: "ing-011", slug: "ginger", name_common: "Ginger", name_scientific: "Zingiber officinale",
    category: "root", description: "A warming rhizome revered across every major healing tradition for digestion, nausea, and circulation.",
    plant_family: "Zingiberaceae", geographic_origin: ["Southeast Asia", "India", "China"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Vishwabhesaj — 'universal medicine'." }, { name: "Traditional Chinese Medicine", description: "Shēng jiāng — warms the middle, resolves cold." }],
    compounds: [{ name: "Gingerols", description: "Pungent phenolic compounds with anti-inflammatory action" }, { name: "Shogaols" }],
    benefits: ["Nausea relief", "Anti-inflammatory", "Digestive aid", "Circulation booster"],
    contraindications: [{ description: "High doses may interact with anticoagulants", severity: "mild" }],
    editions: ["herbal", "vitality"], artwork_url: "/images/ingredients/ginger_sketch.png", status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { potassium: 415, magnesium: 43, vitaminB6: 0.16 }, preparation_methods: [{ method: "Tea", instructions: "Slice fresh ginger, steep in boiling water 10–15 min." }] }
  },
  {
    id: "ing-012", slug: "valerian-root", name_common: "Valerian Root", name_scientific: "Valeriana officinalis",
    category: "root", description: "Nature's sedative — used for insomnia and anxiety since ancient Greece and Rome.",
    plant_family: "Caprifoliaceae", geographic_origin: ["Europe", "Asia"],
    ph_value: 7.2, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Greek Medicine", description: "Hippocrates described its properties; Galen prescribed it for insomnia." }],
    compounds: [{ name: "Valerenic acid", description: "GABA receptor modulator" }, { name: "Isovaleric acid" }],
    benefits: ["Sleep support", "Anxiety relief", "Muscle relaxation", "Nervous system calming"],
    contraindications: [{ description: "May potentiate sedative medications and alcohol", severity: "moderate" }],
    artwork_url: "/images/ingredients/valerian_root_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tincture", instructions: "30–60 drops before bed." }, { method: "Tea", instructions: "Steep 1 tsp dried root 15 min. Strong, earthy flavor." }] }
  },
  {
    id: "ing-013", slug: "yellow-dock", name_common: "Yellow Dock", name_scientific: "Rumex crispus",
    category: "root", description: "Iron-rich root used as a blood builder and gentle liver cleanser in Western herbalism.",
    plant_family: "Polygonaceae", geographic_origin: ["Europe", "North America"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Western Herbalism", description: "Classical alterative — slowly improves blood quality." }],
    compounds: [{ name: "Anthraquinones", description: "Mild laxative compounds" }, { name: "Tannins" }],
    benefits: ["Iron absorption", "Blood building", "Liver support", "Gentle laxative"],
    contraindications: [{ description: "Oxalates may aggravate kidney stones", severity: "moderate" }],
    artwork_url: "/images/ingredients/yellow_dock_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iron: 1.2, vitaminC: 26 }, preparation_methods: [{ method: "Decoction", instructions: "Simmer root 20 min." }, { method: "Syrup", instructions: "Combine decoction with blackstrap molasses." }] }
  },
  {
    id: "ing-014", slug: "marshmallow-root", name_common: "Marshmallow Root", name_scientific: "Althaea officinalis",
    category: "root", description: "A deeply soothing mucilaginous root for digestive and respiratory membranes.",
    plant_family: "Malvaceae", geographic_origin: ["Europe", "Western Asia"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Greek Medicine", description: "Althaea from 'altho' (to heal) — used since Hippocrates." }],
    compounds: [{ name: "Mucilage", description: "Demulcent polysaccharides that coat and soothe" }],
    benefits: ["Digestive soothing", "Respiratory support", "Throat coating", "Skin healing"],
    contraindications: [{ description: "May slow absorption of oral medications — take separately", severity: "mild" }],
    artwork_url: "/images/ingredients/marshmallow_root_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Cold Infusion", instructions: "Soak root in cold water overnight for maximum mucilage." }] }
  },
  {
    id: "ing-015", slug: "cascara-sagrada", name_common: "Cascara Sagrada", name_scientific: "Rhamnus purshiana",
    category: "herb", description: "Sacred bark of the Pacific Northwest — a powerful colon stimulant and digestive rhythmregulator.",
    plant_family: "Rhamnaceae", geographic_origin: ["Pacific Northwest", "North America"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Native American Herbalism", description: "Used by indigenous peoples of the Pacific Northwest as a purgative." }],
    compounds: [{ name: "Cascarosides", description: "Anthraquinone glycosides with laxative action" }],
    benefits: ["Colon cleansing", "Constipation relief", "Digestive rhythm", "Bile stimulation"],
    contraindications: [{ description: "Not for long-term use; may cause electrolyte imbalance", severity: "severe" }],
    artwork_url: "/images/ingredients/cascara_sagrada_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep aged bark 10 min. Use short-term only." }] }
  },
  {
    id: "ing-016", slug: "licorice-root", name_common: "Licorice Root", name_scientific: "Glycyrrhiza glabra",
    category: "root", description: "One of the most widely used herbs in the world — harmonizer, adrenal tonic, and mucosal healer.",
    plant_family: "Fabaceae", geographic_origin: ["Mediterranean", "Central Asia", "China"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Gān cǎo — 'the great harmonizer' — included in most formulas." }, { name: "Ayurveda", description: "Yashtimadhu — used for respiratory and digestive complaints." }],
    compounds: [{ name: "Glycyrrhizin", description: "50× sweeter than sugar; anti-inflammatory and adrenal-modulating" }],
    benefits: ["Adrenal support", "Respiratory soothing", "Digestive healing", "Harmonizes herbal formulas"],
    contraindications: [{ description: "Prolonged use may raise blood pressure and lower potassium", severity: "severe" }],
    artwork_url: "/images/ingredients/licorice_root_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep sliced root 15 min — naturally sweet." }] }
  },
  {
    id: "ing-017", slug: "devils-claw", name_common: "Devil's Claw", name_scientific: "Harpagophytum procumbens",
    category: "root", description: "A Southern African root with potent anti-inflammatory action, especially for joints and back pain.",
    plant_family: "Pedaliaceae", geographic_origin: ["Southern Africa", "Kalahari Desert"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "San & Khoi Traditions", description: "Used for pain, fever, digestive complaints, and as a bitter tonic." }],
    compounds: [{ name: "Harpagoside", description: "Iridoid glycoside with analgesic properties" }],
    benefits: ["Joint pain relief", "Anti-inflammatory", "Digestive bitter", "Back pain support"],
    contraindications: [{ description: "Avoid with blood thinners, heart medications, and stomach ulcers", severity: "moderate" }],
    artwork_url: "/images/ingredients/devils_claw_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "600–1200 mg standardized extract daily." }] }
  },
  {
    id: "ing-018", slug: "cats-claw", name_common: "Cat's Claw", name_scientific: "Uncaria tomentosa",
    category: "herb", description: "A vine from the Peruvian Amazon known for powerful immune-modulating and anti-inflammatory properties.",
    plant_family: "Rubiaceae", geographic_origin: ["Peru", "Amazon Basin"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Peruvian Herbalism", description: "Uña de gato — used traditionally for infections, inflammation, and cancer." }],
    compounds: [{ name: "Oxindole alkaloids", description: "Immune system modulators" }, { name: "Quinovic acid glycosides" }],
    benefits: ["Immune modulation", "Anti-inflammatory", "Digestive support", "Antioxidant"],
    contraindications: [{ description: "Avoid with immunosuppressant drugs and before surgery", severity: "moderate" }],
    artwork_url: "/images/ingredients/cats_claw_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Inner Bark Tea", instructions: "Simmer inner bark 15–20 min." }] }
  },
  {
    id: "ing-019", slug: "chaparral", name_common: "Chaparral", name_scientific: "Larrea tridentata",
    category: "herb", description: "A desert survivor — one of the oldest living plants on Earth — used cautiously as a powerful cleanser.",
    plant_family: "Zygophyllaceae", geographic_origin: ["Southwestern United States", "Mexico"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Native American Medicine", description: "Greasewood — used for infections, parasites, and tumors." }],
    compounds: [{ name: "NDGA", description: "Nordihydroguaiaretic acid — potent antioxidant" }],
    benefits: ["Antioxidant", "Anti-parasitic", "Blood cleansing", "Skin support"],
    contraindications: [{ description: "Potential liver toxicity with prolonged internal use — approach with caution", severity: "severe" }],
    artwork_url: "/images/ingredients/chaparral_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Small amounts of dried leaf steeped briefly. Short-term use only." }] }
  },
  {
    id: "ing-020", slug: "pau-darco", name_common: "Pau d'Arco", name_scientific: "Tabebuia impetiginosa",
    category: "herb", description: "Inner bark of the lapacho tree — a traditional South American remedy for infections and candida.",
    plant_family: "Bignoniaceae", geographic_origin: ["Brazil", "Argentina", "South America"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    traditions: [{ name: "Tupi-Guaraní Tradition", description: "Sacred bark used for malaria, infections, and tumors." }],
    compounds: [{ name: "Lapachol", description: "Naphthoquinone with antimicrobial properties" }, { name: "Beta-lapachone" }],
    benefits: ["Anti-fungal", "Anti-candida", "Immune support", "Anti-parasitic"],
    contraindications: [{ description: "High doses may cause blood thinning", severity: "moderate" }],
    artwork_url: "/images/ingredients/pau_darco_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Decoction", instructions: "Boil inner bark 20 min. Drink 2–3 cups daily for up to 2 weeks." }] }
  },

  // ── 21–30  Adaptogenic & Nervine Herbs ───────────────────────────────────
  {
    id: "ing-021", slug: "holy-basil", name_common: "Holy Basil (Tulsi)", name_scientific: "Ocimum tenuiflorum",
    category: "herb", description: "The 'Queen of Herbs' in Ayurveda — a sacred adaptogen for stress, immunity, and respiratory health.",
    plant_family: "Lamiaceae", geographic_origin: ["India", "Southeast Asia"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Tulsi — worshipped in Hindu households; rasayana (rejuvenative)." }],
    compounds: [{ name: "Eugenol", description: "Phenolic compound with anti-stress properties" }, { name: "Ursolic acid" }],
    benefits: ["Stress adaptation", "Respiratory health", "Blood sugar balance", "Immune tonic"],
    contraindications: [{ description: "May slow blood clotting; pause before surgery", severity: "mild" }],
    editions: ["herbal"], artwork_url: "/images/ingredients/holy_basil_sketch.png", status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep fresh or dried leaves 5–10 min." }] }
  },
  {
    id: "ing-022", slug: "rhodiola", name_common: "Rhodiola", name_scientific: "Rhodiola rosea",
    category: "root", description: "An Arctic adaptogen used by Vikings and Sherpas for stamina, focus, and high-altitude resilience.",
    plant_family: "Crassulaceae", geographic_origin: ["Scandinavia", "Siberia", "Arctic regions"],
    ph_value: 7.2, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Russian Folk Medicine", description: "Golden root — given to soldiers and cosmonauts for endurance." }],
    compounds: [{ name: "Rosavin", description: "Cinnamyl alcohol glycoside" }, { name: "Salidroside", description: "Adaptogenic phenylpropanoid" }],
    benefits: ["Mental clarity", "Physical endurance", "Stress resilience", "Fatigue reduction"],
    contraindications: [{ description: "May cause agitation in sensitive individuals; avoid late in the day", severity: "mild" }],
    artwork_url: "/images/ingredients/rhodiola_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "200–600 mg standardized extract in morning." }] }
  },
  {
    id: "ing-023", slug: "passionflower", name_common: "Passionflower", name_scientific: "Passiflora incarnata",
    category: "herb", description: "A gentle yet effective nervine for anxiety, insomnia, and an overactive mind.",
    plant_family: "Passifloraceae", geographic_origin: ["Southeastern United States", "Central & South America"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Native American Herbalism", description: "Used for calming, sleep, and wound healing." }],
    compounds: [{ name: "Chrysin", description: "Flavonoid with anxiolytic effects" }, { name: "Vitexin" }],
    benefits: ["Anxiety relief", "Sleep support", "Nervous system calming", "Muscle relaxation"],
    contraindications: [{ description: "May enhance sedative medications", severity: "mild" }],
    artwork_url: "/images/ingredients/passionflower_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep aerial parts 10–15 min." }, { method: "Tincture", instructions: "30–60 drops before bed." }] }
  },
  {
    id: "ing-024", slug: "lemon-balm", name_common: "Lemon Balm", name_scientific: "Melissa officinalis",
    category: "herb", description: "A gentle lemon-scented mint family member — soothes nerves, digestion, and cold sores.",
    plant_family: "Lamiaceae", geographic_origin: ["Southern Europe", "Mediterranean"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Medieval European Herbalism", description: "Paracelsus called it the 'elixir of life'." }],
    compounds: [{ name: "Rosmarinic acid", description: "Polyphenol with calming and antiviral properties" }, { name: "Citral" }],
    benefits: ["Calm & relaxation", "Digestive soothing", "Cold sore relief", "Cognitive support"],
    contraindications: [{ description: "May affect thyroid function in high doses", severity: "mild" }],
    artwork_url: "/images/ingredients/lemon_balm_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep fresh leaves 5–7 min." }] }
  },
  {
    id: "ing-025", slug: "skullcap", name_common: "Skullcap", name_scientific: "Scutellaria lateriflora",
    category: "herb", description: "A premier nervine tonic for anxiety, nervous tension, and sleeplessness — gentle yet effective.",
    plant_family: "Lamiaceae", geographic_origin: ["North America"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Eclectic Medicine", description: "Used extensively in 19th-century American herbal practice for 'nervous excitability'." }],
    compounds: [{ name: "Baicalin", description: "Flavonoid glycoside with anxiolytic effects" }, { name: "Scutellarin" }],
    benefits: ["Nervous system tonic", "Anxiety relief", "Sleep support", "Muscle tension relief"],
    contraindications: [{ description: "Ensure correct species — Chinese skullcap is different", severity: "mild" }],
    artwork_url: "/images/ingredients/skullcap_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tincture", instructions: "Fresh plant tincture is most potent. 30–60 drops as needed." }] }
  },
  {
    id: "ing-026", slug: "schisandra", name_common: "Schisandra", name_scientific: "Schisandra chinensis",
    category: "fruit", description: "The five-flavor berry — simultaneously sweet, sour, salty, bitter, and pungent. A Taoist longevity tonic.",
    plant_family: "Schisandraceae", geographic_origin: ["China", "Russia", "Korea"],
    ph_value: 4.0, alkaline_rating: "acidic",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Wǔ wèi zi — astringes the lungs, nourishes the kidneys, calms the heart." }],
    compounds: [{ name: "Schisandrin B", description: "Dibenzocyclooctadiene lignan with hepatoprotective effects" }],
    benefits: ["Liver protection", "Mental performance", "Adaptogenic", "Skin vitality", "Stamina"],
    contraindications: [{ description: "May increase the effects of liver-metabolized drugs", severity: "moderate" }],
    artwork_url: "/images/ingredients/schisandra_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Crush 3–5 dried berries, steep 10 min." }] }
  },
  {
    id: "ing-027", slug: "maca", name_common: "Maca", name_scientific: "Lepidium meyenii",
    category: "root", description: "A high-altitude Peruvian root prized for energy, libido, and hormonal balance — 'Peruvian ginseng'.",
    plant_family: "Brassicaceae", geographic_origin: ["Peru", "Andes Mountains"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Incan Tradition", description: "Warriors consumed maca before battle for strength and stamina." }],
    compounds: [{ name: "Macamides", description: "Unique fatty acid amides found only in maca" }, { name: "Glucosinolates" }],
    benefits: ["Energy boost", "Hormonal balance", "Libido enhancement", "Mood support", "Stamina"],
    contraindications: [{ description: "Caution with hormone-sensitive conditions", severity: "mild" }],
    artwork_url: "/images/ingredients/maca_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminC: 285, iron: 14.7, copper: 5.9 }, preparation_methods: [{ method: "Powder", instructions: "1–3 tsp gelatinized maca in smoothies. Start low." }], quality_markers: ["Gelatinized preferred for digestion", "Peruvian-grown"] }
  },
  {
    id: "ing-028", slug: "astragalus", name_common: "Astragalus", name_scientific: "Astragalus membranaceus",
    category: "root", description: "A foundational qi tonic in TCM — strengthens the immune system, lungs, and spleen.",
    plant_family: "Fabaceae", geographic_origin: ["China", "Mongolia", "Korea"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Huáng qí — premier qi tonic, 'senior among herbs'." }],
    compounds: [{ name: "Astragaloside IV", description: "Saponin with telomere-protective effects" }, { name: "Polysaccharides" }],
    benefits: ["Immune strengthening", "Energy support", "Lung tonic", "Anti-aging", "Cardiovascular support"],
    contraindications: [{ description: "Avoid during acute infections; best as a tonic, not acute remedy", severity: "mild" }],
    artwork_url: "/images/ingredients/astragalus_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Decoction", instructions: "Simmer sliced root in soup or broth 30+ min." }, { method: "Powder", instructions: "Add to smoothies or porridge." }] }
  },
  {
    id: "ing-029", slug: "reishi", name_common: "Reishi", name_scientific: "Ganoderma lucidum",
    category: "fungus", description: "The 'mushroom of immortality' — a premier adaptogenic fungus for immunity, calm, and longevity.",
    plant_family: "Ganodermataceae", geographic_origin: ["China", "Japan", "Korea"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Líng zhī — herb of spiritual potency, one of the supreme tonics." }],
    compounds: [{ name: "Ganoderic acids", description: "Triterpenoids with anti-inflammatory and hepatoprotective effects" }, { name: "Beta-glucans", description: "Immune-modulating polysaccharides" }],
    benefits: ["Immune modulation", "Stress reduction", "Sleep quality", "Liver support", "Longevity tonic"],
    contraindications: [{ description: "May interact with blood thinners and immunosuppressants", severity: "moderate" }],
    artwork_url: "/images/ingredients/reishi_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Decoction", instructions: "Simmer dried slices 1–2 hours." }, { method: "Dual Extract", instructions: "Hot water + alcohol extract for full spectrum." }] }
  },
  {
    id: "ing-030", slug: "lions-mane", name_common: "Lion's Mane", name_scientific: "Hericium erinaceus",
    category: "fungus", description: "A culinary-medicinal mushroom prized for its remarkable capacity to support nerve growth and cognitive function.",
    plant_family: "Hericiaceae", geographic_origin: ["North America", "Europe", "Asia"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Hóu tóu gū — used for digestive health and as a qi tonic." }],
    compounds: [{ name: "Hericenones", description: "Stimulate nerve growth factor (NGF) production" }, { name: "Erinacines", description: "Cross the blood-brain barrier; promote neurogenesis" }],
    benefits: ["Cognitive enhancement", "Nerve regeneration", "Mood support", "Digestive health"],
    contraindications: [{ description: "Generally very safe; rare allergic reactions reported", severity: "mild" }],
    artwork_url: "/images/ingredients/lions_mane_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Powder", instructions: "1–2 g daily in coffee, tea, or food." }, { method: "Sautéed", instructions: "Slice and cook like lobster — delicious and medicinal." }] }
  },

  // ── 31–40  Seeds, Fruits & Superfoods ───────────────────────────────────
  {
    id: "ing-031", slug: "hemp-seed", name_common: "Hemp Seed", name_scientific: "Cannabis sativa",
    category: "seed", description: "A complete protein with ideal omega-3:6 ratio. Gentle, nutty, and deeply nourishing.",
    plant_family: "Cannabaceae", geographic_origin: ["Central Asia", "Worldwide cultivation"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "GLA", description: "Gamma-linolenic acid — rare anti-inflammatory omega-6" }, { name: "Edestin", description: "Highly digestible plant protein" }],
    benefits: ["Complete protein", "Omega balance", "Skin health", "Heart health", "Anti-inflammatory"],
    contraindications: [{ description: "Generally very safe; no significant contraindications", severity: "mild" }],
    artwork_url: "/images/ingredients/hemp_seed_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { protein: 31, omega3: 8.7, omega6: 27.4, iron: 7.9 }, preparation_methods: [{ method: "Raw", instructions: "Sprinkle hulled hearts on salads, smoothies, or porridge." }], quality_markers: ["Hulled (hearts)", "Cold-stored"] }
  },
  {
    id: "ing-032", slug: "flaxseed", name_common: "Flaxseed", name_scientific: "Linum usitatissimum",
    category: "seed", description: "One of the richest plant sources of omega-3 (ALA) and lignans. A gentle colon cleanser.",
    plant_family: "Linaceae", geographic_origin: ["Middle East", "Worldwide"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Alpha-linolenic acid", description: "Plant-based omega-3 fatty acid" }, { name: "Secoisolariciresinol", description: "Lignan with phytoestrogenic activity" }],
    benefits: ["Omega-3 source", "Digestive regularity", "Hormonal balance", "Heart health"],
    contraindications: [{ description: "Must be ground for nutrient absorption; may interact with estrogen-sensitive conditions", severity: "mild" }],
    artwork_url: "/images/ingredients/flaxseed_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { omega3: 22.8, fiber: 27.3, protein: 18.3 }, preparation_methods: [{ method: "Ground", instructions: "Grind fresh, add to smoothies, oatmeal, or baking." }] }
  },
  {
    id: "ing-033", slug: "black-seed", name_common: "Black Seed (Nigella)", name_scientific: "Nigella sativa",
    category: "seed", description: "'The remedy for everything except death' — a prophetic medicine with over 1,000 studies confirming its benefits.",
    plant_family: "Ranunculaceae", geographic_origin: ["Middle East", "South Asia", "North Africa"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Islamic Medicine", description: "Habbatus sauda — mentioned in Hadith as a cure for all ailments except death." }, { name: "Egyptian Herbalism", description: "Found in Tutankhamun's tomb; used since ancient Egypt." }],
    compounds: [{ name: "Thymoquinone", description: "Potent antioxidant and anti-inflammatory" }, { name: "Thymohydroquinone" }],
    benefits: ["Immune support", "Anti-inflammatory", "Blood sugar regulation", "Respiratory support", "Liver protection"],
    contraindications: [{ description: "May enhance blood pressure medication effects", severity: "mild" }],
    artwork_url: "/images/ingredients/black_seed_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Oil", instructions: "1 tsp cold-pressed oil daily, or in honey." }, { method: "Seeds", instructions: "Chew ½ tsp seeds or sprinkle on food." }], quality_markers: ["Cold-pressed", "Ethiopian or Turkish origin preferred"] }
  },
  {
    id: "ing-034", slug: "chia-seed", name_common: "Chia Seed", name_scientific: "Salvia hispanica",
    category: "seed", description: "An ancient Aztec endurance food — tiny seeds that expand into omega-rich gel.",
    plant_family: "Lamiaceae", geographic_origin: ["Mexico", "Central America"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Aztec & Maya", description: "Chia means 'strength' in Mayan — runners consumed chia for multi-day journeys." }],
    compounds: [{ name: "Alpha-linolenic acid", description: "Rich omega-3 source" }],
    benefits: ["Omega-3 source", "Hydration", "Endurance", "Fiber", "Protein"],
    contraindications: [{ description: "Always soak or consume with liquid — dry seeds may cause choking risk", severity: "mild" }],
    artwork_url: "/images/ingredients/chia_seed_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { omega3: 17.5, fiber: 34.4, calcium: 631, protein: 16.5 }, preparation_methods: [{ method: "Chia Pudding", instructions: "Soak 3 tbsp in 1 cup plant milk overnight." }] }
  },
  {
    id: "ing-035", slug: "spirulina", name_common: "Spirulina", name_scientific: "Arthrospira platensis",
    category: "superfood", description: "A blue-green microalga — gram for gram one of the most nutrient-dense foods on Earth.",
    plant_family: "Oscillatoriaceae", geographic_origin: ["Worldwide (cultivated)", "Africa", "Central America"],
    ph_value: 9.0, alkaline_rating: "alkaline",
    traditions: [{ name: "Aztec Tradition", description: "Harvested from Lake Texcoco and eaten as tecuitlatl cakes." }, { name: "Kanembu Tradition", description: "Harvested from Lake Chad in Africa as dihé." }],
    compounds: [{ name: "Phycocyanin", description: "Blue pigment protein with powerful anti-inflammatory action" }, { name: "Chlorophyll" }],
    benefits: ["Complete protein (60–70%)", "Detoxification", "Anti-inflammatory", "Energy", "Immune support"],
    contraindications: [{ description: "Source quality critical — may contain heavy metals if poorly sourced", severity: "moderate" }],
    artwork_url: "/images/ingredients/spirulina_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { protein: 57, iron: 28.5, vitaminB12: 0, betaCarotene: 342 }, preparation_methods: [{ method: "Powder", instructions: "1 tsp in smoothies or juice. Start with ¼ tsp." }], quality_markers: ["Heavy-metal tested", "Hawaiian or organic preferred"] }
  },
  {
    id: "ing-036", slug: "chlorella", name_common: "Chlorella", name_scientific: "Chlorella vulgaris",
    category: "superfood", description: "A single-celled green alga renowned for heavy metal chelation and chlorophyll density.",
    plant_family: "Chlorellaceae", geographic_origin: ["Worldwide (cultivated)", "Japan", "Taiwan"],
    ph_value: 8.8, alkaline_rating: "alkaline",
    compounds: [{ name: "Chlorella Growth Factor", description: "RNA/DNA complex that supports cellular repair" }, { name: "Chlorophyll" }],
    benefits: ["Heavy metal detox", "Immune support", "Digestive health", "Nutrient density"],
    contraindications: [{ description: "Broken cell wall form required for digestibility", severity: "mild" }],
    artwork_url: "/images/ingredients/chlorella_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { protein: 58, iron: 130, chlorophyll: 2800 }, preparation_methods: [{ method: "Tablets/Powder", instructions: "3–5 g daily. Can cause detox symptoms initially." }], quality_markers: ["Broken cell wall", "Japanese or Taiwanese"] }
  },
  {
    id: "ing-037", slug: "acai-berry", name_common: "Açaí Berry", name_scientific: "Euterpe oleracea",
    category: "fruit", description: "A deep purple Amazonian palm fruit with extraordinary antioxidant (ORAC) values.",
    plant_family: "Arecaceae", geographic_origin: ["Brazil", "Amazon Basin"],
    ph_value: 5.5, alkaline_rating: "mildly_acidic",
    compounds: [{ name: "Anthocyanins (Cyanidin-3-glucoside)", description: "Potent antioxidant pigments" }, { name: "Oleic acid" }],
    benefits: ["Antioxidant powerhouse", "Heart health", "Brain function", "Skin vitality"],
    contraindications: [{ description: "Generally safe; watch for added sugars in commercial products", severity: "mild" }],
    artwork_url: "/images/ingredients/acai_berry_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Smoothie Bowl", instructions: "Blend frozen açaí packets with banana and toppings." }] }
  },
  {
    id: "ing-038", slug: "camu-camu", name_common: "Camu Camu", name_scientific: "Myrciaria dubia",
    category: "fruit", description: "An Amazonian berry with the highest known concentration of vitamin C among fruits — up to 60× more than oranges.",
    plant_family: "Myrtaceae", geographic_origin: ["Peru", "Brazil", "Amazon Basin"],
    ph_value: 3.0, alkaline_rating: "acidic",
    compounds: [{ name: "Vitamin C", concentration: "2,800 mg/100g" }, { name: "Ellagic acid" }],
    benefits: ["Vitamin C powerhouse", "Immune support", "Anti-inflammatory", "Mood support"],
    contraindications: [{ description: "Very sour; high vitamin C may cause digestive upset in excess", severity: "mild" }],
    artwork_url: "/images/ingredients/camu_camu_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminC: 2800, potassium: 83.8, manganese: 2.1 }, preparation_methods: [{ method: "Powder", instructions: "½ tsp in juice or smoothies. Very tart." }] }
  },
  {
    id: "ing-039", slug: "goji-berry", name_common: "Goji Berry", name_scientific: "Lycium barbarum",
    category: "fruit", description: "The 'red diamond' of Chinese longevity — a sweet, nutrient-dense berry consumed for millennia.",
    plant_family: "Solanaceae", geographic_origin: ["China", "Tibet", "Mongolia"],
    ph_value: 6.8, alkaline_rating: "neutral",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Gǒu qǐ zi — nourishes liver and kidney yin, brightens the eyes." }],
    compounds: [{ name: "Lycium barbarum polysaccharides", description: "Immune-modulating complex sugars" }, { name: "Zeaxanthin", description: "Carotenoid for eye health" }],
    benefits: ["Eye health", "Immune support", "Longevity tonic", "Antioxidant", "Liver nourishment"],
    contraindications: [{ description: "May interact with blood thinners and diabetes medication", severity: "moderate" }],
    artwork_url: "/images/ingredients/goji_berry_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminA: 26822, vitaminC: 48.4, iron: 6.8 }, preparation_methods: [{ method: "Snack", instructions: "Eat dried berries as-is, or soak in hot water for tea." }] }
  },
  {
    id: "ing-040", slug: "baobab", name_common: "Baobab", name_scientific: "Adansonia digitata",
    category: "fruit", description: "The 'Tree of Life' — African superfruit with 6× the vitamin C of oranges and extraordinary prebiotic fiber.",
    plant_family: "Malvaceae", geographic_origin: ["Sub-Saharan Africa", "Madagascar"],
    ph_value: 3.5, alkaline_rating: "acidic",
    traditions: [{ name: "West African Tradition", description: "Revered as a sacred tree; fruit used in drinks, porridge, and medicine." }],
    compounds: [{ name: "Vitamin C", concentration: "300 mg/100g" }, { name: "Pectin", description: "Natural prebiotic fiber" }],
    benefits: ["Vitamin C", "Prebiotic fiber", "Energy support", "Skin health", "Electrolyte balance"],
    contraindications: [{ description: "Generally very safe", severity: "mild" }],
    artwork_url: "/images/ingredients/baobab_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { vitaminC: 300, calcium: 293, potassium: 2270, fiber: 44 }, preparation_methods: [{ method: "Powder", instructions: "1–2 tbsp in water, juice, or smoothies." }] }
  },

  // ── 41–50  Medicinal Teas & Flowers ─────────────────────────────────────
  {
    id: "ing-041", slug: "chamomile", name_common: "Chamomile", name_scientific: "Matricaria chamomilla",
    category: "herb", description: "The gentle healer — Europe's most beloved herbal tea for digestion, sleep, and soothing inflammation.",
    plant_family: "Asteraceae", geographic_origin: ["Europe", "Western Asia"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Egyptian Herbalism", description: "Dedicated to the sun god Ra; used for fevers and complexion." }],
    compounds: [{ name: "Apigenin", description: "Flavonoid that binds GABA receptors" }, { name: "Bisabolol", description: "Anti-inflammatory sesquiterpene" }],
    benefits: ["Sleep support", "Digestive calming", "Anti-inflammatory", "Skin soothing"],
    contraindications: [{ description: "Rare allergy in people sensitive to ragweed family", severity: "mild" }],
    artwork_url: "/images/ingredients/chamomile_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep flowers 5–10 min covered." }] }
  },
  {
    id: "ing-042", slug: "hibiscus", name_common: "Hibiscus", name_scientific: "Hibiscus sabdariffa",
    category: "herb", description: "A ruby-red flower tea that rivals pharmaceutical ACE inhibitors for blood pressure support.",
    plant_family: "Malvaceae", geographic_origin: ["West Africa", "Sudan", "Tropical worldwide"],
    ph_value: 3.5, alkaline_rating: "acidic",
    traditions: [{ name: "West African Tradition", description: "Bissap/zobo — a celebratory drink served at gatherings." }, { name: "Egyptian/Sudanese", description: "Karkadé — national drink of Egypt." }],
    compounds: [{ name: "Anthocyanins (Delphinidin)", description: "Red pigments with cardiovascular benefits" }, { name: "Hibiscus acid" }],
    benefits: ["Blood pressure support", "Antioxidant", "Weight management", "Liver protection"],
    contraindications: [{ description: "May lower blood pressure too much with BP medications; avoid in pregnancy", severity: "moderate" }],
    artwork_url: "/images/ingredients/hibiscus_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep dried calyces 5–10 min. Delicious hot or iced." }] }
  },
  {
    id: "ing-043", slug: "peppermint", name_common: "Peppermint", name_scientific: "Mentha × piperita",
    category: "herb", description: "A refreshing hybrid mint — the go-to herb for digestive spasms, headaches, and mental clarity.",
    plant_family: "Lamiaceae", geographic_origin: ["Europe", "Worldwide cultivation"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Menthol", description: "Cooling compound with antispasmodic effects" }, { name: "Rosmarinic acid" }],
    benefits: ["IBS symptom relief", "Headache relief", "Digestive aid", "Mental alertness", "Breath freshening"],
    contraindications: [{ description: "May worsen GERD; avoid in gallbladder disease", severity: "mild" }],
    artwork_url: "/images/ingredients/peppermint_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep fresh or dried leaves 5–7 min." }] }
  },
  {
    id: "ing-044", slug: "lavender", name_common: "Lavender", name_scientific: "Lavandula angustifolia",
    category: "herb", description: "The quintessential calming herb — aromatic flowers for anxiety, sleep, and skin healing.",
    plant_family: "Lamiaceae", geographic_origin: ["Mediterranean", "France", "Bulgaria"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "European Herbalism", description: "From Latin 'lavare' (to wash) — used in baths since Roman times." }],
    compounds: [{ name: "Linalool", description: "Anxiolytic monoterpene alcohol" }, { name: "Linalyl acetate" }],
    benefits: ["Anxiety relief", "Sleep quality", "Skin healing", "Pain relief", "Calming"],
    contraindications: [{ description: "Essential oil should not be ingested in large amounts", severity: "mild" }],
    artwork_url: "/images/ingredients/lavender_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep 1 tsp dried buds 5 min." }, { method: "Pillow Sachet", instructions: "Place dried buds in a cloth sachet near pillow." }] }
  },
  {
    id: "ing-045", slug: "nettle-leaf", name_common: "Nettle Leaf", name_scientific: "Urtica dioica",
    category: "herb", description: "A mineral-rich powerhouse — one of the most nourishing herbs available, despite its sting.",
    plant_family: "Urticaceae", geographic_origin: ["Europe", "Asia", "North America"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    traditions: [{ name: "European Herbalism", description: "Spring tonic — consumed as food and medicine for millennia." }],
    compounds: [{ name: "Chlorophyll", description: "Green pigment rich in magnesium" }, { name: "Quercetin" }, { name: "Silicic acid" }],
    benefits: ["Mineral replenishment", "Allergy support", "Joint health", "Hair and skin nourishment", "Blood building"],
    contraindications: [{ description: "Fresh plant stings; may interact with blood pressure and diabetes medications", severity: "mild" }],
    artwork_url: "/images/ingredients/nettle_leaf_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iron: 1.6, calcium: 481, magnesium: 57, vitaminK: 498 }, preparation_methods: [{ method: "Long Infusion", instructions: "Steep 1 oz dried leaf in 1 qt boiling water 4+ hours." }] }
  },
  {
    id: "ing-046", slug: "rosemary", name_common: "Rosemary", name_scientific: "Salvia rosmarinus",
    category: "herb", description: "The herb of remembrance — a cognitive tonic, circulatory stimulant, and culinary treasure.",
    plant_family: "Lamiaceae", geographic_origin: ["Mediterranean"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Carnosic acid", description: "Neuroprotective diterpene" }, { name: "Rosmarinic acid", description: "Anti-inflammatory polyphenol" }],
    benefits: ["Memory and focus", "Circulation", "Antioxidant", "Hair growth", "Digestive support"],
    contraindications: [{ description: "Large medicinal doses may raise blood pressure", severity: "mild" }],
    artwork_url: "/images/ingredients/rosemary_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep fresh sprigs 10 min." }, { method: "Hair Rinse", instructions: "Strong infusion as a final hair rinse." }] }
  },
  {
    id: "ing-047", slug: "calendula", name_common: "Calendula", name_scientific: "Calendula officinalis",
    category: "herb", description: "The 'pot marigold' — a supreme skin healer, lymph mover, and gentle internal anti-inflammatory.",
    plant_family: "Asteraceae", geographic_origin: ["Mediterranean", "Southern Europe"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "European Folk Medicine", description: "Used in poultices, salves, and teas for wounds and fever." }],
    compounds: [{ name: "Triterpenoids (Faradiol)", description: "Anti-inflammatory wound-healing compounds" }, { name: "Lutein" }],
    benefits: ["Skin healing", "Anti-inflammatory", "Lymphatic support", "Wound care", "Digestive soothing"],
    contraindications: [{ description: "Avoid during pregnancy; ragweed family allergy cross-reactivity", severity: "mild" }],
    artwork_url: "/images/ingredients/calendula_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Infused Oil", instructions: "Pack dried flowers in olive oil, steep 4–6 weeks in sunlight." }] }
  },
  {
    id: "ing-048", slug: "echinacea", name_common: "Echinacea", name_scientific: "Echinacea purpurea",
    category: "herb", description: "North America's premier immune herb — activates the body's defenses at the first sign of illness.",
    plant_family: "Asteraceae", geographic_origin: ["North America", "Great Plains"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Plains Indian Medicine", description: "Most widely used medicinal plant among Native American tribes." }],
    compounds: [{ name: "Alkamides", description: "Immune-stimulating lipophilic compounds" }, { name: "Echinacoside" }],
    benefits: ["Acute immune boost", "Cold & flu support", "Lymphatic drainage", "Anti-inflammatory"],
    contraindications: [{ description: "Not recommended for autoimmune conditions; short-term use preferred", severity: "moderate" }],
    artwork_url: "/images/ingredients/echinacea_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tincture", instructions: "1 mL every 2–3 hours at first sign of illness." }] }
  },
  {
    id: "ing-049", slug: "goldenseal", name_common: "Goldenseal", name_scientific: "Hydrastis canadensis",
    category: "root", description: "A powerful antimicrobial root — the 'herbal antibiotic' for infections and mucosal membranes.",
    plant_family: "Ranunculaceae", geographic_origin: ["Eastern North America"],
    ph_value: 7.2, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Cherokee Medicine", description: "Used for skin disorders, digestive complaints, and as a wash." }],
    compounds: [{ name: "Berberine", description: "Antimicrobial isoquinoline alkaloid" }, { name: "Hydrastine" }],
    benefits: ["Anti-microbial", "Digestive health", "Mucosal membrane support", "Eye health"],
    contraindications: [{ description: "Not for long-term use; avoid in pregnancy; endangered — choose cultivated sources", severity: "severe" }],
    artwork_url: "/images/ingredients/goldenseal_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tincture", instructions: "Short courses of 10–14 days." }], quality_markers: ["Cultivated, not wild-harvested", "United Plant Savers at-risk species"] }
  },
  {
    id: "ing-050", slug: "yarrow", name_common: "Yarrow", name_scientific: "Achillea millefolium",
    category: "herb", description: "Named after Achilles — a battlefield wound herb that also calms fevers, digestion, and menstrual flow.",
    plant_family: "Asteraceae", geographic_origin: ["Europe", "North America", "Asia"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Greek Legend", description: "Achilles used it to staunch soldiers' wounds — 'herba militaris'." }],
    compounds: [{ name: "Chamazulene", description: "Anti-inflammatory blue compound formed during distillation" }, { name: "Achilleine" }],
    benefits: ["Wound healing", "Fever management", "Digestive bitter", "Menstrual regulation", "Circulatory tonic"],
    contraindications: [{ description: "Avoid in pregnancy; ragweed allergy cross-reactivity", severity: "moderate" }],
    artwork_url: "/images/ingredients/yarrow_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep aerial parts (flowers + leaves) 10 min." }] }
  },

  // ── 51–60  Oils & Specialty Ingredients ──────────────────────────────────
  {
    id: "ing-051", slug: "coconut-oil", name_common: "Coconut Oil", name_scientific: "Cocos nucifera",
    category: "oil", description: "A versatile medium-chain triglyceride oil used in cooking, skin care, and pulling therapy.",
    plant_family: "Arecaceae", geographic_origin: ["Southeast Asia", "Pacific Islands", "Tropics"],
    ph_value: 7.0, alkaline_rating: "neutral",
    compounds: [{ name: "Lauric acid", description: "Antimicrobial MCT comprising ~50% of coconut oil" }, { name: "Caprylic acid" }],
    benefits: ["Antimicrobial", "Quick energy (MCTs)", "Skin moisturizer", "Oil pulling for oral health"],
    contraindications: [{ description: "High in saturated fat; moderation advised for cardiovascular risk", severity: "mild" }],
    artwork_url: "/images/ingredients/coconut_oil_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Oil Pulling", instructions: "Swish 1 tbsp in mouth 15–20 min on empty stomach." }], quality_markers: ["Virgin, cold-pressed", "Organic"] }
  },
  {
    id: "ing-052", slug: "black-seed-oil", name_common: "Black Seed Oil", name_scientific: "Nigella sativa",
    category: "oil", description: "Cold-pressed oil of Nigella sativa — concentrated source of thymoquinone for daily wellness.",
    plant_family: "Ranunculaceae", geographic_origin: ["Middle East", "Turkey", "Ethiopia"],
    ph_value: 7.0, alkaline_rating: "neutral",
    compounds: [{ name: "Thymoquinone", description: "Primary bioactive — anti-inflammatory, antioxidant, immune-modulating" }],
    benefits: ["Immune support", "Anti-inflammatory", "Respiratory health", "Blood sugar balance"],
    contraindications: [{ description: "May enhance effects of blood thinners", severity: "mild" }],
    artwork_url: "/images/ingredients/black_seed_oil_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Oral", instructions: "1 tsp daily straight or mixed with honey." }], quality_markers: ["Cold-pressed", "Ethiopian origin preferred", "Dark glass bottle"] }
  },
  {
    id: "ing-053", slug: "castor-oil", name_common: "Castor Oil", name_scientific: "Ricinus communis",
    category: "oil", description: "A thick, viscous oil famous for castor oil packs — used to support lymphatic drainage and inflammation reduction.",
    plant_family: "Euphorbiaceae", geographic_origin: ["East Africa", "India"],
    ph_value: 7.0, alkaline_rating: "neutral",
    compounds: [{ name: "Ricinoleic acid", description: "Unique 18-carbon fatty acid with anti-inflammatory properties" }],
    benefits: ["Lymphatic drainage", "Anti-inflammatory", "Skin healing", "Hair growth", "Constipation relief"],
    contraindications: [{ description: "Internal use requires caution; strong laxative. Castor beans are toxic — only use pressed oil.", severity: "severe" }],
    artwork_url: "/images/ingredients/castor_oil_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Castor Pack", instructions: "Soak flannel in oil, place over abdomen, apply heat 45–60 min." }], quality_markers: ["Hexane-free", "Cold-pressed", "Organic"] }
  },
  {
    id: "ing-054", slug: "neem-oil", name_common: "Neem Oil", name_scientific: "Azadirachta indica",
    category: "oil", description: "A pungent seed oil with exceptional insecticidal and antimicrobial properties — used topically for skin and scalp.",
    plant_family: "Meliaceae", geographic_origin: ["India", "Southeast Asia"],
    ph_value: 7.0, alkaline_rating: "neutral",
    compounds: [{ name: "Azadirachtin", description: "Insecticidal compound effective against pests" }, { name: "Nimbidin", description: "Anti-inflammatory" }],
    benefits: ["Skin infections", "Scalp health", "Anti-fungal", "Insect repellent", "Acne"],
    contraindications: [{ description: "Strong internal toxicity — for external use only; not for children", severity: "severe" }],
    artwork_url: "/images/ingredients/neem_oil_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Topical Dilution", instructions: "Dilute with carrier oil before applying to skin." }] }
  },
  {
    id: "ing-055", slug: "eucalyptus", name_common: "Eucalyptus", name_scientific: "Eucalyptus globulus",
    category: "herb", description: "A powerful respiratory opened — the scent alone can clear sinuses and improve breathing.",
    plant_family: "Myrtaceae", geographic_origin: ["Australia", "Worldwide cultivation"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Eucalyptol (1,8-cineole)", description: "Monoterpene oxide with expectorant and antimicrobial properties" }],
    benefits: ["Respiratory clearing", "Antimicrobial", "Pain relief", "Mental clarity"],
    contraindications: [{ description: "Essential oil toxic if ingested; not for children under 6", severity: "severe" }],
    artwork_url: "/images/ingredients/eucalyptus_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Steam Inhalation", instructions: "Add 3–5 drops essential oil to bowl of hot water, inhale with towel over head." }] }
  },
  {
    id: "ing-056", slug: "tea-tree", name_common: "Tea Tree", name_scientific: "Melaleuca alternifolia",
    category: "herb", description: "Australia's antiseptic — a broad-spectrum antimicrobial essential oil for skin and oral health.",
    plant_family: "Myrtaceae", geographic_origin: ["Australia"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Aboriginal Australian", description: "Bundjalung people crushed leaves for wounds and infections." }],
    compounds: [{ name: "Terpinen-4-ol", description: "Primary antimicrobial component" }],
    benefits: ["Antimicrobial", "Acne treatment", "Fungal infections", "Wound care", "Oral health"],
    contraindications: [{ description: "For external use only; toxic if ingested. Dilute before skin application.", severity: "severe" }],
    artwork_url: "/images/ingredients/tea_tree_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Topical", instructions: "Dilute 1–2 drops in carrier oil for skin." }] }
  },
  {
    id: "ing-057", slug: "frankincense", name_common: "Frankincense", name_scientific: "Boswellia sacra",
    category: "extract", description: "Sacred resin of the Boswellia tree — potent anti-inflammatory used for joint health and meditation.",
    plant_family: "Burseraceae", geographic_origin: ["Oman", "Yemen", "Somalia", "Ethiopia"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Biblical/Middle Eastern", description: "One of the three gifts of the Magi; burned in temples for millennia." }, { name: "Ayurveda", description: "Shallaki — used for arthritis and inflammatory conditions." }],
    compounds: [{ name: "Boswellic acids", description: "Pentacyclic triterpenes with potent anti-inflammatory action" }],
    benefits: ["Anti-inflammatory", "Joint support", "Anxiety reduction", "Skin rejuvenation", "Respiratory support"],
    contraindications: [{ description: "Generally safe; may interact with anti-inflammatory drugs", severity: "mild" }],
    artwork_url: "/images/ingredients/frankincense_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Resin", instructions: "Chew small pieces of food-grade resin." }, { method: "Capsule", instructions: "Boswellia serrata extract 300–500 mg 3×/day." }] }
  },
  {
    id: "ing-058", slug: "myrrh", name_common: "Myrrh", name_scientific: "Commiphora myrrha",
    category: "extract", description: "An ancient antiseptic resin — paired with frankincense in temples and healing practices for thousands of years.",
    plant_family: "Burseraceae", geographic_origin: ["Somalia", "Ethiopia", "Arabian Peninsula"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Egyptian Medicine", description: "Used in embalming and in the famous kyphi incense." }],
    compounds: [{ name: "Terpenoids (Furanoeudesma-1,3-diene)", description: "Analgesic and antimicrobial" }, { name: "Sesquiterpenes" }],
    benefits: ["Oral health", "Antimicrobial", "Anti-inflammatory", "Wound healing", "Respiratory support"],
    contraindications: [{ description: "Avoid in pregnancy; may lower blood sugar", severity: "moderate" }],
    artwork_url: "/images/ingredients/myrrh_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Mouthwash", instructions: "Add 2–3 drops tincture to water for gargling." }] }
  },
  {
    id: "ing-059", slug: "aloe-vera", name_common: "Aloe Vera", name_scientific: "Aloe barbadensis miller",
    category: "herb", description: "The 'plant of immortality' — a succulent gel used for burns, digestion, and skin for over 6,000 years.",
    plant_family: "Asphodelaceae", geographic_origin: ["Arabian Peninsula", "North Africa"],
    ph_value: 4.5, alkaline_rating: "mildly_acidic",
    traditions: [{ name: "Egyptian Herbalism", description: "Known as 'plant of immortality'; applied to pharaohs' tombs." }, { name: "Ayurveda", description: "Kumari — the 'princess' — used for skin and digestive issues." }],
    compounds: [{ name: "Acemannan", description: "Polysaccharide with immune-modulating and wound-healing properties" }, { name: "Aloin", description: "Anthraquinone laxative in latex (outer leaf)" }],
    benefits: ["Burn healing", "Skin hydration", "Digestive soothing", "Immune support"],
    contraindications: [{ description: "Aloe latex (yellow part) is a strong laxative — use gel only unless guided", severity: "moderate" }],
    artwork_url: "/images/ingredients/aloe_vera_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Gel", instructions: "Fillet fresh leaf, scoop inner gel. Apply topically or blend into juice." }] }
  },
  {
    id: "ing-060", slug: "witch-hazel", name_common: "Witch Hazel", name_scientific: "Hamamelis virginiana",
    category: "herb", description: "A North American astringent shrub — the gold standard natural toner for skin and hemorrhoids.",
    plant_family: "Hamamelidaceae", geographic_origin: ["Eastern North America"],
    ph_value: 4.0, alkaline_rating: "acidic",
    traditions: [{ name: "Native American Herbalism", description: "Mohawk, Potawatomi, and Menominee used bark and leaves for skin, eyes, and inflammation." }],
    compounds: [{ name: "Hamamelitannin", description: "Astringent tannin" }, { name: "Gallic acid" }],
    benefits: ["Skin toning", "Hemorrhoid relief", "Anti-inflammatory", "Acne management", "Astringent"],
    contraindications: [{ description: "Commercial distilled versions may contain alcohol; check labels", severity: "mild" }],
    artwork_url: "/images/ingredients/witch_hazel_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Topical", instructions: "Apply alcohol-free extract with cotton pad." }] }
  },

  // ── 61–70  Global Healing Traditions ─────────────────────────────────────
  {
    id: "ing-061", slug: "mucuna-pruriens", name_common: "Mucuna Pruriens", name_scientific: "Mucuna pruriens",
    category: "seed", description: "The 'velvet bean' — a natural source of L-DOPA, the precursor to dopamine.",
    plant_family: "Fabaceae", geographic_origin: ["India", "Tropical Africa", "Caribbean"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Kapikacchu — used for nervous system, male vitality, and mood." }],
    compounds: [{ name: "L-DOPA", concentration: "3.1–6.1%", description: "Direct precursor to dopamine" }],
    benefits: ["Dopamine support", "Mood elevation", "Male fertility", "Muscle growth", "Stress adaptation"],
    contraindications: [{ description: "Interacts with MAOIs and Parkinson's medications (levodopa)", severity: "severe" }],
    artwork_url: "/images/ingredients/mucuna_pruriens_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Powder", instructions: "½–1 tsp extract powder in warm milk or smoothie." }] }
  },
  {
    id: "ing-062", slug: "shatavari", name_common: "Shatavari", name_scientific: "Asparagus racemosus",
    category: "root", description: "Ayurveda's premier female rejuvenative — 'she who possesses 100 husbands'.",
    plant_family: "Asparagaceae", geographic_origin: ["India", "Sri Lanka", "Himalayas"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Supreme female rasayana — nourishes all tissues, balances hormones." }],
    compounds: [{ name: "Shatavarin", description: "Steroidal saponin with adaptogenic properties" }, { name: "Racemosol" }],
    benefits: ["Female reproductive health", "Lactation support", "Digestive soothing", "Adaptogenic", "Immune support"],
    contraindications: [{ description: "Avoid with estrogen-sensitive conditions", severity: "moderate" }],
    artwork_url: "/images/ingredients/shatavari_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Milk Decoction", instructions: "1 tsp powder simmered in milk with cardamom and honey." }] }
  },
  {
    id: "ing-063", slug: "triphala", name_common: "Triphala", name_scientific: "Emblica / Terminalia / Terminalia",
    category: "herb", description: "The 'three fruits' — Ayurveda's most balanced formula for digestion, detox, and rejuvenation. (Amalaki + Bibhitaki + Haritaki)",
    plant_family: "Various", geographic_origin: ["India"],
    ph_value: 4.5, alkaline_rating: "mildly_acidic",
    traditions: [{ name: "Ayurveda", description: "Said to balance all three doshas and all five elements." }],
    compounds: [{ name: "Gallic acid" }, { name: "Chebulinic acid" }, { name: "Ellagic acid" }],
    benefits: ["Digestive regulation", "Gentle detox", "Antioxidant", "Eye health", "Rejuvenation"],
    contraindications: [{ description: "May cause loose stools initially; reduce dose", severity: "mild" }],
    artwork_url: "/images/ingredients/triphala_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Powder", instructions: "½ tsp in warm water before bed." }] }
  },
  {
    id: "ing-064", slug: "guduchi", name_common: "Guduchi (Giloy)", name_scientific: "Tinospora cordifolia",
    category: "herb", description: "The 'divine nectar' of Ayurveda — a powerful immunomodulator and fever manager.",
    plant_family: "Menispermaceae", geographic_origin: ["India", "Sri Lanka"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Amrita — 'nectar of immortality' — one of the top three rasayanas." }],
    compounds: [{ name: "Berberine" }, { name: "Tinosporin" }, { name: "Giloin" }],
    benefits: ["Immune modulation", "Fever management", "Liver protection", "Anti-inflammatory", "Blood sugar balance"],
    contraindications: [{ description: "May lower blood sugar; caution with diabetes medications", severity: "mild" }],
    artwork_url: "/images/ingredients/guduchi_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Juice", instructions: "Blend fresh stem with water, strain." }, { method: "Powder", instructions: "1 tsp in warm water 2×/day." }] }
  },
  {
    id: "ing-065", slug: "he-shou-wu", name_common: "He Shou Wu (Fo-Ti)", name_scientific: "Polygonum multiflorum",
    category: "root", description: "China's legendary longevity root — translates to 'Mr. He's black hair'. Used for graying, vitality, and kidney essence.",
    plant_family: "Polygonaceae", geographic_origin: ["China", "Japan"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Prepares kidney jing and liver blood; used for premature aging." }],
    compounds: [{ name: "Emodin", description: "Anthraquinone with laxative and hepatoprotective effects" }, { name: "Stilbene glycoside" }],
    benefits: ["Hair pigmentation", "Longevity tonic", "Liver and kidney nourishment", "Blood building"],
    contraindications: [{ description: "Must be properly prepared (processed form). Raw form is hepatotoxic.", severity: "severe" }],
    artwork_url: "/images/ingredients/he_shou_wu_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Prepared Extract", instructions: "Only use zhi (processed) form. Decoct or take as extract." }], quality_markers: ["Prepared (zhi) form only", "Never raw"] }
  },
  {
    id: "ing-066", slug: "chaga", name_common: "Chaga", name_scientific: "Inonotus obliquus",
    category: "fungus", description: "A birch-tree fungus with one of the highest ORAC (antioxidant) values of any natural substance.",
    plant_family: "Hymenochaetaceae", geographic_origin: ["Siberia", "Northern Canada", "Scandinavia"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    traditions: [{ name: "Siberian Folk Medicine", description: "Consumed as tea for centuries; nicknamed 'king of medicinal mushrooms'." }],
    compounds: [{ name: "Betulinic acid", description: "Derived from birch trees — anti-tumor triterpenoid" }, { name: "Melanin", description: "DNA-protective pigment" }],
    benefits: ["Antioxidant powerhouse", "Immune support", "Anti-inflammatory", "Skin health", "Blood sugar balance"],
    contraindications: [{ description: "May interact with blood thinners and insulin", severity: "moderate" }],
    artwork_url: "/images/ingredients/chaga_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Simmer chunks or powder in water 15–20 min." }], quality_markers: ["Wild-harvested from birch", "Not cultivated on grain"] }
  },
  {
    id: "ing-067", slug: "cordyceps", name_common: "Cordyceps", name_scientific: "Cordyceps militaris",
    category: "fungus", description: "The energy mushroom — used by Olympic athletes and Himalayan herders for stamina and oxygen efficiency.",
    plant_family: "Cordycipitaceae", geographic_origin: ["Tibet", "China", "Nepal"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Tibetan Medicine", description: "Yartsa gunbu — worth more than gold by weight in Tibet." }],
    compounds: [{ name: "Cordycepin", description: "Adenosine analog with anti-fatigue and anti-tumor effects" }, { name: "Beta-glucans" }],
    benefits: ["Athletic performance", "Energy production", "Respiratory capacity", "Libido", "Immune support"],
    contraindications: [{ description: "May interact with immunosuppressants; avoid with bleeding disorders", severity: "moderate" }],
    artwork_url: "/images/ingredients/cordyceps_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Powder", instructions: "1–3 g in coffee or smoothies. Best taken in morning." }], quality_markers: ["C. militaris (cultivated) preferred over wild C. sinensis", "Fruiting body extract"] }
  },
  {
    id: "ing-068", slug: "turkey-tail", name_common: "Turkey Tail", name_scientific: "Trametes versicolor",
    category: "fungus", description: "The most researched medicinal mushroom — used alongside conventional cancer treatment in Japan.",
    plant_family: "Polyporaceae", geographic_origin: ["Worldwide"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Yún zhī — used for lung health and immune support." }],
    compounds: [{ name: "PSK (Krestin)", description: "Protein-bound polysaccharide approved as cancer adjunct in Japan" }, { name: "PSP" }],
    benefits: ["Immune modulation", "Cancer support (adjunct)", "Gut health", "Antioxidant"],
    contraindications: [{ description: "Consult oncologist if combining with cancer treatment", severity: "moderate" }],
    artwork_url: "/images/ingredients/turkey_tail_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Simmer dried mushroom 1–2 hours." }, { method: "Powder", instructions: "2–3 g dual extract daily." }] }
  },
  {
    id: "ing-069", slug: "shilajit", name_common: "Shilajit", name_scientific: "Asphaltum punjabianum",
    category: "mineral", description: "A tar-like substance oozing from Himalayan rocks — rich in fulvic acid and 80+ minerals. Called 'destroyer of weakness'.",
    plant_family: "Mineral exudate", geographic_origin: ["Himalayas", "Altai Mountains", "Caucasus"],
    ph_value: 7.8, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Shilajit is considered a yogavahi — it enhances the bioavailability of other herbs." }],
    compounds: [{ name: "Fulvic acid", description: "Natural chelator that enhances mineral absorption" }, { name: "Dibenzo-alpha-pyrones" }],
    benefits: ["Energy and stamina", "Mineral absorption", "Testosterone support", "Anti-aging", "Cognitive function"],
    contraindications: [{ description: "Source quality critical — heavy metal contamination risk with unpurified forms", severity: "severe" }],
    artwork_url: "/images/ingredients/shilajit_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Resin", instructions: "Pea-sized portion dissolved in warm water or milk." }], quality_markers: ["Lab-tested for heavy metals", "Purified resin form"] }
  },
  {
    id: "ing-070", slug: "activated-charcoal", name_common: "Activated Charcoal", name_scientific: "Carbon (activated)",
    category: "mineral", description: "Super-heated carbon with microscopic pores that adsorb toxins. Used in emergency medicine and detox protocols.",
    plant_family: "Carbon compound", geographic_origin: ["Worldwide (manufactured)"],
    ph_value: 8.5, alkaline_rating: "alkaline",
    compounds: [{ name: "Porous carbon", description: "Massive surface area (~3,000 m²/g) adsorbs chemicals and toxins" }],
    benefits: ["Toxin binding", "Gas and bloating relief", "Teeth whitening", "Water filtration"],
    contraindications: [{ description: "Adsorbs medications and nutrients — take 2+ hours away from other substances", severity: "severe" }],
    artwork_url: "/images/ingredients/activated_charcoal_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "1–2 capsules as needed for gas or after potential toxin exposure." }] }
  },

  // ── 71–80  Spices & Culinary Medicine ────────────────────────────────────
  {
    id: "ing-071", slug: "cinnamon", name_common: "Cinnamon (Ceylon)", name_scientific: "Cinnamomum verum",
    category: "herb", description: "True Ceylon cinnamon — a warming spice that helps regulate blood sugar and fight infections.",
    plant_family: "Lauraceae", geographic_origin: ["Sri Lanka", "India"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Cinnamaldehyde", description: "Antimicrobial and glucose-sensitizing compound" }, { name: "Proanthocyanidins" }],
    benefits: ["Blood sugar regulation", "Antimicrobial", "Anti-inflammatory", "Warming circulation", "Brain function"],
    contraindications: [{ description: "Cassia cinnamon (not Ceylon) contains coumarin — hepatotoxic in excess", severity: "moderate" }],
    artwork_url: "/images/ingredients/cinnamon_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep 1 Ceylon cinnamon stick in hot water 10 min." }], quality_markers: ["Ceylon (true) cinnamon, not Cassia", "Light tan color, thin bark"] }
  },
  {
    id: "ing-072", slug: "clove", name_common: "Clove", name_scientific: "Syzygium aromaticum",
    category: "herb", description: "One of the most potent antimicrobial spices — traditionally used for tooth pain and parasites.",
    plant_family: "Myrtaceae", geographic_origin: ["Indonesia", "Madagascar", "Zanzibar"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Eugenol", description: "Phenolic compound with anesthetic and antimicrobial action" }],
    benefits: ["Dental pain relief", "Antimicrobial", "Anti-parasitic", "Digestive aid", "Antioxidant"],
    contraindications: [{ description: "Eugenol in large amounts can be hepatotoxic; clove oil very concentrated", severity: "moderate" }],
    artwork_url: "/images/ingredients/clove_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Chewing", instructions: "Chew one whole clove for toothache relief." }, { method: "Tea", instructions: "Steep 3–4 cloves in hot water 10 min." }] }
  },
  {
    id: "ing-073", slug: "oregano", name_common: "Oregano (Oil of)", name_scientific: "Origanum vulgare",
    category: "herb", description: "Called 'nature's antibiotic' — oregano oil is one of the most potent natural antimicrobials available.",
    plant_family: "Lamiaceae", geographic_origin: ["Mediterranean", "Turkey"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Carvacrol", description: "Monoterpenoid phenol with broad antimicrobial spectrum" }, { name: "Thymol" }],
    benefits: ["Antimicrobial", "Anti-fungal", "Respiratory support", "Parasite support", "Immune boost"],
    contraindications: [{ description: "Oil is very potent — always dilute. May interact with blood thinners.", severity: "moderate" }],
    artwork_url: "/images/ingredients/oregano_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Oil (diluted)", instructions: "2–3 drops in capsule or under tongue with carrier oil." }], quality_markers: ["Minimum 70% carvacrol", "Mediterranean origin"] }
  },
  {
    id: "ing-074", slug: "black-pepper", name_common: "Black Pepper", name_scientific: "Piper nigrum",
    category: "herb", description: "The 'king of spices' — enhances the bioavailability of virtually every other herb and nutrient.",
    plant_family: "Piperaceae", geographic_origin: ["India (Malabar Coast)", "Vietnam"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Piperine", description: "Alkaloid that enhances bioavailability of curcumin by 2,000%" }],
    benefits: ["Bioavailability enhancer", "Digestive stimulant", "Antioxidant", "Thermogenic"],
    contraindications: [{ description: "May increase absorption of medications — check drug interactions", severity: "mild" }],
    artwork_url: "/images/ingredients/black_pepper_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Culinary", instructions: "Add freshly ground pepper to turmeric preparations." }] }
  },
  {
    id: "ing-075", slug: "fenugreek", name_common: "Fenugreek", name_scientific: "Trigonella foenum-graecum",
    category: "seed", description: "A maple-scented seed used for blood sugar regulation, lactation, and testosterone support.",
    plant_family: "Fabaceae", geographic_origin: ["India", "Mediterranean", "Middle East"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Ayurveda", description: "Methi — used for digestive fire (agni) and post-partum recovery." }],
    compounds: [{ name: "4-Hydroxyisoleucine", description: "Amino acid that stimulates insulin secretion" }, { name: "Diosgenin", description: "Steroidal saponin" }],
    benefits: ["Blood sugar regulation", "Lactation support", "Testosterone support", "Digestive aid"],
    contraindications: [{ description: "May lower blood sugar; caution with diabetes medications", severity: "moderate" }],
    artwork_url: "/images/ingredients/fenugreek_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { fiber: 24.6, protein: 23, iron: 33.5 }, preparation_methods: [{ method: "Soaked Seeds", instructions: "Soak 1 tbsp overnight, eat seeds and drink water in morning." }] }
  },
  {
    id: "ing-076", slug: "cayenne", name_common: "Cayenne Pepper", name_scientific: "Capsicum annuum",
    category: "herb", description: "A fiery circulatory stimulant that can stop bleeding, warm the body, and enhance herb delivery.",
    plant_family: "Solanaceae", geographic_origin: ["Central & South America"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Capsaicin", description: "Vanilloid compound with pain-relieving and metabolic effects" }],
    benefits: ["Circulation booster", "Pain relief", "Metabolism boost", "Stops bleeding", "Herb catalyst"],
    contraindications: [{ description: "Can irritate sensitive stomachs; avoid with gastric ulcers", severity: "moderate" }],
    artwork_url: "/images/ingredients/cayenne_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "One capsule with meals to aid circulation." }, { method: "Tonic", instructions: "Pinch in warm lemon water." }] }
  },
  {
    id: "ing-077", slug: "cardamom", name_common: "Cardamom", name_scientific: "Elettaria cardamomum",
    category: "seed", description: "The 'queen of spices' — an aromatic digestive that freshens breath and calms the stomach.",
    plant_family: "Zingiberaceae", geographic_origin: ["India (Western Ghats)", "Guatemala"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "1,8-Cineole", description: "Cooling compound shared with eucalyptus" }, { name: "Alpha-terpinyl acetate" }],
    benefits: ["Digestive support", "Breath freshening", "Detoxification", "Anti-nausea"],
    contraindications: [{ description: "Generally safe at culinary doses", severity: "mild" }],
    artwork_url: "/images/ingredients/cardamom_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Chewing", instructions: "Chew whole pods after meals." }, { method: "Tea", instructions: "Crush pods and steep in chai." }] }
  },
  {
    id: "ing-078", slug: "fennel", name_common: "Fennel", name_scientific: "Foeniculum vulgare",
    category: "seed", description: "A licorice-flavored carminative — one of the safest and most effective herbs for gas, bloating, and colic.",
    plant_family: "Apiaceae", geographic_origin: ["Mediterranean"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Anethole", description: "Sweet aromatic compound with estrogenic and carminative properties" }],
    benefits: ["Gas & bloating relief", "Digestive support", "Breath freshening", "Lactation support"],
    contraindications: [{ description: "Large amounts may have estrogenic effects", severity: "mild" }],
    artwork_url: "/images/ingredients/fennel_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Crush 1 tsp seeds, steep 10 min." }] }
  },
  {
    id: "ing-079", slug: "star-anise", name_common: "Star Anise", name_scientific: "Illicium verum",
    category: "herb", description: "A star-shaped spice that is the industrial source of shikimic acid — the basis for Tamiflu.",
    plant_family: "Schisandraceae", geographic_origin: ["China", "Vietnam"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Shikimic acid", description: "Precursor to oseltamivir (Tamiflu)" }, { name: "Anethole" }],
    benefits: ["Anti-viral potential", "Digestive aid", "Respiratory support", "Antimicrobial"],
    contraindications: [{ description: "Ensure true star anise (Illicium verum), not toxic Japanese star anise (I. anisatum)", severity: "severe" }],
    artwork_url: "/images/ingredients/star_anise_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep 2–3 whole stars in hot water 10 min." }] }
  },
  {
    id: "ing-080", slug: "saffron", name_common: "Saffron", name_scientific: "Crocus sativus",
    category: "herb", description: "The world's most expensive spice — shown in studies to rival SSRIs for mild-to-moderate depression.",
    plant_family: "Iridaceae", geographic_origin: ["Iran", "Spain", "Kashmir"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Crocin", description: "Carotenoid responsible for color and antidepressant effects" }, { name: "Safranal" }],
    benefits: ["Mood support (antidepressant)", "Eye health", "Antioxidant", "Memory enhancement", "PMS relief"],
    contraindications: [{ description: "Toxic in large amounts (>5g); avoid in pregnancy in medicinal doses", severity: "moderate" }],
    artwork_url: "/images/ingredients/saffron_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Infusion", instructions: "Steep a pinch of threads in warm water 15 min before adding to food." }], quality_markers: ["Iranian or Spanish Grade I", "Deep red threads, no yellow"] }
  },

  // ── 81–90  Greens, Grasses & Detox ──────────────────────────────────────
  {
    id: "ing-081", slug: "wheatgrass", name_common: "Wheatgrass", name_scientific: "Triticum aestivum",
    category: "herb", description: "Young wheat shoots — 70% chlorophyll by dry weight. A potent blood builder and detoxifier.",
    plant_family: "Poaceae", geographic_origin: ["Worldwide (cultivated)"],
    ph_value: 8.5, alkaline_rating: "alkaline",
    compounds: [{ name: "Chlorophyll", description: "Structurally similar to hemoglobin; supports blood health" }, { name: "Super oxide dismutase (SOD)" }],
    benefits: ["Blood building", "Detoxification", "Alkalizing", "Immune support", "Energy"],
    contraindications: [{ description: "May cause nausea initially; start with small amounts. Gluten-free (no seed proteins).", severity: "mild" }],
    artwork_url: "/images/ingredients/wheatgrass_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Juice", instructions: "Juice fresh-grown wheatgrass. 1–2 oz shots." }] }
  },
  {
    id: "ing-082", slug: "barley-grass", name_common: "Barley Grass", name_scientific: "Hordeum vulgare",
    category: "herb", description: "Young barley leaves — milder than wheatgrass with exceptional enzyme and mineral content.",
    plant_family: "Poaceae", geographic_origin: ["Worldwide (cultivated)"],
    ph_value: 8.3, alkaline_rating: "alkaline",
    compounds: [{ name: "Superoxide dismutase (SOD)", description: "Powerful antioxidant enzyme" }, { name: "Saponarin" }],
    benefits: ["Alkalizing", "Enzyme-rich", "Sleep quality", "Antioxidant", "Skin health"],
    contraindications: [{ description: "Generally very safe; may interact with blood thinners", severity: "mild" }],
    artwork_url: "/images/ingredients/barley_grass_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Powder", instructions: "1–2 tsp in water or juice." }] }
  },
  {
    id: "ing-083", slug: "milk-thistle", name_common: "Milk Thistle", name_scientific: "Silybum marianum",
    category: "seed", description: "The liver's best friend — clinically proven to protect and regenerate liver cells.",
    plant_family: "Asteraceae", geographic_origin: ["Mediterranean", "Europe"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "European Herbalism", description: "Used for liver disease since the 1st century (Pliny the Elder)." }],
    compounds: [{ name: "Silymarin", description: "Complex of flavonolignans (silybin A/B, silychristin, silydianin)" }],
    benefits: ["Liver protection", "Liver regeneration", "Antioxidant", "Detoxification support", "Hangover recovery"],
    contraindications: [{ description: "May interact with liver-metabolized medications (CYP450)", severity: "moderate" }],
    artwork_url: "/images/ingredients/milk_thistle_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "200–400 mg silymarin standardized extract daily." }, { method: "Seed", instructions: "Grind seeds and add to food or smoothies." }] }
  },
  {
    id: "ing-084", slug: "bentonite-clay", name_common: "Bentonite Clay", name_scientific: "Montmorillonite",
    category: "mineral", description: "A volcanic ash clay with massive adsorptive capacity — used internally and externally for detox.",
    plant_family: "Clay mineral", geographic_origin: ["Worldwide (volcanic deposits)"],
    ph_value: 9.5, alkaline_rating: "alkaline",
    compounds: [{ name: "Montmorillonite", description: "Layered silicate clay with strong adsorptive properties" }],
    benefits: ["Heavy metal binding", "Skin purifying", "Digestive cleansing", "Oral health"],
    contraindications: [{ description: "Take away from medications; ensure food-grade quality. Never use metal utensils.", severity: "moderate" }],
    artwork_url: "/images/ingredients/bentonite_clay_sketch.png",
    editions: ["herbal", "cosmetology"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Internal", instructions: "1 tsp in water, stir with wooden/plastic spoon." }, { method: "Face Mask", instructions: "Mix with water or apple cider vinegar to paste; apply 15 min." }], quality_markers: ["Food-grade", "Lab-tested for lead"] }
  },
  {
    id: "ing-085", slug: "diatomaceous-earth", name_common: "Diatomaceous Earth", name_scientific: "Silicon dioxide (amorphous)",
    category: "mineral", description: "Fossilized algae — food-grade silica clay used for parasite cleansing and silica supplementation.",
    plant_family: "Mineral", geographic_origin: ["Worldwide (ancient lake beds)"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    compounds: [{ name: "Amorphous silica", description: "85% silicon dioxide from diatom fossils" }],
    benefits: ["Parasite cleansing", "Silica for hair/nails", "Digestive scrubbing", "Heavy metal binding"],
    contraindications: [{ description: "ONLY food-grade — pool-grade is toxic. May cause constipation if inadequate water.", severity: "severe" }],
    artwork_url: "/images/ingredients/diatomaceous_earth_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Water", instructions: "1 tbsp food-grade in full glass of water. Morning on empty stomach." }], quality_markers: ["Food-grade ONLY", "OMRI listed"] }
  },
  {
    id: "ing-086", slug: "psyllium-husk", name_common: "Psyllium Husk", name_scientific: "Plantago ovata",
    category: "seed", description: "A soluble fiber powerhouse that forms a gel in water — the gentlest bulk-forming laxative available.",
    plant_family: "Plantaginaceae", geographic_origin: ["India", "Pakistan"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Arabinoxylan mucilage", description: "Soluble fiber that absorbs water and expands" }],
    benefits: ["Constipation relief", "Cholesterol reduction", "Blood sugar moderation", "Colon health"],
    contraindications: [{ description: "Must be taken with ample water — can cause obstruction if dry", severity: "moderate" }],
    artwork_url: "/images/ingredients/psyllium_husk_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { fiber: 71 }, preparation_methods: [{ method: "Water", instructions: "1 tsp in full glass of water, stir and drink immediately." }] }
  },
  {
    id: "ing-087", slug: "slippery-elm", name_common: "Slippery Elm", name_scientific: "Ulmus rubra",
    category: "herb", description: "A mucilaginous inner bark that coats and soothes every surface it touches — throat to colon.",
    plant_family: "Ulmaceae", geographic_origin: ["Eastern North America"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Native American Medicine", description: "Cherokee, Mohegan, and others used bark for wounds, sore throats, and food." }],
    compounds: [{ name: "Mucilage polysaccharides", description: "Demulcent coating that soothes irritated tissues" }],
    benefits: ["Sore throat relief", "Digestive coating", "IBS support", "Acid reflux soothing"],
    contraindications: [{ description: "May slow medication absorption — take separately", severity: "mild" }],
    artwork_url: "/images/ingredients/slippery_elm_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Mix 1–2 tsp powder in warm water to form gruel." }], quality_markers: ["Sustainably sourced — tree is at-risk"] }
  },
  {
    id: "ing-088", slug: "irish-moss", name_common: "Irish Moss (Gracilaria)", name_scientific: "Gracilaria spp.",
    category: "herb", description: "A genus of red seaweed (distinct from Chondrus crispus) — commonly sold as 'sea moss' in Caribbean traditions.",
    plant_family: "Gracilariaceae", geographic_origin: ["Caribbean", "Pacific", "Tropical waters"],
    ph_value: 8.5, alkaline_rating: "alkaline",
    compounds: [{ name: "Agar", description: "Gelatinous polysaccharide" }, { name: "Minerals", description: "Broad spectrum trace minerals" }],
    benefits: ["Mineral-rich", "Gel-forming", "Thyroid support", "Digestive coating"],
    contraindications: [{ description: "Iodine content may affect thyroid medications", severity: "moderate" }],
    artwork_url: "/images/ingredients/irish_moss_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Gel", instructions: "Soak in lime water 24h, blend smooth, refrigerate." }] }
  },
  {
    id: "ing-089", slug: "kelp", name_common: "Kelp", name_scientific: "Laminaria digitata",
    category: "herb", description: "Large brown seaweed and one of the richest natural sources of iodine, plus alginate for detoxification.",
    plant_family: "Laminariaceae", geographic_origin: ["North Atlantic", "Pacific Coast"],
    ph_value: 8.5, alkaline_rating: "alkaline",
    compounds: [{ name: "Iodine", concentration: "1,500 mcg/g" }, { name: "Alginate", description: "Binds heavy metals in the gut" }],
    benefits: ["Thyroid support", "Mineral density", "Heavy metal binding", "Metabolic support"],
    contraindications: [{ description: "Very high iodine — monitor intake carefully with thyroid conditions", severity: "severe" }],
    artwork_url: "/images/ingredients/kelp_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iodine: 1500, calcium: 168, magnesium: 121 }, preparation_methods: [{ method: "Powder/Capsule", instructions: "Small amounts — typically 150–300 mcg iodine equivalent." }] }
  },
  {
    id: "ing-090", slug: "dulse", name_common: "Dulse", name_scientific: "Palmaria palmata",
    category: "herb", description: "A savory red seaweed with a bacon-like flavor when pan-fried — rich in iron and B12 precursors.",
    plant_family: "Palmariaceae", geographic_origin: ["North Atlantic", "Ireland", "Canada"],
    ph_value: 8.0, alkaline_rating: "alkaline",
    compounds: [{ name: "Iron (bioavailable)", description: "Higher absorption than most plant iron sources" }, { name: "Potassium" }],
    benefits: ["Iron source", "Thyroid support", "Savory flavor", "Mineral-rich"],
    contraindications: [{ description: "Contains iodine — caution with thyroid conditions", severity: "mild" }],
    artwork_url: "/images/ingredients/dulse_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { nutrients: { iron: 1.6, potassium: 6340, magnesium: 220 }, preparation_methods: [{ method: "Snack", instructions: "Eat dried flakes as-is or pan-fry for 'bacon' texture." }] }
  },

  // ── 91–100  Final Essentials ─────────────────────────────────────────────
  {
    id: "ing-091", slug: "saw-palmetto", name_common: "Saw Palmetto", name_scientific: "Serenoa repens",
    category: "fruit", description: "A small palm berry — the most researched natural remedy for benign prostatic hyperplasia (BPH).",
    plant_family: "Arecaceae", geographic_origin: ["Southeastern United States"],
    ph_value: 6.5, alkaline_rating: "neutral",
    traditions: [{ name: "Seminole Medicine", description: "Used as a food and medicine for urinary and reproductive health." }],
    compounds: [{ name: "Fatty acids (Lauric, Oleic)", description: "Inhibit 5-alpha reductase (DHT conversion)" }],
    benefits: ["Prostate health", "Urinary flow", "Hormonal balance (DHT)", "Hair loss support"],
    contraindications: [{ description: "May interact with hormone therapies", severity: "moderate" }],
    artwork_url: "/images/ingredients/saw_palmetto_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "320 mg standardized extract daily." }] }
  },
  {
    id: "ing-092", slug: "vitex", name_common: "Vitex (Chasteberry)", name_scientific: "Vitex agnus-castus",
    category: "fruit", description: "The women's hormone balancer — normalizes the pituitary-ovarian axis for cycle regularity.",
    plant_family: "Lamiaceae", geographic_origin: ["Mediterranean", "Central Asia"],
    ph_value: 7.0, alkaline_rating: "neutral",
    traditions: [{ name: "Greek Medicine", description: "Monks chewed berries to reduce libido — hence 'chasteberry'." }],
    compounds: [{ name: "Diterpenes (Rotundifuran)", description: "Dopamine agonists that regulate prolactin" }],
    benefits: ["Menstrual regularity", "PMS relief", "Hormone balance", "Fertility support"],
    contraindications: [{ description: "Avoid with hormonal birth control or hormone-sensitive conditions", severity: "moderate" }],
    artwork_url: "/images/ingredients/vitex_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Capsule", instructions: "400 mg standardized extract each morning." }] }
  },
  {
    id: "ing-093", slug: "red-clover", name_common: "Red Clover", name_scientific: "Trifolium pratense",
    category: "herb", description: "A gentle lymphatic and blood cleanser with isoflavones that support menopausal health.",
    plant_family: "Fabaceae", geographic_origin: ["Europe", "Western Asia"],
    ph_value: 7.4, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Isoflavones (Biochanin A, Formononetin)", description: "Phytoestrogens with gentle hormone-modulating effects" }],
    benefits: ["Menopause support", "Blood cleansing", "Lymphatic drainage", "Skin health", "Bone support"],
    contraindications: [{ description: "Phytoestrogens — avoid with estrogen-sensitive cancers", severity: "moderate" }],
    artwork_url: "/images/ingredients/red_clover_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep dried flower heads 15 min." }] }
  },
  {
    id: "ing-094", slug: "dong-quai", name_common: "Dong Quai", name_scientific: "Angelica sinensis",
    category: "root", description: "The 'female ginseng' of TCM — a supreme blood tonic and menstrual regulator for over 2,000 years.",
    plant_family: "Apiaceae", geographic_origin: ["China", "Korea", "Japan"],
    ph_value: 7.3, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Traditional Chinese Medicine", description: "Dāng guī — the most commonly prescribed herb in TCM gynecology." }],
    compounds: [{ name: "Ligustilide", description: "Phthalide with antispasmodic and blood-moving action" }, { name: "Ferulic acid" }],
    benefits: ["Blood building", "Menstrual regulation", "Pain relief", "Circulatory support"],
    contraindications: [{ description: "Blood-moving — avoid with heavy menstruation and blood thinners", severity: "moderate" }],
    artwork_url: "/images/ingredients/dong_quai_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Decoction", instructions: "Simmer sliced root in soup or tea 20–30 min." }] }
  },
  {
    id: "ing-095", slug: "hawthorn", name_common: "Hawthorn", name_scientific: "Crataegus monogyna",
    category: "fruit", description: "Europe's premier heart tonic — berries, leaves, and flowers all support cardiovascular health.",
    plant_family: "Rosaceae", geographic_origin: ["Europe", "North America", "Asia"],
    ph_value: 4.5, alkaline_rating: "mildly_acidic",
    traditions: [{ name: "European Herbalism", description: "Used as a cardiac tonic since the 1st century." }],
    compounds: [{ name: "OPCs (Oligomeric proanthocyanidins)", description: "Powerful cardiovascular antioxidants" }, { name: "Vitexin" }],
    benefits: ["Heart tonic", "Blood pressure regulation", "Cholesterol support", "Anxiety with heart palpitations"],
    contraindications: [{ description: "May interact with heart medications — consult cardiologist", severity: "moderate" }],
    artwork_url: "/images/ingredients/hawthorn_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep berries, leaves, or flowers 15 min." }, { method: "Tincture", instructions: "Berry + flower tincture 2–4 mL daily." }] }
  },
  {
    id: "ing-096", slug: "olive-leaf", name_common: "Olive Leaf", name_scientific: "Olea europaea",
    category: "herb", description: "The leaf of the ancient olive tree — a potent antiviral and cardiovascular protector.",
    plant_family: "Oleaceae", geographic_origin: ["Mediterranean"],
    ph_value: 7.6, alkaline_rating: "mildly_alkaline",
    compounds: [{ name: "Oleuropein", description: "Secoiridoid with broad antimicrobial and antioxidant action" }],
    benefits: ["Anti-viral", "Blood pressure support", "Antioxidant", "Immune boost", "Blood sugar balance"],
    contraindications: [{ description: "May enhance effects of blood pressure and diabetes medications", severity: "mild" }],
    artwork_url: "/images/ingredients/olive_leaf_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep dried leaves 10–15 min." }, { method: "Extract", instructions: "500 mg standardized oleuropein extract daily." }] }
  },
  {
    id: "ing-097", slug: "green-tea", name_common: "Green Tea", name_scientific: "Camellia sinensis",
    category: "herb", description: "Minimally oxidized tea leaves — one of the most studied plant medicines for longevity and cancer prevention.",
    plant_family: "Theaceae", geographic_origin: ["China", "Japan"],
    ph_value: 7.0, alkaline_rating: "neutral",
    traditions: [{ name: "Chinese/Japanese Tea Tradition", description: "Central to culture, ceremony, and medicine for over 4,000 years." }],
    compounds: [{ name: "EGCG", description: "Epigallocatechin gallate — potent catechin antioxidant" }, { name: "L-Theanine", description: "Amino acid promoting calm alertness" }],
    benefits: ["Antioxidant", "Metabolism boost", "Cognitive function", "Longevity", "Cancer prevention research"],
    contraindications: [{ description: "Contains caffeine; may interact with blood thinners", severity: "mild" }],
    artwork_url: "/images/ingredients/green_tea_sketch.png",
    editions: ["herbal", "vitality"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep in 175°F water 2–3 min. Do not use boiling water." }], quality_markers: ["Japanese (matcha, sencha) or Chinese (Dragon Well)"] }
  },
  {
    id: "ing-098", slug: "rooibos", name_common: "Rooibos (Red Bush)", name_scientific: "Aspalathus linearis",
    category: "herb", description: "A caffeine-free South African bush tea — rich in unique antioxidants found nowhere else in nature.",
    plant_family: "Fabaceae", geographic_origin: ["South Africa (Cederberg)"],
    ph_value: 7.5, alkaline_rating: "mildly_alkaline",
    traditions: [{ name: "Khoi-San Tradition", description: "Brewed by indigenous peoples of the Cederberg mountains for centuries." }],
    compounds: [{ name: "Aspalathin", description: "Unique flavonoid found only in rooibos — antidiabetic and antioxidant" }, { name: "Nothofagin" }],
    benefits: ["Caffeine-free", "Blood sugar support", "Antioxidant", "Bone health", "Skin health"],
    contraindications: [{ description: "Generally very safe; rare reports of estrogenic activity in large amounts", severity: "mild" }],
    artwork_url: "/images/ingredients/rooibos_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Tea", instructions: "Steep 5–10 min. Delicious hot or iced." }] }
  },
  {
    id: "ing-099", slug: "yerba-mate", name_common: "Yerba Mate", name_scientific: "Ilex paraguariensis",
    category: "herb", description: "South America's communal stimulant — provides smooth energy with 196 volatile compounds.",
    plant_family: "Aquifoliaceae", geographic_origin: ["Argentina", "Brazil", "Paraguay", "Uruguay"],
    ph_value: 6.8, alkaline_rating: "neutral",
    traditions: [{ name: "Guaraní Tradition", description: "Ka'a — the 'herb of the gods' — shared in communal gourd (mate)." }],
    compounds: [{ name: "Caffeine (Mateine)", description: "Smoother stimulant release than coffee" }, { name: "Theobromine" }, { name: "Chlorogenic acid" }],
    benefits: ["Clean energy", "Mental clarity", "Antioxidant-rich", "Weight management", "Social ritual"],
    contraindications: [{ description: "Contains caffeine; very hot consumption linked to esophageal cancer risk", severity: "moderate" }],
    artwork_url: "/images/ingredients/yerba_mate_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Traditional Mate", instructions: "Fill gourd ¾ with yerba, insert bombilla, add 160°F water." }] }
  },
  {
    id: "ing-100", slug: "soursop", name_common: "Soursop (Graviola)", name_scientific: "Annona muricata",
    category: "fruit", description: "A tropical fruit with leaves studied for anti-cancer acetogenins. Beloved in Caribbean folk medicine.",
    plant_family: "Annonaceae", geographic_origin: ["Caribbean", "Central America", "South America", "West Africa"],
    ph_value: 3.7, alkaline_rating: "acidic",
    traditions: [{ name: "Caribbean Folk Medicine", description: "Leaves brewed for fever, parasites, hypertension, and nervous conditions." }],
    compounds: [{ name: "Annonacin", description: "Acetogenin with anti-tumor activity in vitro" }, { name: "Vitamin C", concentration: "20 mg/100g" }],
    benefits: ["Anti-inflammatory", "Immune support", "Sleep aid", "Parasite support", "Antioxidant"],
    contraindications: [{ description: "High consumption of seeds and bark may be neurotoxic; leaf tea is safer", severity: "severe" }],
    artwork_url: "/images/ingredients/soursop_sketch.png",
    editions: ["herbal"], status: "published", created_at: "2025-01-01", updated_at: "2025-01-01",
    herbal: { preparation_methods: [{ method: "Leaf Tea", instructions: "Steep 5–7 dried leaves in boiling water 10 min." }, { method: "Fruit", instructions: "Eat fresh fruit or blend into juice." }], quality_markers: ["Wild-grown preferred", "Avoid seeds and bark"] }
  },
  ...expandedIngredients,
].map((ingredient) => enrichIngredientPhysicalCharacteristics(ingredient as HerbalIngredient));

// ---------------------------------------------------------------------------
// Quick-access helpers
// ---------------------------------------------------------------------------
export function getIngredientBySlug(slug: string): HerbalIngredient | undefined {
  return ingredients.find((i) => i.slug === slug);
}

export function getIngredientsByCategory(category: string): HerbalIngredient[] {
  return ingredients.filter((i) => i.category === category);
}

export function getSynergisticPairings(slug: string, limit = 4): HerbalIngredient[] {
  const anchor = getIngredientBySlug(slug);
  if (!anchor) return [];

  const anchorBenefits = new Set((anchor.benefits ?? []).map((benefit) => benefit.toLowerCase()));
  const anchorTraditions = new Set(
    (anchor.traditions ?? []).map((tradition) => tradition.name.toLowerCase())
  );
  const anchorCompounds = new Set((anchor.compounds ?? []).map((compound) => compound.name.toLowerCase()));

  return ingredients
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => {
      const benefitOverlap = (candidate.benefits ?? []).filter((benefit) =>
        anchorBenefits.has(benefit.toLowerCase())
      ).length;

      const traditionOverlap = (candidate.traditions ?? []).filter((tradition) =>
        anchorTraditions.has(tradition.name.toLowerCase())
      ).length;

      const compoundOverlap = (candidate.compounds ?? []).filter((compound) =>
        anchorCompounds.has(compound.name.toLowerCase())
      ).length;

      const alkalineAffinity =
        anchor.alkaline_rating && candidate.alkaline_rating && anchor.alkaline_rating === candidate.alkaline_rating
          ? 1
          : 0;

      const score = benefitOverlap * 3 + traditionOverlap * 2 + compoundOverlap * 2 + alkalineAffinity;
      return { candidate, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}

export const categories = [
  ...new Set(ingredients.map((i) => i.category)),
] as string[];

export const alkalineRatings = [
  "alkaline",
  "mildly_alkaline",
  "neutral",
  "mildly_acidic",
  "acidic",
] as const;
