import type { AlkalineRating } from "@fnp/types";

export interface ProduceItem {
  id: string;
  slug: string;
  name: string;
  botanical_name: string;
  produce_group: string;
  market_form: string;
  color: string;
  alkaline_rating: AlkalineRating;
  peak_season: string[];
  best_uses: string[];
  key_nutrients: string[];
  notes: string;
}

type ProduceProfile = {
  slug: string;
  name: string;
  botanicalName: string;
  produceGroup: string;
  color: string;
  alkalineRating: AlkalineRating;
  peakSeason: string[];
  bestUses: string[];
  keyNutrients: string[];
  notes: string;
};

type MarketVariant = {
  slugSuffix: string;
  label: string;
  note: string;
};

const marketVariants: MarketVariant[] = [
  { slugSuffix: "fresh", label: "Fresh Market", note: "Best when recently harvested and used promptly." },
  { slugSuffix: "juice-grade", label: "Juice Grade", note: "Selected for hydration, blending, and fast-prep kitchen use." },
  { slugSuffix: "kitchen-prep", label: "Kitchen Prep", note: "A practical prep-forward profile for soups, sautees, and batch cooking." },
  { slugSuffix: "storage", label: "Storage Crop", note: "Chosen for holding quality, pantry resilience, or longer refrigerator life." },
];

function toProduceId(index: number): string {
  return `prd-${String(index + 1).padStart(3, "0")}`;
}

function expandProduce(profiles: ProduceProfile[]): ProduceItem[] {
  return profiles.flatMap((profile) =>
    marketVariants.map((variant) => ({
      id: "",
      slug: `${profile.slug}-${variant.slugSuffix}`,
      name: `${profile.name} (${variant.label})`,
      botanical_name: profile.botanicalName,
      produce_group: profile.produceGroup,
      market_form: variant.label,
      color: profile.color,
      alkaline_rating: profile.alkalineRating,
      peak_season: profile.peakSeason,
      best_uses: profile.bestUses,
      key_nutrients: profile.keyNutrients,
      notes: `${profile.notes} ${variant.note}`,
    })),
  );
}

