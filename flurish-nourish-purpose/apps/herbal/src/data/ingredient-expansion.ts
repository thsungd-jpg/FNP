import type {
  AlkalineRating,
  HerbalIngredientData,
  Ingredient,
  IngredientCategory,
} from "@fnp/types";

type ExpansionIngredient = Ingredient & {
  herbal?: Partial<HerbalIngredientData>;
};

type BotanicalRow = {
  slug: string;
  name: string;
  scientific: string;
  family: string;
  origins: string[];
  tradition: string;
  traditionUse: string;
  benefits: string[];
  compounds: string[];
};

const DATA_DATE = "2026-03-08";

const formOrder = ["primary", "extract", "superfood", "oil"] as const;

const categoryDefaults: Record<
  "herb" | "root" | "fruit" | "seed" | "fungus",
  { phValue: number; alkalineRating: AlkalineRating }
> = {
  herb: { phValue: 7.8, alkalineRating: "mildly_alkaline" },
  root: { phValue: 7.6, alkalineRating: "mildly_alkaline" },
  fruit: { phValue: 6.4, alkalineRating: "neutral" },
  seed: { phValue: 7.1, alkalineRating: "neutral" },
  fungus: { phValue: 7.4, alkalineRating: "mildly_alkaline" },
};

function toId(index: number): string {
  return `ing-${String(index + 101).padStart(3, "0")}`;
}

function sentenceCaseCategory(category: IngredientCategory): string {
  return category.replace(/_/g, " ");
}

function buildSlug(baseSlug: string, form: (typeof formOrder)[number]): string {
  if (form === "primary") return `${baseSlug}-whole`;
  if (form === "superfood") return `${baseSlug}-powder`;
  return `${baseSlug}-${form}`;
}

function buildName(baseName: string, form: (typeof formOrder)[number]): string {
  if (form === "primary") return baseName;
  if (form === "extract") return `${baseName} Extract`;
  if (form === "superfood") return `${baseName} Powder`;
  return `${baseName} Infused Oil`;
}

function buildCategory(
  baseCategory: "herb" | "root" | "fruit" | "seed" | "fungus",
  form: (typeof formOrder)[number],
): IngredientCategory {
  if (form === "primary") return baseCategory;
  if (form === "extract") return "extract";
  if (form === "superfood") return "superfood";
  return "oil";
}

function buildDescription(
  row: BotanicalRow,
  baseCategory: "herb" | "root" | "fruit" | "seed" | "fungus",
  form: (typeof formOrder)[number],
): string {
  const base = `${row.name} is a ${sentenceCaseCategory(baseCategory)} used in ${row.tradition.toLowerCase()} for ${row.traditionUse.toLowerCase()}.`;

  if (form === "extract") {
    return `${base} This concentrated extract format is favored when consistent dosing and broad-spectrum phytochemical delivery are desired.`;
  }

  if (form === "superfood") {
    return `${base} In powdered form it is commonly blended into smoothies, porridges, broths, and daily restorative tonics.`;
  }

  if (form === "oil") {
    return `${base} As an infused oil it is valued for topical rituals, massage applications, and lipid-based formulation work.`;
  }

  return `${base} It remains a core whole-plant ingredient for teas, decoctions, culinary medicine, and traditional protocols.`;
}

function buildPreparationMethods(
  category: IngredientCategory,
  form: (typeof formOrder)[number],
) {
  if (form === "extract") {
    return [
      {
        method: "Tincture",
        instructions:
          "Use a clearly labeled extract ratio and take in water, tea, or glycerin according to practitioner guidance.",
        dosage_guidance: "Begin low and titrate gradually.",
      },
    ];
  }

  if (form === "superfood") {
    return [
      {
        method: "Powder",
        instructions:
          "Blend into smoothies, mineral broths, porridges, or warm tonics until fully dispersed.",
        dosage_guidance: "Start with 1/2 to 1 teaspoon daily.",
      },
    ];
  }

  if (form === "oil") {
    return [
      {
        method: "Infused Oil",
        instructions:
          "Warm gently into a carrier oil infusion or use in massage, scalp applications, or salve bases.",
        dosage_guidance: "Primarily topical unless otherwise directed.",
      },
    ];
  }

  if (category === "root" || category === "fungus") {
    return [
      {
        method: "Decoction",
        instructions:
          "Simmer the dried material in water for 20 to 40 minutes, then strain before serving.",
        dosage_guidance: "1 to 2 cups daily as tolerated.",
      },
    ];
  }

  return [
    {
      method: "Infusion",
      instructions:
        "Steep in just-off-boiling water for 10 to 15 minutes with the vessel covered to protect aromatics.",
      dosage_guidance: "1 to 3 cups daily as needed.",
    },
  ];
}

function buildContraindications(form: (typeof formOrder)[number]) {
  if (form === "extract") {
    return [
      {
        description:
          "Concentrated extracts can potentiate medications or intensify constitutional effects; review with a clinician if using prescriptions.",
        severity: "moderate" as const,
      },
    ];
  }

  if (form === "oil") {
    return [
      {
        description:
          "Patch test before liberal topical use and avoid oxidized oils with off odors or tacky texture.",
        severity: "mild" as const,
      },
    ];
  }

  return [
    {
      description:
        "Use professional guidance during pregnancy, lactation, or when combining with prescription medicines.",
      severity: "mild" as const,
    },
  ];
}

function buildQualityMarkers(form: (typeof formOrder)[number]) {
  const common = ["Identity verified", "Organically cultivated when possible"];

  if (form === "extract") {
    return [...common, "Labeled extraction ratio", "Lot-tested for contaminants"];
  }

  if (form === "superfood") {
    return [...common, "Low-temperature dried", "Free of fillers or sweeteners"];
  }

  if (form === "oil") {
    return [...common, "Fresh carrier base", "Stored away from heat and light"];
  }

  return [...common, "Aroma and color intact"];
}

