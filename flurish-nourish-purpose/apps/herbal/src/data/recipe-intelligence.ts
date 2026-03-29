import type { HerbalRecipe } from "@fnp/types";

type RecipeData = Omit<HerbalRecipe, "id" | "created_at" | "updated_at">;

export interface RecipeIntelligence {
  culturalContext: string;
  nutritionPerspective: string;
  pantryProfile: string;
  servingSuggestion: string;
  techniqueFocus: string;
  ingredientHighlights: string[];
}

const traditionContext: Array<{ match: RegExp; note: string }> = [
  { match: /west african/i, note: "This preparation echoes West African grain, tomato, pepper, and groundnut traditions that often build depth through layered aromatics and one-pot structure." },
  { match: /east african/i, note: "This dish draws from East African spiced legume cooking, where slow onion development and deep seasoning create body without relying on animal products." },
  { match: /north african/i, note: "This recipe sits in a North African flavor family shaped by warm spices, legumes, preserved brightness, and slow braising." },
  { match: /caribbean|dr\. sebi/i, note: "This recipe is framed through Caribbean foodways, where mineral-rich plants, coconut, greens, and bright herbal aromatics often anchor plant-based meals." },
  { match: /mexican|central american|south american|andean|brazilian|native american/i, note: "This preparation belongs to a broad American plant-food lineage built around beans, grains, squash, cactus, roots, herbs, and bright acids." },
  { match: /south asian|ayurveda|ayurvedic/i, note: "This dish reflects South Asian kitchen logic: layered spices, legumes or vegetables, and texture built through patient cooking rather than heaviness." },
  { match: /southeast asian/i, note: "This recipe leans into Southeast Asian plant-based balance, where herbs, coconut, acidity, and layered aromatics keep rich ingredients feeling vivid." },
  { match: /east asian|traditional chinese medicine/i, note: "This preparation draws on East Asian kitchen patterns that prioritize broth clarity, gentle simmering, fermented depth, and vegetable balance." },
  { match: /levantine/i, note: "This dish sits comfortably in a Levantine plant-based tradition where grains, pulses, herbs, acid, and caramelized aromatics work together as a complete meal." },
  { match: /european herbalism|western herbalism|kitchen herbalism/i, note: "This recipe blends food and herbal practice, using accessible pantry ingredients to make a restorative, everyday plant-based preparation." },
];

const proteinKeywords = ["bean", "beans", "lentil", "lentils", "chickpea", "chickpeas", "tofu", "peanut", "peanut butter", "hemp", "pumpkin seed", "seeds"];
const greensKeywords = ["spinach", "kale", "collard", "collards", "callaloo", "amaranth", "bok choy", "greens", "parsley", "cabbage", "taro leaves"];
const carbohydrateKeywords = ["fonio", "rice", "quinoa", "soba", "potato", "plantain", "corn", "pumpkin", "sweet potato", "jackfruit"];
const fatKeywords = ["coconut milk", "avocado", "olive oil", "avocado oil", "peanut butter", "seeds"];
const acidKeywords = ["lime", "lemon", "vinegar", "tomato", "tomatoes"];
const fermentationKeywords = ["doenjang", "miso", "vinegar", "curtido"];
const aromaticKeywords = ["onion", "garlic", "ginger", "scallion", "scallions", "thyme", "cumin", "coriander", "turmeric", "allspice", "curry leaves"];

export function deriveRecipeIntelligence(recipe: RecipeData): RecipeIntelligence {
  const ingredientNames = recipe.ingredients_detail.map((ingredient) => (ingredient.name ?? "").toLowerCase());
  const title = recipe.title.toLowerCase();

  const culturalContext =
    traditionContext.find((entry) => entry.match.test(recipe.tradition ?? ""))?.note ??
    `${recipe.title} is framed as a plant-based kitchen recipe with an emphasis on traditional flavor logic and everyday accessibility.`;

  const nutritionPerspective = buildNutritionPerspective(recipe, ingredientNames);
  const pantryProfile = buildPantryProfile(ingredientNames);
  const servingSuggestion = buildServingSuggestion(recipe, ingredientNames, title);
  const techniqueFocus = buildTechniqueFocus(recipe, title);
  const ingredientHighlights = buildIngredientHighlights(recipe, ingredientNames);

  return {
    culturalContext,
    nutritionPerspective,
    pantryProfile,
    servingSuggestion,
    techniqueFocus,
    ingredientHighlights,
  };
}

function buildNutritionPerspective(recipe: RecipeData, ingredientNames: string[]) {
  const notes: string[] = [];

  if (containsAny(ingredientNames, proteinKeywords)) {
    notes.push("It carries a meaningful plant-protein base from legumes, soy, seeds, or groundnuts.");
  }

  if (containsAny(ingredientNames, greensKeywords)) {
    notes.push("Leafy vegetables and herbs push the meal toward a greener, more mineral-aware profile.");
  }

  if (containsAny(ingredientNames, carbohydrateKeywords)) {
    notes.push("Starches or grains provide enough carbohydrate structure to make the dish feel like a complete meal rather than a side.");
  }

  if (containsAny(ingredientNames, fatKeywords)) {
    notes.push("Fats from coconut, avocado, seeds, or oils give the recipe longer-lasting energy and better flavor carry." );
  }

  if (recipe.benefit_tags.length > 0) {
    notes.push(`Its stated focus areas are ${recipe.benefit_tags.map(formatTag).join(", ")}.`);
  }

  return notes.join(" ");
}