const produceProfiles: ProduceProfile[] = [
  { slug: "kale", name: "Kale", botanicalName: "Brassica oleracea var. sabellica", produceGroup: "leafy_green", color: "deep green", alkalineRating: "alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["smoothies", "saute", "soups"], keyNutrients: ["vitamin K", "calcium", "lutein"], notes: "Dense, sturdy greens that stand up well to massage, heat, and freezing." },
  { slug: "arugula", name: "Arugula", botanicalName: "Eruca vesicaria", produceGroup: "leafy_green", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn"], bestUses: ["salads", "pesto", "garnish"], keyNutrients: ["nitrates", "folate", "vitamin K"], notes: "Peppery greens that pair especially well with citrus and avocado." },
  { slug: "watercress", name: "Watercress", botanicalName: "Nasturtium officinale", produceGroup: "leafy_green", color: "green", alkalineRating: "alkaline", peakSeason: ["spring", "summer"], bestUses: ["salads", "soups", "juice"], keyNutrients: ["vitamin C", "vitamin K", "glucosinolates"], notes: "One of the most nutrient-dense salad greens, with a clean peppery bite." },
  { slug: "collard-greens", name: "Collard Greens", botanicalName: "Brassica oleracea var. viridis", produceGroup: "leafy_green", color: "dark green", alkalineRating: "alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["braise", "wraps", "soups"], keyNutrients: ["calcium", "fiber", "vitamin K"], notes: "Broad leaves that hold structure in long cooking and fresh wraps alike." },
  { slug: "mustard-greens", name: "Mustard Greens", botanicalName: "Brassica juncea", produceGroup: "leafy_green", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn", "winter"], bestUses: ["saute", "broth", "greens-mix"], keyNutrients: ["vitamin A", "vitamin K", "glucosinolates"], notes: "Sharp greens that mellow beautifully with fat, acid, or gentle steaming." },
  { slug: "dandelion-greens", name: "Dandelion Greens", botanicalName: "Taraxacum officinale", produceGroup: "leafy_green", color: "green", alkalineRating: "alkaline", peakSeason: ["spring"], bestUses: ["salads", "saute", "broth"], keyNutrients: ["bitter principles", "vitamin A", "potassium"], notes: "Assertively bitter greens prized for spring liver-support meals." },
  { slug: "purslane", name: "Purslane", botanicalName: "Portulaca oleracea", produceGroup: "leafy_green", color: "green", alkalineRating: "alkaline", peakSeason: ["summer"], bestUses: ["salads", "salsa", "smoothies"], keyNutrients: ["omega-3", "vitamin C", "magnesium"], notes: "Succulent leaves and stems with a lemony minerality and cooling feel." },
  { slug: "romaine", name: "Romaine Lettuce", botanicalName: "Lactuca sativa var. longifolia", produceGroup: "leafy_green", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer", "autumn"], bestUses: ["salads", "wraps", "green juice"], keyNutrients: ["folate", "vitamin A", "potassium"], notes: "Crisp, watery lettuce that works well as a neutral base for stronger flavors." },
  { slug: "spinach", name: "Spinach", botanicalName: "Spinacia oleracea", produceGroup: "leafy_green", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn"], bestUses: ["smoothies", "saute", "soups"], keyNutrients: ["folate", "iron", "carotenoids"], notes: "Soft leaves with a mild flavor and high versatility in both raw and cooked dishes." },
  { slug: "swiss-chard", name: "Swiss Chard", botanicalName: "Beta vulgaris subsp. cicla", produceGroup: "leafy_green", color: "green with rainbow stems", alkalineRating: "mildly_alkaline", peakSeason: ["summer", "autumn"], bestUses: ["saute", "soups", "frittata-style bowls"], keyNutrients: ["magnesium", "vitamin K", "betalains"], notes: "Leaf and stem both cook well, making it efficient for low-waste meals." },
  { slug: "broccoli", name: "Broccoli", botanicalName: "Brassica oleracea var. italica", produceGroup: "brassica", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["steam", "roast", "soup"], keyNutrients: ["sulforaphane", "vitamin C", "fiber"], notes: "Best lightly cooked to preserve both color and texture." },
  { slug: "cauliflower", name: "Cauliflower", botanicalName: "Brassica oleracea var. botrytis", produceGroup: "brassica", color: "white", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["roast", "mash", "rice alternative"], keyNutrients: ["vitamin C", "choline", "fiber"], notes: "A neutral brassica that absorbs spice blends and broths easily." },
  { slug: "cabbage", name: "Cabbage", botanicalName: "Brassica oleracea var. capitata", produceGroup: "brassica", color: "green or purple", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["slaw", "soup", "ferments"], keyNutrients: ["vitamin C", "glucosinolates", "fiber"], notes: "Excellent for budget-friendly volume, ferments, and resilient storage." },
  { slug: "bok-choy", name: "Bok Choy", botanicalName: "Brassica rapa subsp. chinensis", produceGroup: "brassica", color: "green with white stems", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn"], bestUses: ["stir-fry", "broth", "steam"], keyNutrients: ["calcium", "vitamin C", "folate"], notes: "Tender stems and leaves make it one of the quickest cooking brassicas." },
  { slug: "kohlrabi", name: "Kohlrabi", botanicalName: "Brassica oleracea var. gongylodes", produceGroup: "brassica", color: "green or purple", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn"], bestUses: ["slaw", "roast", "snacking"], keyNutrients: ["vitamin C", "fiber", "potassium"], notes: "Mild and crisp, especially good for raw sticks and shaved salads." },
  { slug: "brussels-sprouts", name: "Brussels Sprouts", botanicalName: "Brassica oleracea var. gemmifera", produceGroup: "brassica", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["roast", "shred", "saute"], keyNutrients: ["vitamin K", "fiber", "glucosinolates"], notes: "Caramelize well when cut and roasted with enough airflow." },
  { slug: "radish", name: "Radish", botanicalName: "Raphanus sativus", produceGroup: "brassica", color: "red, pink, or white", alkalineRating: "neutral", peakSeason: ["spring", "autumn"], bestUses: ["salads", "pickles", "garnish"], keyNutrients: ["vitamin C", "anthocyanins", "sulfur compounds"], notes: "Peppery roots with useful edible tops when fresh." },
  { slug: "turnip", name: "Turnip", botanicalName: "Brassica rapa subsp. rapa", produceGroup: "brassica", color: "white with purple top", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["mash", "roast", "soup"], keyNutrients: ["vitamin C", "fiber", "potassium"], notes: "Both the root and the greens belong in the same meal plan when available." },
  { slug: "beet", name: "Beet", botanicalName: "Beta vulgaris", produceGroup: "root", color: "deep red", alkalineRating: "neutral", peakSeason: ["summer", "autumn", "winter"], bestUses: ["roast", "juice", "salads"], keyNutrients: ["betalains", "folate", "nitrates"], notes: "Earthy roots that also offer nutrient-dense edible greens." },
  { slug: "carrot", name: "Carrot", botanicalName: "Daucus carota subsp. sativus", produceGroup: "root", color: "orange", alkalineRating: "mildly_alkaline", peakSeason: ["summer", "autumn", "winter"], bestUses: ["juice", "roast", "snacking"], keyNutrients: ["beta-carotene", "fiber", "potassium"], notes: "Sweet, stable roots that bridge raw and cooked preparations easily." },
  { slug: "sweet-potato", name: "Sweet Potato", botanicalName: "Ipomoea batatas", produceGroup: "root", color: "orange", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["bake", "mash", "bowls"], keyNutrients: ["beta-carotene", "fiber", "manganese"], notes: "A reliable complex-carbohydrate staple with strong satiety value." },
  { slug: "yam", name: "Yam", botanicalName: "Dioscorea rotundata", produceGroup: "root", color: "brown skin, white flesh", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["boil", "roast", "stews"], keyNutrients: ["fiber", "potassium", "vitamin C"], notes: "More dense and dry than sweet potato, with excellent stew structure." },
  { slug: "parsnip", name: "Parsnip", botanicalName: "Pastinaca sativa", produceGroup: "root", color: "cream", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["roast", "puree", "soup"], keyNutrients: ["fiber", "folate", "potassium"], notes: "Cold weather sweetens the flavor and makes it especially soup-friendly." },
  { slug: "celeriac", name: "Celeriac", botanicalName: "Apium graveolens var. rapaceum", produceGroup: "root", color: "tan exterior, cream flesh", alkalineRating: "neutral", peakSeason: ["autumn", "winter"], bestUses: ["mash", "soup", "slaw"], keyNutrients: ["fiber", "potassium", "vitamin K"], notes: "Knobby but useful, with a subtle celery-root flavor profile." },
  { slug: "rutabaga", name: "Rutabaga", botanicalName: "Brassica napus var. napobrassica", produceGroup: "root", color: "yellow and purple", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["mash", "roast", "stew"], keyNutrients: ["vitamin C", "fiber", "potassium"], notes: "A robust storage crop with a sweeter finish than turnip." },
  { slug: "burdock-root", name: "Burdock Root", botanicalName: "Arctium lappa", produceGroup: "root", color: "brown", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["decoction", "stir-fry", "broth"], keyNutrients: ["inulin", "potassium", "fiber"], notes: "A classic food-medicine root that shines in long simmering preparations." },
  { slug: "daikon", name: "Daikon", botanicalName: "Raphanus sativus var. longipinnatus", produceGroup: "root", color: "white", alkalineRating: "neutral", peakSeason: ["autumn", "winter"], bestUses: ["pickles", "grate", "broth"], keyNutrients: ["vitamin C", "digestive enzymes", "fiber"], notes: "Crisp and watery with a lighter heat than small red radishes." },
  { slug: "cassava", name: "Cassava", botanicalName: "Manihot esculenta", produceGroup: "root", color: "brown skin, white flesh", alkalineRating: "neutral", peakSeason: ["spring", "summer", "autumn", "winter"], bestUses: ["boil", "fry", "flour"], keyNutrients: ["carbohydrate", "vitamin C", "manganese"], notes: "Must be properly prepared; foundational in many tropical cuisines." },
  { slug: "cucumber", name: "Cucumber", botanicalName: "Cucumis sativus", produceGroup: "gourd", color: "green", alkalineRating: "alkaline", peakSeason: ["summer"], bestUses: ["salads", "juice", "infused water"], keyNutrients: ["water", "potassium", "silica"], notes: "Cooling, hydrating, and especially useful in warm-weather protocols." },
  { slug: "zucchini", name: "Zucchini", botanicalName: "Cucurbita pepo", produceGroup: "gourd", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer"], bestUses: ["saute", "grill", "blend into soups"], keyNutrients: ["potassium", "vitamin C", "manganese"], notes: "Fast-cooking squash with a mild profile that takes on surrounding flavors." },
  { slug: "pumpkin", name: "Pumpkin", botanicalName: "Cucurbita moschata", produceGroup: "gourd", color: "orange", alkalineRating: "mildly_alkaline", peakSeason: ["autumn"], bestUses: ["roast", "soup", "puree"], keyNutrients: ["beta-carotene", "fiber", "potassium"], notes: "Dense flesh that works well in savory bowls and warming soups." },
  { slug: "butternut-squash", name: "Butternut Squash", botanicalName: "Cucurbita moschata", produceGroup: "gourd", color: "tan exterior, orange flesh", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter"], bestUses: ["roast", "soup", "puree"], keyNutrients: ["beta-carotene", "fiber", "vitamin C"], notes: "Sweet, dense squash with especially good storage behavior." },
  { slug: "chayote", name: "Chayote", botanicalName: "Sechium edule", produceGroup: "gourd", color: "light green", alkalineRating: "alkaline", peakSeason: ["summer", "autumn"], bestUses: ["saute", "soup", "salad"], keyNutrients: ["vitamin C", "folate", "potassium"], notes: "A crisp, mild squash that handles both raw and cooked applications." },
  { slug: "bitter-melon", name: "Bitter Melon", botanicalName: "Momordica charantia", produceGroup: "gourd", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer"], bestUses: ["stir-fry", "tea", "juice blends"], keyNutrients: ["charantin", "vitamin C", "fiber"], notes: "Intensely bitter and often used in glucose-aware meal planning." },
  { slug: "okra", name: "Okra", botanicalName: "Abelmoschus esculentus", produceGroup: "gourd", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer"], bestUses: ["stew", "roast", "saute"], keyNutrients: ["mucilage", "folate", "vitamin C"], notes: "Useful when soothing texture is an advantage rather than a drawback." },
  { slug: "bell-pepper", name: "Bell Pepper", botanicalName: "Capsicum annuum", produceGroup: "gourd", color: "green, red, yellow, or orange", alkalineRating: "mildly_alkaline", peakSeason: ["summer", "autumn"], bestUses: ["salads", "roast", "saute"], keyNutrients: ["vitamin C", "carotenoids", "fiber"], notes: "High in vitamin C and easy to use across raw and cooked meals." },
  { slug: "avocado", name: "Avocado", botanicalName: "Persea americana", produceGroup: "fruit", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer", "autumn"], bestUses: ["salads", "smoothies", "spreads"], keyNutrients: ["potassium", "fiber", "monounsaturated fat"], notes: "One of the most versatile alkaline-leaning fats for bowls and sauces." },
  { slug: "pomegranate", name: "Pomegranate", botanicalName: "Punica granatum", produceGroup: "fruit", color: "ruby red", alkalineRating: "neutral", peakSeason: ["autumn"], bestUses: ["salads", "juice", "garnish"], keyNutrients: ["polyphenols", "vitamin C", "potassium"], notes: "Bright, tannic fruit that adds both acidity and visual lift." },
  { slug: "pear", name: "Pear", botanicalName: "Pyrus communis", produceGroup: "fruit", color: "green or gold", alkalineRating: "mildly_alkaline", peakSeason: ["late summer", "autumn"], bestUses: ["snacking", "poach", "smoothies"], keyNutrients: ["fiber", "vitamin C", "copper"], notes: "Gentle fruit often used in soothing lung-support preparations." },
  { slug: "apple", name: "Apple", botanicalName: "Malus domestica", produceGroup: "fruit", color: "red, green, or gold", alkalineRating: "neutral", peakSeason: ["autumn"], bestUses: ["snacking", "bake", "juice"], keyNutrients: ["pectin", "vitamin C", "polyphenols"], notes: "A stable produce anchor for both fresh eating and storage." },
  { slug: "mango", name: "Mango", botanicalName: "Mangifera indica", produceGroup: "fruit", color: "yellow-orange", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer"], bestUses: ["smoothies", "salads", "snacking"], keyNutrients: ["vitamin A", "vitamin C", "fiber"], notes: "Sweet tropical fruit that blends well with lime, herbs, and mineral waters." },
  { slug: "papaya", name: "Papaya", botanicalName: "Carica papaya", produceGroup: "fruit", color: "orange", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer", "autumn"], bestUses: ["smoothies", "fruit bowls", "salads"], keyNutrients: ["papain", "vitamin C", "beta-carotene"], notes: "Digestive-friendly tropical fruit that is especially useful at breakfast." },
  { slug: "grapefruit", name: "Grapefruit", botanicalName: "Citrus paradisi", produceGroup: "fruit", color: "pink or yellow", alkalineRating: "neutral", peakSeason: ["winter", "spring"], bestUses: ["breakfast", "juice", "salads"], keyNutrients: ["vitamin C", "naringin", "fiber"], notes: "Bright and bitter-sour, with important medication interaction considerations." },
  { slug: "lime", name: "Lime", botanicalName: "Citrus aurantiifolia", produceGroup: "fruit", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer", "autumn"], bestUses: ["dressings", "marinades", "drinks"], keyNutrients: ["vitamin C", "flavonoids", "citric acid"], notes: "Small but crucial for balancing mineral drinks and raw preparations." },
  { slug: "lemon", name: "Lemon", botanicalName: "Citrus limon", produceGroup: "fruit", color: "yellow", alkalineRating: "mildly_alkaline", peakSeason: ["winter", "spring"], bestUses: ["dressings", "tea", "water"], keyNutrients: ["vitamin C", "citric acid", "flavonoids"], notes: "The most common acidic-tasting but alkaline-forming kitchen staple." },
  { slug: "kiwi", name: "Kiwi", botanicalName: "Actinidia deliciosa", produceGroup: "fruit", color: "green", alkalineRating: "neutral", peakSeason: ["autumn", "winter"], bestUses: ["fruit bowls", "smoothies", "snacking"], keyNutrients: ["vitamin C", "fiber", "actinidin"], notes: "Sharp and juicy with especially high vitamin C density." },
  { slug: "parsley", name: "Parsley", botanicalName: "Petroselinum crispum", produceGroup: "herb", color: "green", alkalineRating: "alkaline", peakSeason: ["spring", "summer", "autumn"], bestUses: ["chimichurri", "salads", "juice"], keyNutrients: ["vitamin K", "chlorophyll", "apigenin"], notes: "Often treated as garnish when it deserves a lead role." },
  { slug: "cilantro", name: "Cilantro", botanicalName: "Coriandrum sativum", produceGroup: "herb", color: "green", alkalineRating: "alkaline", peakSeason: ["spring", "summer"], bestUses: ["salsa", "salads", "green sauce"], keyNutrients: ["vitamin K", "volatile oils", "carotenoids"], notes: "Bright, polarizing herb that pairs well with citrus-heavy food." },
  { slug: "basil", name: "Basil", botanicalName: "Ocimum basilicum", produceGroup: "herb", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer"], bestUses: ["pesto", "salads", "infusions"], keyNutrients: ["volatile oils", "vitamin K", "polyphenols"], notes: "Fragile aromatic leaves that should be added late for best flavor." },
  { slug: "mint", name: "Mint", botanicalName: "Mentha spicata", produceGroup: "herb", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer"], bestUses: ["tea", "salads", "cooling drinks"], keyNutrients: ["menthol", "polyphenols", "vitamin A"], notes: "Cooling herb that quickly freshens both savory and sweet preparations." },
  { slug: "dill", name: "Dill", botanicalName: "Anethum graveolens", produceGroup: "herb", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "summer"], bestUses: ["dressings", "pickles", "seafood-style plant dishes"], keyNutrients: ["flavonoids", "vitamin C", "manganese"], notes: "Feathery herb with a strong identity; use deliberately rather than heavily." },
  { slug: "fennel-bulb", name: "Fennel Bulb", botanicalName: "Foeniculum vulgare var. azoricum", produceGroup: "aromatic_vegetable", color: "pale green", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["salads", "roast", "braise"], keyNutrients: ["fiber", "potassium", "anethole"], notes: "Sweet anise-like bulb useful both raw and slow-cooked." },
  { slug: "celery", name: "Celery", botanicalName: "Apium graveolens", produceGroup: "aromatic_vegetable", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["autumn", "winter", "spring"], bestUses: ["juice", "broth", "salads"], keyNutrients: ["potassium", "apigenin", "water"], notes: "One of the foundational aromatic vegetables for stocks and green juices." },
  { slug: "onion", name: "Onion", botanicalName: "Allium cepa", produceGroup: "allium", color: "white, yellow, or red", alkalineRating: "neutral", peakSeason: ["summer", "autumn"], bestUses: ["saute", "roast", "broth"], keyNutrients: ["quercetin", "sulfur compounds", "fiber"], notes: "Aromatic backbone of savory cooking with major flavor-lifting value." },
  { slug: "garlic", name: "Garlic", botanicalName: "Allium sativum", produceGroup: "allium", color: "white", alkalineRating: "neutral", peakSeason: ["summer", "autumn"], bestUses: ["saute", "broth", "dressings"], keyNutrients: ["allicin", "sulfur compounds", "manganese"], notes: "Potent aromatic with a strong tradition of medicinal food use." },
  { slug: "nopales", name: "Nopales", botanicalName: "Opuntia ficus-indica", produceGroup: "cactus", color: "green", alkalineRating: "alkaline", peakSeason: ["spring", "summer"], bestUses: ["saute", "salads", "smoothies"], keyNutrients: ["fiber", "magnesium", "mucilage"], notes: "Cactus paddles with a tart, mineral flavor and a hydrating texture." },
  { slug: "asparagus", name: "Asparagus", botanicalName: "Asparagus officinalis", produceGroup: "spring_vegetable", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring"], bestUses: ["steam", "roast", "salads"], keyNutrients: ["folate", "asparagine", "fiber"], notes: "Tender seasonal spears that signal the transition into spring produce." },
  { slug: "artichoke", name: "Artichoke", botanicalName: "Cynara cardunculus var. scolymus", produceGroup: "flower_vegetable", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring", "autumn"], bestUses: ["steam", "braise", "dip base"], keyNutrients: ["fiber", "cynarin", "folate"], notes: "Worth the prep when liver-support meals need something celebratory." },
  { slug: "green-beans", name: "Green Beans", botanicalName: "Phaseolus vulgaris", produceGroup: "pod_vegetable", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["summer"], bestUses: ["steam", "saute", "salads"], keyNutrients: ["fiber", "vitamin C", "folate"], notes: "Quick-cooking pods that are best when still crisp-tender." },
  { slug: "snap-peas", name: "Snap Peas", botanicalName: "Pisum sativum var. macrocarpon", produceGroup: "pod_vegetable", color: "green", alkalineRating: "mildly_alkaline", peakSeason: ["spring"], bestUses: ["snacking", "stir-fry", "salads"], keyNutrients: ["fiber", "vitamin C", "plant protein"], notes: "Sweet, juicy pods that rarely need more than a quick toss or raw use." },
  { slug: "eggplant", name: "Eggplant", botanicalName: "Solanum melongena", produceGroup: "nightshade", color: "purple", alkalineRating: "neutral", peakSeason: ["summer"], bestUses: ["roast", "grill", "braise"], keyNutrients: ["nasunin", "fiber", "manganese"], notes: "Excellent at absorbing sauces and spice blends, but needs enough heat." },
  { slug: "tomato", name: "Tomato", botanicalName: "Solanum lycopersicum", produceGroup: "nightshade", color: "red", alkalineRating: "neutral", peakSeason: ["summer"], bestUses: ["salads", "sauces", "juice"], keyNutrients: ["lycopene", "vitamin C", "potassium"], notes: "Peak summer tomatoes deserve very little interference." },
];

export const produce: ProduceItem[] = expandProduce(produceProfiles).map((item, index) => ({
  ...item,
  id: toProduceId(index),
}));

export function getProduceBySlug(slug: string): ProduceItem | undefined {
  return produce.find((item) => item.slug === slug);
}

export function getProduceByGroup(group: string): ProduceItem[] {
  return produce.filter((item) => item.produce_group === group);
}

export const produceGroups = [...new Set(produce.map((item) => item.produce_group))].sort();