import type { HerbalRecipe, RecipeComplexity } from "@fnp/types";

type RecipeSeed = {
  slug: string;
  focus: string;
  tradition: string;
  benefitTags: string[];
  season: string[];
  ingredients: Array<{
    name: string;
    amount: string;
    unit: string;
    preparation?: string;
  }>;
  note: string;
};

type RecipeVariant = {
  slugSuffix: string;
  titleSuffix: string;
  descriptionLead: string;
  prepTime: number;
  complexity: RecipeComplexity;
  extraIngredient?: {
    name: string;
    amount: string;
    unit: string;
    preparation?: string;
  };
  instructions: string[];
};

const infusionVariants: RecipeVariant[] = [
  {
    slugSuffix: "tea",
    titleSuffix: "Tea",
    descriptionLead: "A classic covered infusion built for daily use.",
    prepTime: 12,
    complexity: "simple",
    extraIngredient: { name: "Spring Water", amount: "2", unit: "cups" },
    instructions: [
      "Combine the herbs in a covered teapot or heat-safe jar.",
      "Pour just-off-boiling water over the blend and cover immediately.",
      "Steep for 10 to 15 minutes, strain, and sip warm.",
      "Use the aroma and warmth as part of the protocol rather than rushing the cup.",
    ],
  },
  {
    slugSuffix: "thermos-blend",
    titleSuffix: "Thermos Blend",
    descriptionLead: "A longer steep for fuller extraction during workdays or travel.",
    prepTime: 20,
    complexity: "simple",
    extraIngredient: { name: "Hot Spring Water", amount: "3", unit: "cups" },
    instructions: [
      "Add the herbs to a pre-warmed thermos.",
      "Cover with hot water and seal the thermos for 20 to 30 minutes.",
      "Shake gently, strain if preferred, and pour throughout the day.",
      "Refill once if the blend still carries aroma and color.",
    ],
  },
  {
    slugSuffix: "cooling-infusion",
    titleSuffix: "Cooling Infusion",
    descriptionLead: "Prepared hot, then chilled for warm weather or inflamed constitutions.",
    prepTime: 15,
    complexity: "simple",
    extraIngredient: { name: "Spring Water", amount: "3", unit: "cups" },
    instructions: [
      "Prepare a strong hot infusion with the herbs and water.",
      "Steep covered for 15 minutes, then strain into a glass jar.",
      "Cool to room temperature before refrigerating.",
      "Serve over ice with a squeeze of lime if desired.",
    ],
  },
  {
    slugSuffix: "honey-cup",
    titleSuffix: "Honey Cup",
    descriptionLead: "An evening or throat-friendly variation softened with a small amount of sweetness.",
    prepTime: 15,
    complexity: "simple",
    extraIngredient: { name: "Raw Honey", amount: "1", unit: "tsp", preparation: "optional, add after cooling slightly" },
    instructions: [
      "Prepare the infusion as usual and let it cool slightly after straining.",
      "Stir in the honey only when the liquid is warm rather than steaming hot.",
      "Sip slowly, especially when using the cup for throat, mood, or nighttime support.",
      "Repeat for up to three nights in a row, then reassess how the body responds.",
    ],
  },
];