function buildPantryProfile(ingredientNames: string[]) {
  const notes: string[] = [];

  if (containsAny(ingredientNames, aromaticKeywords)) {
    notes.push("The flavor base relies on aromatics and spice layering rather than added richness.");
  }

  if (containsAny(ingredientNames, acidKeywords)) {
    notes.push("Acidic ingredients keep the final dish lifted and prevent the savory elements from reading flat.");
  }

  if (containsAny(ingredientNames, fermentationKeywords)) {
    notes.push("Fermented or sharp pantry elements add depth that would otherwise require a longer cooking arc.");
  }

  if (notes.length === 0) {
    notes.push("The pantry profile is straightforward and flexible, which makes this recipe easy to fold into regular weekly cooking.");
  }

  return notes.join(" ");
}

function buildServingSuggestion(recipe: RecipeData, ingredientNames: string[], title: string) {
  if (title.includes("salad")) {
    return "Serve this cold or lightly chilled, ideally close to assembly so the textures stay clean and bright.";
  }

  if (title.includes("stew") || title.includes("curry") || title.includes("tagine") || title.includes("wat") || title.includes("broth")) {
    return "Serve this hot in a bowl, and let it stand for a few minutes before eating so the broth or sauce settles into the starches and aromatics.";
  }

  if (title.includes("bowl") || containsAny(ingredientNames, ["rice", "quinoa", "fonio", "soba"])) {
    return "This works best as a full bowl-style meal, with the starch base underneath and the brightest herbs or acids added near the end.";
  }

  return `${recipe.title} is best treated as a composed plant-based main rather than a garnish or side.`;
}

function buildTechniqueFocus(recipe: RecipeData, title: string) {
  const instructionText = recipe.instructions
    .map((step) => `${step.instruction} ${step.tip ?? ""}`)
    .join(" ")
    .toLowerCase();

  if (instructionText.includes("caramel") || instructionText.includes("slowly") || instructionText.includes("deeply")) {
    return "The main technical lever is patience: the recipe gets better when onions, spices, or the base are allowed to cook down fully before the final simmer.";
  }

  if (title.includes("salad") || title.includes("gado")) {
    return "The technical priority is contrast: keep ingredients distinct so the final plate retains crunch, tenderness, herbs, and dressing as separate layers.";
  }

  if (title.includes("broth") || instructionText.includes("gentle simmer")) {
    return "The technique emphasis is restraint. Avoid aggressive boiling so the broth stays clean and the vegetables keep definition.";
  }

  return `This ${recipe.complexity} recipe is mostly about sequencing: build the aromatic base, develop the middle layer, and finish with the most delicate ingredients last.`;
}

function buildIngredientHighlights(recipe: RecipeData, ingredientNames: string[]) {
  const highlights: string[] = [];

  const pushIfPresent = (keyword: string, sentence: string) => {
    if (ingredientNames.some((name) => name.includes(keyword)) && !highlights.includes(sentence)) {
      highlights.push(sentence);
    }
  };

  pushIfPresent("fonio", "Fonio gives the dish a quick-cooking grain backbone with a lighter texture than many larger grains.");
  pushIfPresent("lentil", "Lentils create body, protein, and a naturally thickened finish without extra starch.");
  pushIfPresent("chickpea", "Chickpeas bring satiety and help the recipe hold up as a full meal.");
  pushIfPresent("coconut milk", "Coconut milk softens spice edges and gives the dish a fuller, more rounded finish.");
  pushIfPresent("greens", "Leafy greens shift the plate toward a more mineral-forward and herbaceous profile.");
  pushIfPresent("spinach", "Spinach adds fast-cooking green volume without demanding long prep.");
  pushIfPresent("callaloo", "Callaloo-style greens give the dish a distinctly Caribbean softness and vegetal depth.");
  pushIfPresent("jackfruit", "Young jackfruit contributes chew and structure, letting the dish feel substantial while remaining plant-based.");
  pushIfPresent("tofu", "Tofu contributes a clean protein anchor that absorbs surrounding broth and seasoning well.");
  pushIfPresent("quinoa", "Quinoa provides grain structure while also reinforcing the recipe's protein and mineral profile.");
  pushIfPresent("peanut butter", "Groundnut richness turns the broth into a more sustaining stew without losing its plant-based frame.");
  pushIfPresent("doenjang", "Doenjang adds fermented savory depth that makes a short ingredient list taste much older and fuller.");

  if (highlights.length === 0) {
    return recipe.ingredients_detail.slice(0, 3).map((ingredient) => `${ingredient.name} helps define the recipe's core flavor direction and overall structure.`);
  }

  return highlights.slice(0, 4);
}

function containsAny(values: string[], keywords: string[]) {
  return values.some((value) => keywords.some((keyword) => value.includes(keyword)));
}

function formatTag(value: string) {
  return value
    .split(/[-_]/g)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}