function expandRows(
  rows: BotanicalRow[],
  baseCategory: "herb" | "root" | "fruit" | "seed" | "fungus",
): ExpansionIngredient[] {
  return rows.flatMap((row) =>
    formOrder.map((form) => {
      const category = buildCategory(baseCategory, form);
      const defaults = categoryDefaults[baseCategory];

      return {
        id: "",
        slug: buildSlug(row.slug, form),
        name_common: buildName(row.name, form),
        name_scientific: row.scientific,
        category,
        description: buildDescription(row, baseCategory, form),
        plant_family: row.family,
        geographic_origin: row.origins,
        ph_value: form === "oil" ? defaults.phValue - 0.4 : defaults.phValue,
        alkaline_rating:
          form === "extract" && defaults.alkalineRating === "neutral"
            ? "mildly_alkaline"
            : defaults.alkalineRating,
        traditions: [
          {
            name: row.tradition,
            description: `${row.name} is used for ${row.traditionUse.toLowerCase()}.`,
          },
        ],
        compounds: row.compounds.map((name) => ({ name })),
        benefits:
          form === "extract"
            ? [...row.benefits, "Concentrated protocol support"]
            : form === "superfood"
              ? [...row.benefits, "Daily nutritive support"]
              : form === "oil"
                ? [...row.benefits, "Topical ritual support"]
                : row.benefits,
        contraindications: buildContraindications(form),
        editions: form === "oil" ? ["herbal", "cosmetology"] : ["herbal"],
        status: "published",
        created_at: DATA_DATE,
        updated_at: DATA_DATE,
        herbal: {
          preparation_methods: buildPreparationMethods(category, form),
          quality_markers: buildQualityMarkers(form),
          sourcing_guidance: "Favor recent harvest dates, transparent sourcing, and contaminant testing where available.",
        },
      };
    }),
  );
}