const decoctionVariants: RecipeVariant[] = [
  {
    slugSuffix: "decoction",
    titleSuffix: "Decoction",
    descriptionLead: "A classic root-and-bark simmer for deeper extraction.",
    prepTime: 35,
    complexity: "moderate",
    extraIngredient: { name: "Spring Water", amount: "4", unit: "cups" },
    instructions: [
      "Combine all ingredients in a nonreactive saucepan.",
      "Bring to a boil, then reduce to a gentle simmer.",
      "Simmer uncovered for 20 to 30 minutes until the liquid is fragrant and slightly reduced.",
      "Strain and drink warm in divided servings.",
    ],
  },
  {
    slugSuffix: "double-simmer",
    titleSuffix: "Double-Simmer",
    descriptionLead: "A stronger stove-top version for short focused protocols.",
    prepTime: 45,
    complexity: "moderate",
    extraIngredient: { name: "Spring Water", amount: "5", unit: "cups" },
    instructions: [
      "Cover the roots with water and bring to a steady boil.",
      "Reduce to low and simmer until reduced by about one-third.",
      "Add any delicate finishing herbs in the last 5 minutes only.",
      "Strain and store the concentrate for one day in the refrigerator.",
    ],
  },
  {
    slugSuffix: "winter-broth",
    titleSuffix: "Winter Broth",
    descriptionLead: "A food-like mineral broth for colder seasons and low reserves.",
    prepTime: 50,
    complexity: "moderate",
    extraIngredient: { name: "Sea Salt", amount: "1", unit: "pinch", preparation: "optional" },
    instructions: [
      "Simmer the roots and aromatics in plenty of water until the liquid is richly colored.",
      "Taste and add a pinch of mineral salt only if desired.",
      "Strain into a mug or thermos and sip like broth.",
      "Pair with a simple alkaline meal for more grounded nourishment.",
    ],
  },
  {
    slugSuffix: "travel-concentrate",
    titleSuffix: "Travel Concentrate",
    descriptionLead: "Reduced to a compact concentrate that can be diluted later.",
    prepTime: 55,
    complexity: "advanced",
    extraIngredient: { name: "Spring Water", amount: "6", unit: "cups" },
    instructions: [
      "Prepare a full decoction and reduce it further until concentrated.",
      "Strain carefully and cool before bottling.",
      "Dilute 1 part concentrate with 2 to 3 parts hot water when ready to drink.",
      "Label the jar and use within 48 hours refrigerated.",
    ],
  },
];

const blendVariants: RecipeVariant[] = [
  {
    slugSuffix: "smoothie",
    titleSuffix: "Smoothie",
    descriptionLead: "A blender-friendly daily format for powders, fruits, and mineral tonics.",
    prepTime: 10,
    complexity: "simple",
    extraIngredient: { name: "Spring Water", amount: "1", unit: "cup" },
    instructions: [
      "Add the liquids to the blender first.",
      "Layer in the powders, fruits, and soft ingredients.",
      "Blend on high until fully smooth and creamy.",
      "Drink immediately for the freshest flavor and texture.",
    ],
  },
  {
    slugSuffix: "elixir",
    titleSuffix: "Elixir",
    descriptionLead: "A smaller, more concentrated tonic cup with a restorative feel.",
    prepTime: 8,
    complexity: "simple",
    extraIngredient: { name: "Warm Coconut Milk", amount: "1", unit: "cup" },
    instructions: [
      "Warm the liquid base gently without boiling.",
      "Whisk or blend in the powders and sweetening ingredients until smooth.",
      "Taste and adjust with a squeeze of lime or extra spice if needed.",
      "Serve warm and sip slowly.",
    ],
  },
  {
    slugSuffix: "breakfast-bowl",
    titleSuffix: "Breakfast Bowl",
    descriptionLead: "A spoonable version designed for a more substantial morning meal.",
    prepTime: 15,
    complexity: "simple",
    extraIngredient: { name: "Cooked Amaranth", amount: "1", unit: "cup" },
    instructions: [
      "Prepare the base grain or porridge first.",
      "Fold in the powdered herbs, fruits, and any soft toppings.",
      "Add warm liquid until the texture loosens just slightly.",
      "Finish with seeds or a drizzle of fruit puree.",
    ],
  },
  {
    slugSuffix: "refresher",
    titleSuffix: "Refresher",
    descriptionLead: "A bright, lighter version for midday hydration and steady energy.",
    prepTime: 7,
    complexity: "simple",
    extraIngredient: { name: "Sparkling Mineral Water", amount: "1", unit: "cup" },
    instructions: [
      "Blend or whisk the concentrated ingredients with a small splash of still water first.",
      "Pour over ice and top with sparkling mineral water.",
      "Stir gently to preserve texture and bubbles.",
      "Serve immediately.",
    ],
  },
];

