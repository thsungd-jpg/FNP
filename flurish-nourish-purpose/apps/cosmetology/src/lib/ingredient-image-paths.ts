import type { CosmetologyIngredient } from "../data/ingredients";

const ingredientImageSlugs = new Set([
  "acai-berry",
  "activated-charcoal",
  "ashwagandha",
  "baobab",
  "bentonite-clay",
  "black-seed",
  "black-seed-oil",
  "burdock-root",
  "calendula",
  "castor-oil",
  "chaga",
  "chamomile",
  "coconut-oil",
  "cordyceps",
  "dandelion",
  "diatomaceous-earth",
  "dong-quai",
  "goji-berry",
  "green-tea",
  "he-shou-wu",
  "hibiscus",
  "lemon-balm",
  "licorice-root",
  "marshmallow-root",
  "moringa",
  "neem",
  "neem-oil",
  "passionflower",
  "reishi",
  "rooibos",
  "saffron",
  "schisandra",
  "shatavari",
  "turmeric",
  "yarrow",
]);

const produceImageSlugs = new Set([
  "amla",
  "blueberry",
  "cranberry",
  "gotu-kola",
  "maitake",
  "papaya",
  "prickly-pear",
  "sage",
  "shiitake",
  "tamarind",
]);

const categoryFallbackImages: Record<string, string> = {
  oil: "/images/ingredients/castor_oil_sketch.png",
  butter: "/images/ingredients/coconut_oil_sketch.png",
  extract: "/images/ingredients/green_tea_sketch.png",
  clay: "/images/ingredients/bentonite_clay_sketch.png",
  wax: "/images/ingredients/calendula_sketch.png",
  essential_oil: "/images/ingredients/neem_oil_sketch.png",
  emulsifier: "/images/ingredients/coconut_oil_sketch.png",
  surfactant: "/images/ingredients/coconut_oil_sketch.png",
  preservative: "/images/ingredients/green_tea_sketch.png",
  herb: "/images/ingredients/calendula_sketch.png",
  root: "/images/ingredients/burdock_root_sketch.png",
  active_compound: "/images/ingredients/activated_charcoal_sketch.png",
  hydrosol: "/images/produce/sage_sketch.png",
  mineral: "/images/ingredients/diatomaceous_earth_sketch.png",
};

const explicitAliases: Record<string, string[]> = {
  "baobab-oil": ["baobab"],
  "moringa-oil": ["moringa"],
  "sea-buckthorn-oil": ["amla", "cranberry"],
  "rosehip-seed-oil": ["hibiscus", "prickly-pear"],
  "sweet-almond-oil": ["coconut-oil"],
  "marula-oil": ["baobab", "moringa"],
  "grapeseed-oil": ["blueberry"],
  "avocado-oil": ["papaya"],
  "pomegranate-seed-oil": ["cranberry"],
  "evening-primrose-oil": ["hibiscus"],
  "meadowfoam-seed-oil": ["calendula"],
  "tamanu-oil": ["neem-oil"],
  "jojoba-oil": ["castor-oil"],
  "argan-oil": ["castor-oil"],
  "hemp-seed-oil": ["black-seed-oil"],
  "squalane-olive": ["castor-oil"],
  "shea-butter": ["coconut-oil"],
  "cocoa-butter": ["coconut-oil"],
  "mango-butter": ["papaya"],
  "kokum-butter": ["baobab"],
  "cupuacu-butter": ["papaya"],
  "murumuru-butter": ["coconut-oil"],
  "sal-butter": ["coconut-oil"],
  "illipe-butter": ["coconut-oil"],
  "tucuma-butter": ["papaya"],
};

function toIngredientPath(slug: string) {
  return `/images/ingredients/${slug.replace(/-/g, "_")}_sketch.png`;
}

function toProducePath(slug: string) {
  return `/images/produce/${slug.replace(/-/g, "_")}_sketch.png`;
}

function getSlugCandidates(slug: string) {
  const normalizedBase = slug
    .replace(/-seed-oil$/, "")
    .replace(/-essential-oil$/, "")
    .replace(/-oil$/, "")
    .replace(/-butter$/, "")
    .replace(/-wax-beads$/, "")
    .replace(/-extract$/, "")
    .replace(/-powder$/, "")
    .replace(/-fruit$/, "")
    .replace(/-water$/, "")
    .replace(/-gel$/, "");

  return [
    slug,
    normalizedBase,
    normalizedBase.replace(/-seed$/, ""),
    ...(explicitAliases[slug] ?? []),
  ].filter((candidate, index, all) => candidate && all.indexOf(candidate) === index);
}

function isKnownLocalPath(path: string) {
  const ingredientMatch = path.match(/^\/images\/ingredients\/(.+)_sketch\.png$/);
  if (ingredientMatch) {
    return ingredientImageSlugs.has(ingredientMatch[1].replace(/_/g, "-"));
  }

  const produceMatch = path.match(/^\/images\/produce\/(.+)_sketch\.png$/);
  if (produceMatch) {
    return produceImageSlugs.has(produceMatch[1].replace(/_/g, "-"));
  }

  return false;
}

export function getCosmetologyIngredientImagePaths(
  ingredient: Pick<CosmetologyIngredient, "slug" | "category"> & { artwork_url?: string | null },
) {
  const paths: string[] = [];

  if (ingredient.artwork_url) {
    if (!ingredient.artwork_url.startsWith("/images/")) {
      paths.push(ingredient.artwork_url);
    } else if (isKnownLocalPath(ingredient.artwork_url)) {
      paths.push(ingredient.artwork_url);
    }
  }

  for (const candidate of getSlugCandidates(ingredient.slug)) {
    if (ingredientImageSlugs.has(candidate)) {
      paths.push(toIngredientPath(candidate));
    }

    if (produceImageSlugs.has(candidate)) {
      paths.push(toProducePath(candidate));
    }
  }

  paths.push(
    categoryFallbackImages[ingredient.category] ?? "/images/ingredients/calendula_sketch.png",
  );

  return paths.filter((path, index, all) => all.indexOf(path) === index);
}