const herbRows: BotanicalRow[] = [
  { slug: "nettle", name: "Nettle Leaf", scientific: "Urtica dioica", family: "Urticaceae", origins: ["Europe", "North America", "West Asia"], tradition: "Western Herbalism", traditionUse: "mineral replenishment, seasonal cleansing, and hair vitality", benefits: ["Mineral replenishment", "Kidney support", "Hair vitality"], compounds: ["Chlorophyll", "Silica", "Iron"] },
  { slug: "red-clover", name: "Red Clover Blossom", scientific: "Trifolium pratense", family: "Fabaceae", origins: ["Europe", "North America"], tradition: "Eclectic Herbalism", traditionUse: "lymphatic support and skin purification", benefits: ["Lymph movement", "Skin clarity", "Gentle alterative support"], compounds: ["Isoflavones", "Coumarins"] },
  { slug: "chickweed", name: "Chickweed", scientific: "Stellaria media", family: "Caryophyllaceae", origins: ["Europe", "North America"], tradition: "Folk Herbalism", traditionUse: "cooling irritated tissues and moistening dry constitutions", benefits: ["Cooling support", "Skin comfort", "Gentle mineralization"], compounds: ["Saponins", "Vitamin C"] },
  { slug: "cleavers", name: "Cleavers", scientific: "Galium aparine", family: "Rubiaceae", origins: ["Europe", "North America"], tradition: "Western Herbalism", traditionUse: "lymphatic drainage and spring cleansing", benefits: ["Lymphatic support", "Urinary comfort", "Spring tonic use"], compounds: ["Iridoids", "Silica"] },
  { slug: "plantain-leaf", name: "Plantain Leaf", scientific: "Plantago major", family: "Plantaginaceae", origins: ["Europe", "North America", "Asia"], tradition: "European Folk Medicine", traditionUse: "wound support and soothing inflamed tissues", benefits: ["Tissue soothing", "Topical support", "Respiratory comfort"], compounds: ["Aucubin", "Mucilage"] },
  { slug: "yarrow", name: "Yarrow", scientific: "Achillea millefolium", family: "Asteraceae", origins: ["Europe", "Asia", "North America"], tradition: "European Herbalism", traditionUse: "circulation support and fever-stage sweating protocols", benefits: ["Circulatory support", "Fever support", "Digestive bitter action"], compounds: ["Sesquiterpene lactones", "Flavonoids"] },
  { slug: "skullcap", name: "Skullcap", scientific: "Scutellaria lateriflora", family: "Lamiaceae", origins: ["North America"], tradition: "American Eclectic Medicine", traditionUse: "nervous system calming and overthinking relief", benefits: ["Nervous system calming", "Sleep support", "Tension relief"], compounds: ["Baicalin", "Flavonoids"] },
  { slug: "motherwort", name: "Motherwort", scientific: "Leonurus cardiaca", family: "Lamiaceae", origins: ["Europe", "Asia", "North America"], tradition: "Wise Woman Herbalism", traditionUse: "emotional grounding and cardiovascular settling", benefits: ["Emotional grounding", "Cycle comfort", "Heart support"], compounds: ["Leonurine", "Bitter glycosides"] },
  { slug: "damiana", name: "Damiana", scientific: "Turnera diffusa", family: "Passifloraceae", origins: ["Mexico", "Central America", "Caribbean"], tradition: "Mesoamerican Herbalism", traditionUse: "mood elevation and sensual vitality", benefits: ["Mood lift", "Libido support", "Stress resilience"], compounds: ["Apigenin", "Volatile oils"] },
  { slug: "oatstraw", name: "Oatstraw", scientific: "Avena sativa", family: "Poaceae", origins: ["Europe", "North America"], tradition: "Nervine Tonic Tradition", traditionUse: "rebuilding depleted nerves and mineral reserves", benefits: ["Nervine restoration", "Mineral support", "Stress recovery"], compounds: ["Silica", "B vitamins"] },
  { slug: "raspberry-leaf", name: "Raspberry Leaf", scientific: "Rubus idaeus", family: "Rosaceae", origins: ["Europe", "North America"], tradition: "Midwifery Herbalism", traditionUse: "uterine tone and reproductive nourishment", benefits: ["Cycle support", "Mineral nourishment", "Astringent toning"], compounds: ["Fragarine", "Tannins"] },
  { slug: "lemon-verbena", name: "Lemon Verbena", scientific: "Aloysia citrodora", family: "Verbenaceae", origins: ["South America", "Mediterranean"], tradition: "Mediterranean Herbalism", traditionUse: "digestive ease and aromatic relaxation", benefits: ["Digestive comfort", "Calming aroma", "Post-meal ease"], compounds: ["Citral", "Verbascoside"] },
  { slug: "agrimony", name: "Agrimony", scientific: "Agrimonia eupatoria", family: "Rosaceae", origins: ["Europe", "Western Asia"], tradition: "Western Herbalism", traditionUse: "digestive astringency and energetic boundary support", benefits: ["Digestive tone", "Loose stool support", "Mouth-throat support"], compounds: ["Tannins", "Silica"] },
  { slug: "hyssop", name: "Hyssop", scientific: "Hyssopus officinalis", family: "Lamiaceae", origins: ["Mediterranean", "West Asia"], tradition: "Biblical and Mediterranean Herbalism", traditionUse: "respiratory clearing and aromatic purification", benefits: ["Respiratory support", "Throat clearing", "Aromatic stimulation"], compounds: ["Pinocamphone", "Rosmarinic acid"] },
  { slug: "horehound", name: "Horehound", scientific: "Marrubium vulgare", family: "Lamiaceae", origins: ["Europe", "North Africa", "West Asia"], tradition: "Apothecary Herbalism", traditionUse: "productive coughs and sluggish digestion", benefits: ["Cough support", "Digestive bitter support", "Throat comfort"], compounds: ["Marrubiin", "Diterpenes"] },
  { slug: "mugwort", name: "Mugwort", scientific: "Artemisia vulgaris", family: "Asteraceae", origins: ["Europe", "Asia", "North America"], tradition: "East-West Folk Herbalism", traditionUse: "dream support and digestive warming", benefits: ["Dream support", "Digestive warming", "Menstrual comfort"], compounds: ["Artemisinin-related sesquiterpenes", "Volatile oils"] },
  { slug: "vervain", name: "Vervain", scientific: "Verbena officinalis", family: "Verbenaceae", origins: ["Europe", "North Africa", "West Asia"], tradition: "Nervine Western Herbalism", traditionUse: "tense necks, overwork, and emotional constriction", benefits: ["Tension release", "Mood support", "Digestive bitter action"], compounds: ["Iridoid glycosides", "Verbenalin"] },
  { slug: "blue-vervain", name: "Blue Vervain", scientific: "Verbena hastata", family: "Verbenaceae", origins: ["North America"], tradition: "American Herbalism", traditionUse: "high-strung constitutions and nervous irritability", benefits: ["Nervous tension relief", "Mood settling", "Digestive support"], compounds: ["Iridoids", "Bitter principles"] },
  { slug: "gotu-kola", name: "Gotu Kola", scientific: "Centella asiatica", family: "Apiaceae", origins: ["India", "Sri Lanka", "Southeast Asia"], tradition: "Ayurveda", traditionUse: "cognitive longevity and connective tissue repair", benefits: ["Cognitive support", "Skin repair", "Circulatory support"], compounds: ["Asiaticoside", "Madecassoside"] },
  { slug: "bacopa", name: "Bacopa", scientific: "Bacopa monnieri", family: "Plantaginaceae", origins: ["India", "Australia", "Southeast Asia"], tradition: "Ayurveda", traditionUse: "memory, calm focus, and mental endurance", benefits: ["Memory support", "Calm focus", "Stress resilience"], compounds: ["Bacosides", "Saponins"] },
  { slug: "jiaogulan", name: "Jiaogulan", scientific: "Gynostemma pentaphyllum", family: "Cucurbitaceae", origins: ["China", "Thailand", "Vietnam"], tradition: "Traditional Chinese Medicine", traditionUse: "adaptogenic stamina and metabolic resilience", benefits: ["Adaptogenic support", "Metabolic balance", "Cardiovascular support"], compounds: ["Gypenosides", "Flavonoids"] },
  { slug: "epazote", name: "Epazote", scientific: "Dysphania ambrosioides", family: "Amaranthaceae", origins: ["Mexico", "Central America", "South America"], tradition: "Mesoamerican Herbalism", traditionUse: "digestive pungency and culinary carminative support", benefits: ["Carminative support", "Digestive warmth", "Culinary tonic use"], compounds: ["Ascaridole", "Monoterpenes"] },
  { slug: "papalo", name: "Papalo", scientific: "Porophyllum ruderale", family: "Asteraceae", origins: ["Mexico", "Central America"], tradition: "Mexican Traditional Food Medicine", traditionUse: "fresh digestive stimulation and mineral-rich greens use", benefits: ["Digestive stimulation", "Mineral greens support", "Fresh culinary tonic use"], compounds: ["Sesquiterpenes", "Polyphenols"] },
  { slug: "lemongrass", name: "Lemongrass", scientific: "Cymbopogon citratus", family: "Poaceae", origins: ["India", "Southeast Asia", "Caribbean"], tradition: "Caribbean Bush Medicine", traditionUse: "digestive clearing and aromatic fever support", benefits: ["Digestive ease", "Aromatic clarity", "Circulatory warmth"], compounds: ["Citral", "Geraniol"] },
  { slug: "catnip", name: "Catnip", scientific: "Nepeta cataria", family: "Lamiaceae", origins: ["Europe", "North America"], tradition: "Children's Herbalism", traditionUse: "settling digestion and softening nervous irritability", benefits: ["Digestive comfort", "Gentle calming", "Fever support"], compounds: ["Nepetalactone", "Rosmarinic acid"] },
  { slug: "wood-betony", name: "Wood Betony", scientific: "Stachys officinalis", family: "Lamiaceae", origins: ["Europe", "Western Asia"], tradition: "Traditional Western Herbalism", traditionUse: "head tension, overwork, and digestive constriction", benefits: ["Head tension relief", "Nervous system support", "Digestive support"], compounds: ["Tannins", "Phenylethanoid glycosides"] },
  { slug: "self-heal", name: "Self-Heal", scientific: "Prunella vulgaris", family: "Lamiaceae", origins: ["Europe", "Asia", "North America"], tradition: "Folk Herbalism", traditionUse: "wound support and cooling inflammatory states", benefits: ["Cooling support", "Throat comfort", "Topical support"], compounds: ["Rosmarinic acid", "Triterpenes"] },
  { slug: "usnea", name: "Usnea", scientific: "Usnea barbata", family: "Parmeliaceae", origins: ["North America", "Europe", "Asia"], tradition: "Forest Medicine", traditionUse: "antimicrobial topical work and throat support", benefits: ["Topical cleansing", "Respiratory support", "Throat comfort"], compounds: ["Usnic acid", "Polyphenols"] },
  { slug: "bee-balm", name: "Bee Balm", scientific: "Monarda fistulosa", family: "Lamiaceae", origins: ["North America"], tradition: "Indigenous North American Herbalism", traditionUse: "warming colds, digestive stagnation, and aromatic steam therapy", benefits: ["Aromatic respiratory support", "Digestive stimulation", "Sweat support"], compounds: ["Thymol", "Carvacrol"] },
  { slug: "sweet-annie", name: "Sweet Annie", scientific: "Artemisia annua", family: "Asteraceae", origins: ["China", "Southeast Asia"], tradition: "Traditional Chinese Medicine", traditionUse: "cooling heat and intermittent fever patterns", benefits: ["Cooling support", "Immune support", "Digestive bitter action"], compounds: ["Artemisinin", "Flavonoids"] },
];