function buildRecipe(
  seed: RecipeSeed,
  variant: RecipeVariant,
): Omit<HerbalRecipe, "id" | "created_at" | "updated_at"> {
  return {
    slug: `${seed.slug}-${variant.slugSuffix}`,
    title: `${seed.focus} ${variant.titleSuffix}`,
    description: `${variant.descriptionLead} ${seed.note}`,
    benefit_tags: seed.benefitTags,
    tradition: seed.tradition,
    prep_time_minutes: variant.prepTime,
    complexity: variant.complexity,
    season: seed.season,
    ingredient_ids: [],
    ingredients_detail: [
      ...seed.ingredients.map((ingredient) => ({
        ingredient_id: "",
        ...ingredient,
      })),
      ...(variant.extraIngredient
        ? [{ ingredient_id: "", ...variant.extraIngredient }]
        : []),
    ],
    instructions: variant.instructions.map((instruction, index) => ({
      step_number: index + 1,
      instruction,
      tip: index === variant.instructions.length - 1 ? seed.note : undefined,
    })),
    featured: false,
    community_saves: 0,
  };
}

const infusionSeeds: RecipeSeed[] = [
  { slug: "mineral-meadow", focus: "Mineral Meadow", tradition: "Western Herbalism", benefitTags: ["minerals", "nervous-system", "recovery"], season: ["spring", "summer"], ingredients: [{ name: "Nettle Leaf", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Oatstraw", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Red Clover Blossom", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Lemon Verbena", amount: "1", unit: "tsp", preparation: "dried" }], note: "Best used consistently for one to two weeks rather than sporadically." },
  { slug: "calm-mind", focus: "Calm Mind", tradition: "American Eclectic", benefitTags: ["stress", "sleep", "nervous-system"], season: ["autumn", "winter"], ingredients: [{ name: "Skullcap", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Blue Vervain", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Catnip", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Chamomile", amount: "1", unit: "tsp", preparation: "dried flowers" }], note: "Keep the cup covered while steeping to preserve the nervine aromatics." },
  { slug: "allergy-breeze", focus: "Allergy Breeze", tradition: "Seasonal Herbalism", benefitTags: ["allergy", "sinus", "respiratory"], season: ["spring"], ingredients: [{ name: "Nettle Leaf", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Peppermint", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Bee Balm", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rosehips", amount: "1", unit: "tsp", preparation: "crushed" }], note: "Use during pollen-heavy weeks as part of a broader anti-inflammatory routine." },
  { slug: "womens-harmony", focus: "Women's Harmony", tradition: "Midwifery Herbalism", benefitTags: ["cycle-support", "minerals", "reproductive-health"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Raspberry Leaf", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Nettle Leaf", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Lemon Balm", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rose Petals", amount: "1", unit: "tsp", preparation: "dried" }], note: "A steady, food-like tea often works better than aggressive dosing." },
  { slug: "cough-comfort", focus: "Cough Comfort", tradition: "Apothecary Herbalism", benefitTags: ["respiratory", "throat", "mucus"], season: ["autumn", "winter"], ingredients: [{ name: "Horehound", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Mullein Leaf", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Hyssop", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Licorice Root", amount: "1", unit: "tsp", preparation: "cut and sifted" }], note: "If the throat is very dry, let the tea cool a little and add honey." },
  { slug: "lymph-lift", focus: "Lymph Lift", tradition: "Spring Cleansing", benefitTags: ["lymph", "detox", "skin-health"], season: ["spring"], ingredients: [{ name: "Cleavers", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Red Clover Blossom", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Chickweed", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Violet Leaf", amount: "1", unit: "tsp", preparation: "dried" }], note: "Pair with hydration and simple meals for better effect." },
  { slug: "heart-soften", focus: "Heart Soften", tradition: "Cardiotonic Herbalism", benefitTags: ["heart-health", "stress", "circulation"], season: ["spring", "summer"], ingredients: [{ name: "Hawthorn Berry", amount: "1", unit: "tbsp", preparation: "lightly crushed" }, { name: "Motherwort", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rose Petals", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Lemon Balm", amount: "1", unit: "tsp", preparation: "dried" }], note: "Gentle daily use is usually preferred over intense short bursts." },
  { slug: "focus-garden", focus: "Focus Garden", tradition: "Ayurveda", benefitTags: ["focus", "memory", "stress"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Gotu Kola", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Bacopa", amount: "1", unit: "tsp", preparation: "powder" }, { name: "Tulsi", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Lemon Verbena", amount: "1", unit: "tsp", preparation: "dried" }], note: "Best earlier in the day when clarity is the goal." },
  { slug: "summer-cooling", focus: "Summer Cooling", tradition: "Food Herbalism", benefitTags: ["cooling", "hydration", "digestion"], season: ["summer"], ingredients: [{ name: "Hibiscus", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Lemongrass", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rosehips", amount: "1", unit: "tsp", preparation: "crushed" }, { name: "Mint", amount: "1", unit: "tsp", preparation: "dried" }], note: "Serve chilled when heat and irritability are prominent." },
  { slug: "throat-coat", focus: "Throat Coat", tradition: "Demulcent Herbalism", benefitTags: ["throat", "respiratory", "soothing"], season: ["autumn", "winter"], ingredients: [{ name: "Marshmallow Root", amount: "1", unit: "tbsp", preparation: "cut and sifted" }, { name: "Plantain Leaf", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Licorice Root", amount: "1", unit: "tsp", preparation: "cut and sifted" }, { name: "Rose Petals", amount: "1", unit: "tsp", preparation: "dried" }], note: "A longer steep improves the slippery demulcent quality." },
  { slug: "digestive-afterglow", focus: "Digestive Afterglow", tradition: "Kitchen Herbalism", benefitTags: ["digestion", "bloating", "carminative"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Coriander Seed", amount: "1", unit: "tsp", preparation: "lightly crushed" }, { name: "Fennel Seed", amount: "1", unit: "tsp", preparation: "lightly crushed" }, { name: "Cardamom", amount: "1/2", unit: "tsp", preparation: "freshly cracked" }, { name: "Lemongrass", amount: "1", unit: "tsp", preparation: "dried" }], note: "This works particularly well after heavy or restaurant meals." },
  { slug: "mood-lift", focus: "Mood Lift", tradition: "Folk Herbalism", benefitTags: ["mood", "stress", "energy"], season: ["spring", "summer"], ingredients: [{ name: "Damiana", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Tulsi", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rose Petals", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "Use as a gentle uplift rather than as a stimulant replacement." },
  { slug: "kids-settle", focus: "Kids Settle", tradition: "Gentle Family Herbalism", benefitTags: ["digestion", "calming", "gentle-support"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Catnip", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Chamomile", amount: "1", unit: "tsp", preparation: "dried flowers" }, { name: "Lemon Balm", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Fennel Seed", amount: "1/2", unit: "tsp", preparation: "lightly crushed" }], note: "Keep preparations light and always age-appropriate." },
  { slug: "skin-clarity", focus: "Skin Clarity", tradition: "Alterative Herbalism", benefitTags: ["skin-health", "lymph", "detox"], season: ["spring", "summer"], ingredients: [{ name: "Red Clover Blossom", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Nettle Leaf", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Self-Heal", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Calendula", amount: "1", unit: "tsp", preparation: "dried" }], note: "Consistency matters more than intensity for complexion work." },
  { slug: "dream-herb", focus: "Dream Herb", tradition: "Night Ritual Herbalism", benefitTags: ["sleep", "dreaming", "stress"], season: ["autumn", "winter"], ingredients: [{ name: "Mugwort", amount: "1/2", unit: "tsp", preparation: "dried" }, { name: "Skullcap", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Lemon Balm", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Rose Petals", amount: "1", unit: "tsp", preparation: "dried" }], note: "Use in small amounts first and track how sleep quality changes." },
];

const decoctionSeeds: RecipeSeed[] = [
  { slug: "immune-root-stock", focus: "Immune Root Stock", tradition: "Traditional Chinese Medicine", benefitTags: ["immunity", "recovery", "energy"], season: ["autumn", "winter"], ingredients: [{ name: "Astragalus Root", amount: "1", unit: "tbsp", preparation: "sliced" }, { name: "Codonopsis Root", amount: "1", unit: "tbsp", preparation: "sliced" }, { name: "Ginger Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }, { name: "Cinnamon Stick", amount: "1", unit: "whole" }], note: "Well suited to convalescence and chilly, depleted states." },
  { slug: "liver-bitter", focus: "Liver Bitter", tradition: "European Herbalism", benefitTags: ["liver", "digestion", "detox"], season: ["spring", "autumn"], ingredients: [{ name: "Dandelion Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Burdock Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Chicory Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "A little bitterness before meals often goes a long way." },
  { slug: "joint-warmth", focus: "Joint Warmth", tradition: "Ayurvedic", benefitTags: ["anti-inflammatory", "joint-health", "circulation"], season: ["autumn", "winter"], ingredients: [{ name: "Turmeric Root", amount: "2", unit: "inches", preparation: "fresh, sliced" }, { name: "Ginger Root", amount: "2", unit: "inches", preparation: "fresh, sliced" }, { name: "Devil's Claw", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Black Pepper", amount: "1/4", unit: "tsp" }], note: "Use short focused runs and reassess after several days." },
  { slug: "adrenal-restore", focus: "Adrenal Restore", tradition: "Adaptogenic Herbalism", benefitTags: ["stress", "energy", "adaptogen"], season: ["autumn", "winter"], ingredients: [{ name: "Eleuthero Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Astragalus Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Licorice Root", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Cinnamon Stick", amount: "1", unit: "whole" }], note: "Usually best earlier in the day rather than before bed." },
  { slug: "deep-mineral-broth", focus: "Deep Mineral Broth", tradition: "Alkaline Food Medicine", benefitTags: ["minerals", "hydration", "recovery"], season: ["autumn", "winter"], ingredients: [{ name: "Burdock Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Dulse", amount: "1/4", unit: "cup" }, { name: "Celery", amount: "2", unit: "stalks", preparation: "chopped" }, { name: "Onion", amount: "1/2", unit: "whole", preparation: "quartered" }], note: "This one leans more like food than medicine, which is often the point." },
  { slug: "winter-lung", focus: "Winter Lung", tradition: "Apothecary Herbalism", benefitTags: ["respiratory", "mucus", "immunity"], season: ["winter"], ingredients: [{ name: "Elecampane Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Osha Root", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Licorice Root", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "Excellent for cold, stuck, and congested winter patterns." },
  { slug: "rooted-cycle", focus: "Rooted Cycle", tradition: "Women's Herbalism", benefitTags: ["cycle-support", "cramps", "stress"], season: ["autumn", "winter"], ingredients: [{ name: "Wild Yam Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Peony Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Ginger Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }, { name: "Cinnamon Stick", amount: "1", unit: "whole" }], note: "Most useful several days before the expected start of the cycle." },
  { slug: "fungal-defense", focus: "Fungal Defense", tradition: "Mycotherapy", benefitTags: ["immunity", "gut-health", "recovery"], season: ["spring", "autumn", "winter"], ingredients: [{ name: "Turkey Tail", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Chaga", amount: "1", unit: "tbsp", preparation: "chunks" }, { name: "Cordyceps", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Ginger Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }], note: "Longer simmering usually improves extraction of mushroom polysaccharides." },
  { slug: "recovery-simmer", focus: "Recovery Simmer", tradition: "Convalescent Herbalism", benefitTags: ["recovery", "fatigue", "minerals"], season: ["spring", "autumn", "winter"], ingredients: [{ name: "Astragalus Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Maca Root", amount: "1", unit: "tbsp", preparation: "powder" }, { name: "Goji Berry", amount: "1", unit: "tbsp" }, { name: "Rosehips", amount: "1", unit: "tsp", preparation: "crushed" }], note: "Keep meals simple when using it as a rebuilding tonic." },
  { slug: "digestive-fire", focus: "Digestive Fire", tradition: "Kitchen Ayurveda", benefitTags: ["digestion", "bloating", "circulation"], season: ["autumn", "winter"], ingredients: [{ name: "Galangal Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }, { name: "Ginger Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }, { name: "Ajwain Seed", amount: "1", unit: "tsp" }, { name: "Coriander Seed", amount: "1", unit: "tsp" }], note: "Especially useful when digestion feels cold and sluggish." },
  { slug: "grounded-focus", focus: "Grounded Focus", tradition: "Adaptogenic Traditions", benefitTags: ["focus", "adaptogen", "energy"], season: ["spring", "autumn", "winter"], ingredients: [{ name: "Codonopsis Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Eleuthero Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Schisandra Berry", amount: "1", unit: "tsp" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "Better for sustained output than for quick stimulation." },
  { slug: "gut-soothe-simmer", focus: "Gut Soothe", tradition: "Demulcent Herbalism", benefitTags: ["gut-health", "soothing", "anti-inflammatory"], season: ["spring", "autumn", "winter"], ingredients: [{ name: "Marshmallow Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Licorice Root", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Plantain Leaf", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Fennel Seed", amount: "1/2", unit: "tsp" }], note: "A gentle simmer helps, but avoid overcooking the demulcent herbs." },
  { slug: "circulation-root", focus: "Circulation Root", tradition: "Traditional Food Herbalism", benefitTags: ["circulation", "cold-hands", "energy"], season: ["autumn", "winter"], ingredients: [{ name: "Ginger Root", amount: "2", unit: "inches", preparation: "fresh, sliced" }, { name: "Cinnamon Stick", amount: "1", unit: "whole" }, { name: "Hawthorn Berry", amount: "1", unit: "tbsp", preparation: "crushed" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "Excellent for cold weather mornings and sedentary days." },
  { slug: "thyroid-mineral", focus: "Thyroid Mineral", tradition: "Coastal Herbalism", benefitTags: ["thyroid", "minerals", "electrolytes"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Bladderwrack", amount: "1", unit: "tsp", preparation: "dried" }, { name: "Dulse", amount: "2", unit: "tbsp" }, { name: "Burdock Root", amount: "1", unit: "tbsp", preparation: "dried" }, { name: "Ginger Root", amount: "1", unit: "inch", preparation: "fresh, sliced" }], note: "Respect iodine sensitivity and avoid casual overuse." },
  { slug: "forest-restore", focus: "Forest Restore", tradition: "Northern Forest Herbalism", benefitTags: ["immunity", "antioxidant", "recovery"], season: ["autumn", "winter"], ingredients: [{ name: "Chaga", amount: "1", unit: "tbsp", preparation: "chunks" }, { name: "Rosehips", amount: "1", unit: "tbsp", preparation: "crushed" }, { name: "Cinnamon Stick", amount: "1", unit: "whole" }, { name: "Orange Peel", amount: "1", unit: "tsp", preparation: "dried" }], note: "A good place to start when people want a gentler mushroom protocol." },
];

const blendSeeds: RecipeSeed[] = [
  { slug: "alkaline-green", focus: "Alkaline Green", tradition: "Dr. Sebi", benefitTags: ["alkaline", "minerals", "energy"], season: ["spring", "summer"], ingredients: [{ name: "Sea Moss Gel", amount: "2", unit: "tbsp" }, { name: "Kale", amount: "1", unit: "cup", preparation: "chopped" }, { name: "Burro Banana", amount: "1", unit: "whole", preparation: "frozen" }, { name: "Key Lime", amount: "1", unit: "whole", preparation: "juiced" }], note: "Keep the base simple so the mineral ingredients stay front and center." },
  { slug: "berry-antioxidant", focus: "Berry Antioxidant", tradition: "Functional Food Herbalism", benefitTags: ["antioxidant", "recovery", "skin-health"], season: ["spring", "summer"], ingredients: [{ name: "Aronia Berry Powder", amount: "1", unit: "tsp" }, { name: "Maqui Berry Powder", amount: "1", unit: "tsp" }, { name: "Blueberries", amount: "1", unit: "cup" }, { name: "Coconut Water", amount: "1", unit: "cup" }], note: "Small but consistent doses of pigment-rich foods often outperform occasional extremes." },
  { slug: "gut-restore", focus: "Gut Restore", tradition: "Demulcent Food Herbalism", benefitTags: ["gut-health", "soothing", "recovery"], season: ["spring", "autumn", "winter"], ingredients: [{ name: "Slippery Elm Bark Powder", amount: "1", unit: "tbsp" }, { name: "Marshmallow Root Powder", amount: "1", unit: "tsp" }, { name: "Burro Banana", amount: "1/2", unit: "whole" }, { name: "Hemp Seed", amount: "1", unit: "tbsp" }], note: "Texture matters here; keep it thick and soothing rather than icy." },
  { slug: "adaptogen-cacao", focus: "Adaptogen Cacao", tradition: "Modern Tonic Herbalism", benefitTags: ["stress", "energy", "focus"], season: ["autumn", "winter"], ingredients: [{ name: "Raw Cacao", amount: "1", unit: "tbsp" }, { name: "Maca Root Powder", amount: "1", unit: "tsp" }, { name: "Ashwagandha", amount: "1/2", unit: "tsp", preparation: "powder" }, { name: "Date Sugar", amount: "1", unit: "tsp" }], note: "Great when you want something restorative rather than jittery." },
  { slug: "immune-citrus", focus: "Immune Citrus", tradition: "Seasonal Food Medicine", benefitTags: ["immunity", "vitamin-c", "hydration"], season: ["winter", "spring"], ingredients: [{ name: "Acerola Powder", amount: "1", unit: "tsp" }, { name: "Camu Camu Powder", amount: "1", unit: "tsp" }, { name: "Orange", amount: "1", unit: "whole", preparation: "peeled" }, { name: "Coconut Water", amount: "1", unit: "cup" }], note: "Best consumed fresh instead of stored for later." },
  { slug: "mineral-seed", focus: "Mineral Seed", tradition: "Kitchen Herbalism", benefitTags: ["minerals", "protein", "hair-vitality"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Hemp Seed", amount: "2", unit: "tbsp" }, { name: "Pumpkin Seed", amount: "2", unit: "tbsp", preparation: "soaked" }, { name: "Sesame Seed", amount: "1", unit: "tbsp" }, { name: "Pear", amount: "1", unit: "whole", preparation: "chopped" }], note: "Soaking the seeds improves texture and digestibility." },
  { slug: "skin-glow", focus: "Skin Glow", tradition: "Beauty Food Herbalism", benefitTags: ["skin-health", "hydration", "beauty"], season: ["spring", "summer"], ingredients: [{ name: "Tremella Powder", amount: "1", unit: "tsp" }, { name: "Sea Buckthorn Powder", amount: "1", unit: "tsp" }, { name: "Cucumber", amount: "1/2", unit: "whole", preparation: "chopped" }, { name: "Coconut Water", amount: "1", unit: "cup" }], note: "This works best as part of a broader hydration strategy." },
  { slug: "electrolyte-baobab", focus: "Electrolyte Baobab", tradition: "African Food Medicine", benefitTags: ["hydration", "electrolytes", "recovery"], season: ["spring", "summer"], ingredients: [{ name: "Baobab Powder", amount: "1", unit: "tbsp" }, { name: "Coconut Water", amount: "1", unit: "cup" }, { name: "Key Lime", amount: "1", unit: "whole", preparation: "juiced" }, { name: "Agave Nectar", amount: "1", unit: "tsp" }], note: "Excellent after heat exposure or long walks." },
  { slug: "focus-green", focus: "Focus Green", tradition: "Ayurvedic", benefitTags: ["focus", "energy", "memory"], season: ["spring", "summer"], ingredients: [{ name: "Gotu Kola Powder", amount: "1", unit: "tsp" }, { name: "Bacopa Powder", amount: "1/2", unit: "tsp" }, { name: "Pear", amount: "1", unit: "whole", preparation: "chopped" }, { name: "Mint", amount: "4", unit: "leaves" }], note: "Keep the sweetness modest so the herbs remain noticeable." },
  { slug: "heart-berry", focus: "Heart Berry", tradition: "Cardiotonic Food Herbalism", benefitTags: ["heart-health", "circulation", "antioxidant"], season: ["summer", "autumn"], ingredients: [{ name: "Hawthorn Berry Powder", amount: "1", unit: "tsp" }, { name: "Black Currant", amount: "1/2", unit: "cup" }, { name: "Pomegranate", amount: "1/2", unit: "cup", preparation: "arils" }, { name: "Rose Water", amount: "1", unit: "tsp" }], note: "Bright acids and floral notes keep this one lively rather than heavy." },
  { slug: "liver-green", focus: "Liver Green", tradition: "Spring Food Medicine", benefitTags: ["liver", "greens", "detox"], season: ["spring"], ingredients: [{ name: "Dandelion Greens", amount: "1", unit: "cup" }, { name: "Parsley", amount: "1/2", unit: "cup" }, { name: "Green Apple", amount: "1", unit: "whole", preparation: "chopped" }, { name: "Lemon", amount: "1/2", unit: "whole", preparation: "juiced" }], note: "A sharper, greener profile is part of what makes it useful." },
  { slug: "lung-pear", focus: "Lung Pear", tradition: "Traditional Chinese Medicine", benefitTags: ["respiratory", "hydration", "soothing"], season: ["autumn"], ingredients: [{ name: "Pear", amount: "1", unit: "whole", preparation: "chopped" }, { name: "Tremella Powder", amount: "1", unit: "tsp" }, { name: "Honey", amount: "1", unit: "tsp", preparation: "optional" }, { name: "Ginger Root", amount: "1/2", unit: "inch", preparation: "fresh" }], note: "Aim for gentle warmth rather than intense spice." },
  { slug: "sleep-moon", focus: "Sleep Moon", tradition: "Night Tonic Herbalism", benefitTags: ["sleep", "stress", "calming"], season: ["autumn", "winter"], ingredients: [{ name: "Oatstraw Powder", amount: "1", unit: "tsp" }, { name: "Ashwagandha", amount: "1/2", unit: "tsp", preparation: "powder" }, { name: "Nutmeg", amount: "1", unit: "pinch" }, { name: "Date Sugar", amount: "1", unit: "tsp" }], note: "Use this as a ritual drink, not as a heavy dessert." },
  { slug: "recovery-orange", focus: "Recovery Orange", tradition: "Convalescent Food Medicine", benefitTags: ["recovery", "vitamin-c", "energy"], season: ["winter", "spring"], ingredients: [{ name: "Goji Berry", amount: "1", unit: "tbsp", preparation: "soaked" }, { name: "Orange", amount: "1", unit: "whole", preparation: "peeled" }, { name: "Sea Moss Gel", amount: "1", unit: "tbsp" }, { name: "Coconut Water", amount: "1", unit: "cup" }], note: "A good bridge drink when appetite is only starting to return." },
  { slug: "thyroid-sea", focus: "Thyroid Sea", tradition: "Coastal Food Medicine", benefitTags: ["thyroid", "minerals", "electrolytes"], season: ["spring", "summer", "autumn", "winter"], ingredients: [{ name: "Sea Moss Gel", amount: "1", unit: "tbsp" }, { name: "Dulse", amount: "1", unit: "tbsp" }, { name: "Cucumber", amount: "1/2", unit: "whole", preparation: "chopped" }, { name: "Key Lime", amount: "1", unit: "whole", preparation: "juiced" }], note: "Respect iodine sensitivity and keep servings moderate." },
];

export const expandedRecipes: Omit<HerbalRecipe, "id" | "created_at" | "updated_at">[] = [
  ...infusionSeeds.flatMap((seed) => infusionVariants.map((variant) => buildRecipe(seed, variant))),
  ...decoctionSeeds.flatMap((seed) => decoctionVariants.map((variant) => buildRecipe(seed, variant))),
  ...blendSeeds.flatMap((seed) => blendVariants.map((variant) => buildRecipe(seed, variant))),
];