const rootRows: BotanicalRow[] = [
  { slug: "maca", name: "Maca Root", scientific: "Lepidium meyenii", family: "Brassicaceae", origins: ["Peru", "Andes"], tradition: "Andean Food Medicine", traditionUse: "stamina, fertility, and endocrine nourishment", benefits: ["Energy support", "Hormonal resilience", "Fertility nourishment"], compounds: ["Macamides", "Glucosinolates"] },
  { slug: "astragalus", name: "Astragalus Root", scientific: "Astragalus membranaceus", family: "Fabaceae", origins: ["China", "Mongolia"], tradition: "Traditional Chinese Medicine", traditionUse: "defensive qi support and recovery from depletion", benefits: ["Immune resilience", "Energy recovery", "Adaptogenic support"], compounds: ["Astragalosides", "Polysaccharides"] },
  { slug: "codonopsis", name: "Codonopsis Root", scientific: "Codonopsis pilosula", family: "Campanulaceae", origins: ["China", "Korea"], tradition: "Traditional Chinese Medicine", traditionUse: "gentle qi tonification and digestive weakness", benefits: ["Digestive tone", "Gentle energy support", "Fluid nourishment"], compounds: ["Saponins", "Polysaccharides"] },
  { slug: "shatavari", name: "Shatavari Root", scientific: "Asparagus racemosus", family: "Asparagaceae", origins: ["India", "Nepal", "Sri Lanka"], tradition: "Ayurveda", traditionUse: "women's tonic use and moistening restorative support", benefits: ["Hormonal nourishment", "Digestive soothing", "Cooling adaptogenic support"], compounds: ["Shatavarins", "Saponins"] },
  { slug: "eleuthero", name: "Eleuthero Root", scientific: "Eleutherococcus senticosus", family: "Araliaceae", origins: ["Siberia", "China", "Korea"], tradition: "Russian and East Asian Herbalism", traditionUse: "endurance and stress adaptation", benefits: ["Stress resilience", "Endurance support", "Recovery support"], compounds: ["Eleutherosides", "Lignans"] },
  { slug: "rehmannia", name: "Rehmannia Root", scientific: "Rehmannia glutinosa", family: "Orobanchaceae", origins: ["China"], tradition: "Traditional Chinese Medicine", traditionUse: "yin nourishment and deep restoration", benefits: ["Restorative support", "Fluid nourishment", "Hormonal balance"], compounds: ["Iridoid glycosides", "Catalpol"] },
  { slug: "fo-ti", name: "Fo-Ti Root", scientific: "Polygonum multiflorum", family: "Polygonaceae", origins: ["China"], tradition: "Traditional Chinese Medicine", traditionUse: "longevity practice and blood-essence tonification", benefits: ["Longevity support", "Hair vitality", "Blood nourishment"], compounds: ["Stilbenes", "Anthraquinones"] },
  { slug: "osha", name: "Osha Root", scientific: "Ligusticum porteri", family: "Apiaceae", origins: ["Rocky Mountains", "North America"], tradition: "Southwestern Herbalism", traditionUse: "respiratory defense and mountain cold support", benefits: ["Respiratory resilience", "Immune support", "Circulatory warmth"], compounds: ["Ligustilide", "Volatile oils"] },
  { slug: "elecampane", name: "Elecampane Root", scientific: "Inula helenium", family: "Asteraceae", origins: ["Europe", "West Asia"], tradition: "Apothecary Tradition", traditionUse: "deep coughs and damp digestive states", benefits: ["Respiratory support", "Digestive bitters", "Mucus clearing"], compounds: ["Inulin", "Alantolactone"] },
  { slug: "gentian", name: "Gentian Root", scientific: "Gentiana lutea", family: "Gentianaceae", origins: ["Europe"], tradition: "European Bitter Tradition", traditionUse: "digestive awakening and bile stimulation", benefits: ["Digestive awakening", "Liver support", "Appetite support"], compounds: ["Gentiopicroside", "Amarogentin"] },
  { slug: "wild-yam", name: "Wild Yam Root", scientific: "Dioscorea villosa", family: "Dioscoreaceae", origins: ["North America"], tradition: "Eclectic Herbalism", traditionUse: "spasm relief and cycle discomfort support", benefits: ["Cycle support", "Smooth muscle comfort", "Digestive cramp support"], compounds: ["Diosgenin", "Steroidal saponins"] },
  { slug: "solomons-seal", name: "Solomon's Seal Root", scientific: "Polygonatum biflorum", family: "Asparagaceae", origins: ["North America", "Asia"], tradition: "Traditional Western Herbalism", traditionUse: "connective tissue support and dryness", benefits: ["Joint support", "Tissue moistening", "Recovery support"], compounds: ["Mucilage", "Saponins"] },
  { slug: "peony-root", name: "White Peony Root", scientific: "Paeonia lactiflora", family: "Paeoniaceae", origins: ["China", "Mongolia"], tradition: "Traditional Chinese Medicine", traditionUse: "blood nourishment and liver yin support", benefits: ["Cycle support", "Cramp reduction", "Nervous system settling"], compounds: ["Paeoniflorin", "Tannins"] },
  { slug: "kudzu-root", name: "Kudzu Root", scientific: "Pueraria lobata", family: "Fabaceae", origins: ["China", "Japan"], tradition: "Traditional Chinese Medicine", traditionUse: "neck tension, thirst, and alcohol recovery", benefits: ["Neck tension relief", "Hydration support", "Recovery support"], compounds: ["Puerarin", "Isoflavones"] },
  { slug: "chicory-root", name: "Chicory Root", scientific: "Cichorium intybus", family: "Asteraceae", origins: ["Europe", "North Africa", "West Asia"], tradition: "European Food Herbalism", traditionUse: "liver support and prebiotic nourishment", benefits: ["Liver support", "Prebiotic support", "Digestive bitters"], compounds: ["Inulin", "Sesquiterpene lactones"] },
  { slug: "orris-root", name: "Orris Root", scientific: "Iris germanica", family: "Iridaceae", origins: ["Mediterranean", "Europe"], tradition: "Traditional Perfumery and Herbalism", traditionUse: "aromatic grounding and respiratory scent work", benefits: ["Aromatic support", "Respiratory scent ritual", "Mood grounding"], compounds: ["Irone", "Volatile oils"] },
  { slug: "vetiver-root", name: "Vetiver Root", scientific: "Chrysopogon zizanioides", family: "Poaceae", origins: ["India", "Haiti", "Indonesia"], tradition: "Ayurveda", traditionUse: "cooling the system and steadying the mind", benefits: ["Cooling support", "Grounding support", "Aromatic calm"], compounds: ["Vetiverol", "Sesquiterpenes"] },
  { slug: "oregon-grape-root", name: "Oregon Grape Root", scientific: "Mahonia aquifolium", family: "Berberidaceae", origins: ["Pacific Northwest", "North America"], tradition: "North American Herbalism", traditionUse: "skin-liver axis support and bitter detoxification", benefits: ["Skin clarity", "Digestive bitters", "Microbial balance support"], compounds: ["Berberine", "Protoberberines"] },
  { slug: "barberry-root", name: "Barberry Root", scientific: "Berberis vulgaris", family: "Berberidaceae", origins: ["Europe", "North Africa", "West Asia"], tradition: "European and Persian Herbalism", traditionUse: "bitter liver support and microbial balance", benefits: ["Liver support", "Digestive support", "Microbial balance support"], compounds: ["Berberine", "Berbamine"] },
  { slug: "galangal", name: "Galangal Root", scientific: "Alpinia galanga", family: "Zingiberaceae", origins: ["Southeast Asia"], tradition: "Thai and Indonesian Herbalism", traditionUse: "warming digestion and aromatic circulation", benefits: ["Digestive warmth", "Circulatory support", "Respiratory aroma support"], compounds: ["Galangin", "Essential oils"] },
  { slug: "spikenard", name: "Spikenard Root", scientific: "Aralia racemosa", family: "Araliaceae", origins: ["North America"], tradition: "American Herbalism", traditionUse: "deep lung support and exhausted constitutions", benefits: ["Respiratory support", "Calming support", "Recovery support"], compounds: ["Saponins", "Resins"] },
  { slug: "black-cohosh", name: "Black Cohosh Root", scientific: "Actaea racemosa", family: "Ranunculaceae", origins: ["North America"], tradition: "Eclectic Women's Herbalism", traditionUse: "cycle transitions and musculoskeletal tension", benefits: ["Cycle transition support", "Tension relief", "Menopausal support"], compounds: ["Triterpene glycosides", "Phenolics"] },
  { slug: "dong-quai", name: "Dong Quai Root", scientific: "Angelica sinensis", family: "Apiaceae", origins: ["China"], tradition: "Traditional Chinese Medicine", traditionUse: "blood building and cycle support", benefits: ["Blood nourishment", "Cycle support", "Circulatory support"], compounds: ["Ferulic acid", "Ligustilide"] },
  { slug: "japanese-knotweed", name: "Japanese Knotweed Root", scientific: "Reynoutria japonica", family: "Polygonaceae", origins: ["Japan", "China", "Korea"], tradition: "East Asian Herbalism", traditionUse: "circulatory support and broad-spectrum polyphenol nourishment", benefits: ["Polyphenol support", "Joint support", "Circulatory resilience"], compounds: ["Resveratrol", "Emodin"] },
  { slug: "rhapontic-rhubarb", name: "Rhapontic Rhubarb Root", scientific: "Rheum rhaponticum", family: "Polygonaceae", origins: ["Central Asia", "Europe"], tradition: "Women's Herbal Support", traditionUse: "midlife hormonal easing and cooling support", benefits: ["Cycle transition support", "Mood support", "Gentle cooling support"], compounds: ["Rhaponticin", "Stilbenes"] },
];

const fruitRows: BotanicalRow[] = [
  { slug: "amla", name: "Amla", scientific: "Phyllanthus emblica", family: "Phyllanthaceae", origins: ["India", "Sri Lanka"], tradition: "Ayurveda", traditionUse: "rasayana longevity and cooling antioxidant nourishment", benefits: ["Antioxidant support", "Hair vitality", "Digestive cooling"], compounds: ["Vitamin C", "Emblicanins"] },
  { slug: "camu-camu", name: "Camu Camu", scientific: "Myrciaria dubia", family: "Myrtaceae", origins: ["Peru", "Brazil", "Amazon Basin"], tradition: "Amazonian Food Medicine", traditionUse: "vitamin C replenishment and immune resilience", benefits: ["Immune support", "Antioxidant support", "Collagen support"], compounds: ["Vitamin C", "Anthocyanins"] },
  { slug: "acerola", name: "Acerola Cherry", scientific: "Malpighia emarginata", family: "Malpighiaceae", origins: ["Caribbean", "Central America", "Brazil"], tradition: "Caribbean Bush Medicine", traditionUse: "immune fortification and recovery support", benefits: ["Immune support", "Collagen support", "Recovery support"], compounds: ["Vitamin C", "Carotenoids"] },
  { slug: "baobab-fruit", name: "Baobab Fruit", scientific: "Adansonia digitata", family: "Malvaceae", origins: ["Sub-Saharan Africa"], tradition: "African Food Herbalism", traditionUse: "electrolyte repletion and digestive nourishment", benefits: ["Mineral support", "Prebiotic support", "Hydration support"], compounds: ["Vitamin C", "Pectin"] },
  { slug: "bilberry", name: "Bilberry", scientific: "Vaccinium myrtillus", family: "Ericaceae", origins: ["Europe", "Northern Asia"], tradition: "European Berry Medicine", traditionUse: "vision support and capillary integrity", benefits: ["Eye support", "Circulatory support", "Antioxidant support"], compounds: ["Anthocyanins", "Tannins"] },
  { slug: "aronia", name: "Aronia Berry", scientific: "Aronia melanocarpa", family: "Rosaceae", origins: ["North America", "Eastern Europe"], tradition: "Functional Food Medicine", traditionUse: "deep antioxidant replenishment and vascular support", benefits: ["Antioxidant density", "Vascular support", "Immune support"], compounds: ["Anthocyanins", "Proanthocyanidins"] },
  { slug: "maqui", name: "Maqui Berry", scientific: "Aristotelia chilensis", family: "Elaeocarpaceae", origins: ["Chile", "Patagonia"], tradition: "Mapuche Tradition", traditionUse: "antioxidant resilience and inflammatory balance", benefits: ["Antioxidant support", "Recovery support", "Metabolic support"], compounds: ["Delphinidins", "Anthocyanins"] },
  { slug: "sea-buckthorn", name: "Sea Buckthorn Berry", scientific: "Hippophae rhamnoides", family: "Elaeagnaceae", origins: ["Tibet", "Mongolia", "Eastern Europe"], tradition: "Tibetan and Eurasian Herbalism", traditionUse: "skin nourishment and mucosal repair", benefits: ["Skin support", "Mucosal support", "Antioxidant support"], compounds: ["Palmitoleic acid", "Carotenoids"] },
  { slug: "noni", name: "Noni Fruit", scientific: "Morinda citrifolia", family: "Rubiaceae", origins: ["Polynesia", "Caribbean", "Southeast Asia"], tradition: "Polynesian Herbalism", traditionUse: "resilience during depletion and digestive stagnation", benefits: ["Digestive support", "Recovery support", "Immune support"], compounds: ["Iridoids", "Scopoletin"] },
  { slug: "mangosteen", name: "Mangosteen", scientific: "Garcinia mangostana", family: "Clusiaceae", origins: ["Southeast Asia"], tradition: "Southeast Asian Herbalism", traditionUse: "heat-clearing antioxidant support and skin harmony", benefits: ["Antioxidant support", "Skin clarity", "Cooling support"], compounds: ["Xanthones", "Anthocyanins"] },
  { slug: "black-currant", name: "Black Currant", scientific: "Ribes nigrum", family: "Grossulariaceae", origins: ["Europe", "Northern Asia"], tradition: "European Berry Herbalism", traditionUse: "immune resilience and eye support", benefits: ["Immune support", "Eye support", "Joint comfort"], compounds: ["Anthocyanins", "Gamma-linolenic acid"] },
  { slug: "schisandra", name: "Schisandra Berry", scientific: "Schisandra chinensis", family: "Schisandraceae", origins: ["China", "Korea", "Russia"], tradition: "Traditional Chinese Medicine", traditionUse: "five-flavor adaptogenic protection and liver resilience", benefits: ["Adaptogenic support", "Liver support", "Focus support"], compounds: ["Schisandrins", "Lignans"] },
  { slug: "goji", name: "Goji Berry", scientific: "Lycium barbarum", family: "Solanaceae", origins: ["China", "Tibet"], tradition: "Traditional Chinese Medicine", traditionUse: "jing nourishment and eye vitality", benefits: ["Eye support", "Adaptogenic support", "Immune support"], compounds: ["Zeaxanthin", "Polysaccharides"] },
  { slug: "hawthorn-berry", name: "Hawthorn Berry", scientific: "Crataegus monogyna", family: "Rosaceae", origins: ["Europe", "North America"], tradition: "Cardiotonic Herbalism", traditionUse: "heart nourishment and emotional steadiness", benefits: ["Heart support", "Circulatory support", "Emotional support"], compounds: ["Procyanidins", "Flavonoids"] },
  { slug: "lucuma", name: "Lucuma", scientific: "Pouteria lucuma", family: "Sapotaceae", origins: ["Peru", "Andes"], tradition: "Andean Food Medicine", traditionUse: "gentle mineral nourishment and low-glycemic sweetening", benefits: ["Mineral support", "Energy support", "Culinary nourishment"], compounds: ["Carotenoids", "Polyphenols"] },
  { slug: "juniper-berry", name: "Juniper Berry", scientific: "Juniperus communis", family: "Cupressaceae", origins: ["Europe", "North America", "Asia"], tradition: "European Herbalism", traditionUse: "digestive warming and urinary stimulation", benefits: ["Digestive support", "Urinary support", "Aromatic cleansing support"], compounds: ["Terpenes", "Juniperin"] },
  { slug: "chokecherry", name: "Chokecherry", scientific: "Prunus virginiana", family: "Rosaceae", origins: ["North America"], tradition: "Indigenous Food Medicine", traditionUse: "winter nourishment and astringent berry support", benefits: ["Antioxidant support", "Digestive astringency", "Traditional food medicine support"], compounds: ["Anthocyanins", "Tannins"] },
  { slug: "rowan-berry", name: "Rowan Berry", scientific: "Sorbus aucuparia", family: "Rosaceae", origins: ["Europe", "Northern Asia"], tradition: "Northern European Herbalism", traditionUse: "seasonal tonics and preserving nutrient-dense fruit", benefits: ["Antioxidant support", "Digestive support", "Seasonal nourishment"], compounds: ["Sorbic acid", "Carotenoids"] },
  { slug: "rosehip", name: "Rosehip", scientific: "Rosa canina", family: "Rosaceae", origins: ["Europe", "Western Asia"], tradition: "European Folk Medicine", traditionUse: "winter vitamin support and connective tissue resilience", benefits: ["Vitamin C support", "Joint support", "Collagen support"], compounds: ["Vitamin C", "Carotenoids"] },
  { slug: "medlar", name: "Medlar", scientific: "Mespilus germanica", family: "Rosaceae", origins: ["Southwest Asia", "Europe"], tradition: "Old World Orchard Medicine", traditionUse: "gentle astringency and post-harvest nourishment", benefits: ["Digestive support", "Seasonal nourishment", "Polyphenol support"], compounds: ["Tannins", "Polyphenols"] },
];

const seedRows: BotanicalRow[] = [
  { slug: "black-cumin", name: "Black Cumin Seed", scientific: "Nigella sativa", family: "Ranunculaceae", origins: ["Middle East", "North Africa", "South Asia"], tradition: "Prophetic and Unani Medicine", traditionUse: "broad-spectrum vitality and respiratory resilience", benefits: ["Immune support", "Respiratory support", "Digestive support"], compounds: ["Thymoquinone", "Nigellone"] },
  { slug: "fenugreek", name: "Fenugreek Seed", scientific: "Trigonella foenum-graecum", family: "Fabaceae", origins: ["Mediterranean", "India", "North Africa"], tradition: "Ayurveda and Unani", traditionUse: "digestive warming and metabolic nourishment", benefits: ["Digestive support", "Blood sugar support", "Lactation support"], compounds: ["Trigonelline", "Diosgenin"] },
  { slug: "ajwain", name: "Ajwain Seed", scientific: "Trachyspermum ammi", family: "Apiaceae", origins: ["India", "Pakistan", "Iran"], tradition: "Ayurveda", traditionUse: "carminative warming and post-meal support", benefits: ["Carminative support", "Digestive warming", "Bloating relief"], compounds: ["Thymol", "Terpenes"] },
  { slug: "cumin-seed", name: "Cumin Seed", scientific: "Cuminum cyminum", family: "Apiaceae", origins: ["Mediterranean", "Middle East", "India"], tradition: "Traditional Food Herbalism", traditionUse: "digestive fire and mineral-rich cooking", benefits: ["Digestive support", "Culinary mineral support", "Carminative support"], compounds: ["Cuminaldehyde", "Terpenes"] },
  { slug: "coriander-seed", name: "Coriander Seed", scientific: "Coriandrum sativum", family: "Apiaceae", origins: ["Mediterranean", "Southwest Asia"], tradition: "Ayurveda", traditionUse: "cooling digestion and urinary comfort", benefits: ["Digestive ease", "Cooling support", "Urinary support"], compounds: ["Linalool", "Flavonoids"] },
  { slug: "dill-seed", name: "Dill Seed", scientific: "Anethum graveolens", family: "Apiaceae", origins: ["Mediterranean", "West Asia"], tradition: "Traditional Kitchen Medicine", traditionUse: "gas relief and aromatic digestion", benefits: ["Carminative support", "Digestive ease", "Fresh breath support"], compounds: ["Carvone", "Limonene"] },
  { slug: "caraway", name: "Caraway Seed", scientific: "Carum carvi", family: "Apiaceae", origins: ["Europe", "West Asia"], tradition: "European Herbalism", traditionUse: "digestive spasm relief and milk production support", benefits: ["Bloating relief", "Digestive support", "Lactation support"], compounds: ["Carvone", "Limonene"] },
  { slug: "celery-seed", name: "Celery Seed", scientific: "Apium graveolens", family: "Apiaceae", origins: ["Mediterranean", "Europe"], tradition: "Western Herbalism", traditionUse: "urinary drainage and joint comfort", benefits: ["Urinary support", "Joint support", "Digestive stimulation"], compounds: ["Apigenin", "Phthalides"] },
  { slug: "pumpkin-seed", name: "Pumpkin Seed", scientific: "Cucurbita pepo", family: "Cucurbitaceae", origins: ["North America", "Central America"], tradition: "Traditional Food Medicine", traditionUse: "mineral nourishment and prostate support", benefits: ["Mineral support", "Prostate support", "Nervous system support"], compounds: ["Zinc", "Phytosterols"] },
  { slug: "sacha-inchi", name: "Sacha Inchi Seed", scientific: "Plukenetia volubilis", family: "Euphorbiaceae", origins: ["Peru", "Amazon Basin"], tradition: "Amazonian Food Medicine", traditionUse: "omega-rich nourishment and skin resilience", benefits: ["Omega support", "Skin support", "Anti-inflammatory nourishment"], compounds: ["Alpha-linolenic acid", "Tocopherols"] },
  { slug: "sesame-seed", name: "Sesame Seed", scientific: "Sesamum indicum", family: "Pedaliaceae", origins: ["India", "Africa", "Middle East"], tradition: "Ayurveda", traditionUse: "building tissues, lubrication, and mineral nourishment", benefits: ["Mineral support", "Lubrication support", "Bone support"], compounds: ["Sesamin", "Calcium"] },
  { slug: "perilla-seed", name: "Perilla Seed", scientific: "Perilla frutescens", family: "Lamiaceae", origins: ["China", "Korea", "Japan"], tradition: "East Asian Herbalism", traditionUse: "respiratory comfort and omega-rich nourishment", benefits: ["Respiratory support", "Omega support", "Skin support"], compounds: ["Rosmarinic acid", "Alpha-linolenic acid"] },
  { slug: "cardamom", name: "Cardamom Seed", scientific: "Elettaria cardamomum", family: "Zingiberaceae", origins: ["India", "Sri Lanka", "Guatemala"], tradition: "Ayurveda", traditionUse: "digestive uplift and aromatic clarity", benefits: ["Digestive comfort", "Breath support", "Mood uplift"], compounds: ["Cineole", "Terpinyl acetate"] },
  { slug: "anise-seed", name: "Anise Seed", scientific: "Pimpinella anisum", family: "Apiaceae", origins: ["Mediterranean", "West Asia"], tradition: "Mediterranean Herbalism", traditionUse: "digestive ease and cough support", benefits: ["Digestive comfort", "Cough support", "Carminative support"], compounds: ["Anethole", "Flavonoids"] },
  { slug: "hemp-seed", name: "Hemp Seed", scientific: "Cannabis sativa", family: "Cannabaceae", origins: ["Central Asia", "Europe", "North America"], tradition: "Traditional Food Medicine", traditionUse: "protein-rich nourishment and skin resilience", benefits: ["Protein support", "Skin support", "Omega support"], compounds: ["Gamma-linolenic acid", "Edestin"] },
];

const fungusRows: BotanicalRow[] = [
  { slug: "chaga", name: "Chaga Mushroom", scientific: "Inonotus obliquus", family: "Hymenochaetaceae", origins: ["Siberia", "Northern Europe", "Canada"], tradition: "Northern Forest Medicine", traditionUse: "deep antioxidant fortification and immune steadiness", benefits: ["Antioxidant support", "Immune resilience", "Recovery support"], compounds: ["Betulinic acid", "Melanins"] },
  { slug: "cordyceps", name: "Cordyceps Mushroom", scientific: "Cordyceps militaris", family: "Cordycipitaceae", origins: ["Tibet", "China", "Nepal"], tradition: "Traditional Chinese Medicine", traditionUse: "respiratory stamina and endurance support", benefits: ["Stamina support", "Respiratory support", "Recovery support"], compounds: ["Cordycepin", "Polysaccharides"] },
  { slug: "turkey-tail", name: "Turkey Tail Mushroom", scientific: "Trametes versicolor", family: "Polyporaceae", origins: ["Asia", "Europe", "North America"], tradition: "East-West Mycotherapy", traditionUse: "immune modulation and post-illness rebuilding", benefits: ["Immune support", "Gut support", "Recovery support"], compounds: ["PSK", "PSP"] },
  { slug: "maitake", name: "Maitake Mushroom", scientific: "Grifola frondosa", family: "Meripilaceae", origins: ["Japan", "China", "North America"], tradition: "Japanese Food Medicine", traditionUse: "metabolic balance and adaptive nourishment", benefits: ["Metabolic support", "Immune support", "Energy support"], compounds: ["Beta-glucans", "Ergosterol"] },
  { slug: "tremella", name: "Tremella Mushroom", scientific: "Tremella fuciformis", family: "Tremellaceae", origins: ["China", "Japan", "Southeast Asia"], tradition: "Traditional Chinese Medicine", traditionUse: "yin nourishment and skin hydration", benefits: ["Skin hydration", "Lung support", "Beauty support"], compounds: ["Polysaccharides", "Beta-glucans"] },
  { slug: "agaricus-blazei", name: "Agaricus Blazei", scientific: "Agaricus subrufescens", family: "Agaricaceae", origins: ["Brazil", "Japan"], tradition: "Integrative Mycotherapy", traditionUse: "immune restoration and resilience during depletion", benefits: ["Immune support", "Recovery support", "Metabolic support"], compounds: ["Beta-glucans", "Ergosterol"] },
  { slug: "mesima", name: "Mesima Mushroom", scientific: "Phellinus linteus", family: "Hymenochaetaceae", origins: ["Korea", "China", "Japan"], tradition: "East Asian Mycotherapy", traditionUse: "immune steadiness and constitutional strengthening", benefits: ["Immune support", "Recovery support", "Resilience support"], compounds: ["Polysaccharides", "Hispidin derivatives"] },
  { slug: "chlorella", name: "Chlorella", scientific: "Chlorella vulgaris", family: "Chlorellaceae", origins: ["Freshwater ecosystems worldwide"], tradition: "Modern Nutritional Herbalism", traditionUse: "chlorophyll-rich replenishment and detox support", benefits: ["Chlorophyll support", "Mineral support", "Detox support"], compounds: ["Chlorophyll", "Chlorella growth factor"] },
  { slug: "dulse", name: "Dulse", scientific: "Palmaria palmata", family: "Palmariaceae", origins: ["Atlantic Coast", "Ireland", "Canada"], tradition: "Atlantic Sea Vegetable Tradition", traditionUse: "trace mineral nourishment and savory daily tonics", benefits: ["Trace mineral support", "Thyroid nourishment", "Savory culinary support"], compounds: ["Iodine", "Potassium"] },
  { slug: "kelp", name: "Kelp", scientific: "Laminaria digitata", family: "Laminariaceae", origins: ["North Atlantic", "North Pacific"], tradition: "Coastal Food Medicine", traditionUse: "mineral density and thyroid support", benefits: ["Mineral support", "Thyroid support", "Electrolyte support"], compounds: ["Iodine", "Fucoidan"] },
];

const expandedProfiles = [
  ...expandRows(herbRows, "herb"),
  ...expandRows(rootRows, "root"),
  ...expandRows(fruitRows, "fruit"),
  ...expandRows(seedRows, "seed"),
  ...expandRows(fungusRows, "fungus"),
].map((entry, index) => ({
  ...entry,
  id: toId(index),
}));

export const expandedIngredients: ExpansionIngredient[] = expandedProfiles;