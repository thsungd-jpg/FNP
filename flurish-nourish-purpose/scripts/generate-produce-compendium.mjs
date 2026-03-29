import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const DATA_DATE = "2026-03-11";

const sourceFiles = {
  core: path.join(repoRoot, "apps/herbal/src/data/produce.ts"),
  vol1: path.join(repoRoot, "apps/herbal/src/data/produce-expansion-vol1.ts"),
  vol2: path.join(repoRoot, "apps/herbal/src/data/produce-expansion-vol2.ts"),
};

const outputFile = path.join(repoRoot, "apps/herbal/src/data/produce-compendium.json");

const groupProfiles = {
  leafy_green: {
    family: "leaf crop",
    flavor: "fresh, grassy, mineral, and often gently bitter",
    texture: "leafy, tender to sturdy depending on maturity",
    storage: "Wrap loosely in a dry towel and refrigerate in a breathable container. Use quickly once washed.",
    selection: "Choose crisp leaves with no slime, yellowing, or heavy wilting.",
    prep: "Rinse thoroughly, trim tired stems, and use raw, lightly wilted, or briefly sauteed.",
    pairings: ["citrus", "olive oil", "alliums", "nuts and seeds", "legumes"],
    wellness: "Often used as a mineral-rich base for high-volume, low-calorie meals.",
  },
  brassica: {
    family: "cruciferous vegetable",
    flavor: "clean, vegetal, peppery, and sometimes sulfurous when overcooked",
    texture: "crisp to dense, with stems and florets that reward precise cooking",
    storage: "Keep cold and dry; whole heads store longer than trimmed pieces.",
    selection: "Look for compact heads, vivid color, and no dark spotting or soft areas.",
    prep: "Trim tough ends, cut evenly, and favor roasting, steaming, or high-heat sauteing.",
    pairings: ["mustard", "garlic", "lemon", "sesame", "broth"],
    wellness: "Frequently centered in produce-forward meals for fiber and glucosinolate exposure.",
  },
  root: {
    family: "storage root or tuber",
    flavor: "earthy, sweet, nutty, peppery, or starchy depending on species",
    texture: "firm and dense raw, softening substantially with heat",
    storage: "Store unwashed in a cool, dark, well-ventilated place or in the crisper depending on tenderness.",
    selection: "Choose heavy, firm roots free of shriveling, deep cuts, or wet spots.",
    prep: "Scrub thoroughly, peel if needed, and roast, simmer, mash, grate, or ferment.",
    pairings: ["warming spices", "herbs", "alliums", "acids", "broths"],
    wellness: "Typically provides satiety, seasonal grounding, and dependable complex carbohydrate energy.",
  },
  gourd: {
    family: "vining cucurbit",
    flavor: "mild to sweet, sometimes watery, sometimes dense and squash-like",
    texture: "hydrating and tender when young, denser in mature winter squashes",
    storage: "Tender gourds belong in the refrigerator; hard-skinned winter squashes prefer cool dry storage.",
    selection: "Look for intact skin, no collapse near the stem, and weight that matches size.",
    prep: "Peel or seed as needed and match cooking time to water content and maturity.",
    pairings: ["ginger", "garlic", "chilies", "coconut", "fresh herbs"],
    wellness: "Useful for volume, hydration, or comfort-food structure depending on the cultivar.",
  },
  fruit: {
    family: "fruiting produce",
    flavor: "sweet, aromatic, and acid-balanced depending on ripeness",
    texture: "juicy, fleshy, or creamy depending on cultivar",
    storage: "Ripen at room temperature when needed, then refrigerate briefly to slow decline.",
    selection: "Choose fruit with varietal aroma, appropriate give, and no fermentation smell.",
    prep: "Wash well, trim bruised portions, and use raw, blended, roasted, or preserved.",
    pairings: ["citrus", "mint", "ginger", "greens", "cultured preparations"],
    wellness: "Often contributes hydration, polyphenols, and meal brightness with relatively low preparation burden.",
  },
  tropical_fruit: {
    family: "tropical fruit",
    flavor: "fragrant, lush, and often sweet-acidic or custardy",
    texture: "juicy, creamy, fibrous, or gelatinous depending on species",
    storage: "Most ripen best at room temperature and bruise easily once fully mature.",
    selection: "Use aroma, skin color shift, and slight give rather than surface perfection alone.",
    prep: "Peel or seed carefully and use fresh, blended, chilled, or lightly cooked.",
    pairings: ["lime", "coconut", "fresh chile", "mint", "ginger"],
    wellness: "Adds sensory richness and often supports fruit-forward hydration and recovery meals.",
  },
  temperate_fruit: {
    family: "temperate fruit",
    flavor: "sweet-tart, aromatic, and structurally balanced",
    texture: "crisp, tender, or dense depending on ripeness and species",
    storage: "Cool storage usually extends life, especially for firm orchard fruit.",
    selection: "Choose fruit with intact skin, varietal fragrance, and no mealy feel.",
    prep: "Use raw, poached, roasted, juiced, or baked depending on acidity and firmness.",
    pairings: ["warming spices", "nuts", "greens", "citrus", "honeyed dressings"],
    wellness: "Well suited to seasonal transition cooking and fiber-forward snack planning.",
  },
  citrus: {
    family: "citrus fruit",
    flavor: "bright, acidic, aromatic, and often floral or bitter in the peel",
    texture: "segmental and juicy with concentrated oil in the zest",
    storage: "Keep cool and dry; zest or juice before fruit dries out.",
    selection: "Choose fruit that feels heavy for size with taut skin and fresh aroma.",
    prep: "Use juice, zest, peel, or segment flesh depending on bitterness tolerance.",
    pairings: ["olive oil", "herbs", "greens", "sea vegetables", "berries"],
    wellness: "Commonly used to sharpen flavor, improve palatability, and support produce-heavy meals.",
  },
  berry: {
    family: "berry or berry-like fruit",
    flavor: "sweet-tart, fragrant, and frequently polyphenol-rich",
    texture: "delicate, juicy, and easily crushed",
    storage: "Keep dry and cold, and do not wash until just before use.",
    selection: "Avoid leaking containers, mold, or dull skin bloom loss.",
    prep: "Handle gently and use fresh, frozen, dried, or blended.",
    pairings: ["citrus", "mint", "coconut", "yogurt-style bases", "chia"],
    wellness: "Often prioritized when antioxidant density and low-prep fruit options are desired.",
  },
  vine_fruit: {
    family: "vine fruit",
    flavor: "sweet, refreshing, and skin- or seed-dependent in complexity",
    texture: "juicy and poppy or tender depending on variety",
    storage: "Refrigerate for short holding; remove spoiled clusters promptly.",
    selection: "Look for plump fruit attached firmly to green, not brittle, stems.",
    prep: "Rinse just before serving; use whole, halved, frozen, juiced, or roasted.",
    pairings: ["cheese-style accompaniments", "herbs", "nuts", "citrus", "greens"],
    wellness: "Useful for quick energy, hydration, and polyphenol variety.",
  },
  stone_fruit: {
    family: "drupe or stone fruit",
    flavor: "perfumed, sweet-tart, and highly ripeness-dependent",
    texture: "succulent with a central pit",
    storage: "Ripen at room temperature, then chill briefly if needed.",
    selection: "Choose fragrant fruit with slight give and no bruised seams.",
    prep: "Pit carefully and use raw, poached, grilled, or preserved.",
    pairings: ["vanilla", "citrus", "herbs", "greens", "nuts"],
    wellness: "Adds variety and seasonal pleasure while keeping produce intake appealing.",
  },
  melon: {
    family: "melon",
    flavor: "sweet, cooling, and water-rich",
    texture: "juicy, soft, and highly hydrating",
    storage: "Whole melons can hold cool; cut melon should be tightly covered and chilled.",
    selection: "Use aroma, weight, and varietal rind cues to judge maturity.",
    prep: "Chill well, cut cleanly, and keep cross-contact low because of high water activity.",
    pairings: ["lime", "mint", "salty accents", "berries", "soft herbs"],
    wellness: "Usually chosen for hydration, ease of digestion, and hot-weather appetite support.",
  },
  legume: {
    family: "fresh legume",
    flavor: "green, grassy, sweet, or earthy depending on maturity",
    texture: "pod-crisp or creamy when shelled",
    storage: "Refrigerate and use promptly to preserve sweetness and snap.",
    selection: "Choose bright pods or beans with no limpness or blackening.",
    prep: "Trim, shell, or blanch according to the form being used.",
    pairings: ["alliums", "herbs", "greens", "broths", "grains"],
    wellness: "Supports fiber and plant-protein diversity while keeping meals produce-centered.",
  },
  herb: {
    family: "culinary herb",
    flavor: "aromatic, volatile, and identity-defining even in small amounts",
    texture: "leafy, tender, or resinous depending on species",
    storage: "Treat tender herbs like flowers and hardy herbs like woody greens.",
    selection: "Seek strong aroma, vivid color, and no blackening or slime.",
    prep: "Use raw for lift or add late in cooking to protect delicate volatiles.",
    pairings: ["citrus", "olive oil", "alliums", "broths", "fruits"],
    wellness: "Often contributes concentrated aromatics, phytonutrients, and digestive appeal.",
  },
  allium: {
    family: "allium",
    flavor: "pungent, sulfurous, sweetening dramatically with heat",
    texture: "crisp raw and tender, jammy, or brothy when cooked",
    storage: "Store bulbs cool and dry; refrigerate cut pieces separately.",
    selection: "Choose firm bulbs or stalks with no sprouting, mushiness, or wet necks.",
    prep: "Slice according to desired dissolution, from sharp raw bite to slow caramelization.",
    pairings: ["roots", "greens", "mushrooms", "legumes", "acid"],
    wellness: "Serves as both flavor architecture and a classic sulfur-rich vegetable category.",
  },
  mushroom: {
    family: "culinary fungus",
    flavor: "umami-rich, earthy, savory, and often deeply aromatic",
    texture: "spongy, meaty, or delicate depending on species",
    storage: "Keep cool and dry in paper or breathable packaging; avoid sealed moisture traps.",
    selection: "Choose dry, intact fruiting bodies without slime or ammonia odor.",
    prep: "Brush clean, trim tough ends, and cook with enough heat to release moisture.",
    pairings: ["thyme", "garlic", "broth", "tamari", "roots"],
    wellness: "Commonly used for savory depth and, in some traditions, wider functional-food interest.",
  },
  sea_vegetable: {
    family: "marine plant or algae",
    flavor: "saline, mineral, savory, and oceanic",
    texture: "silky, crisp, gelatinous, or leathery depending on species and processing",
    storage: "Keep dried forms airtight and protected from humidity; fresh forms should stay very cold.",
    selection: "Avoid stale odor, discoloration, or damp clumping in dried products.",
    prep: "Rinse to manage salinity, then soak, simmer, or use sparingly as a mineral accent.",
    pairings: ["sesame", "citrus", "ginger", "broths", "rice-based dishes"],
    wellness: "Often chosen for mineral density and savory depth in lighter plant-forward meals.",
  },
  sprout: {
    family: "sprouted seed or grain",
    flavor: "fresh, green, nutty, and highly perishable",
    texture: "tender, crisp, and water-rich",
    storage: "Keep refrigerated and very dry; use fast because quality turns quickly.",
    selection: "Choose crisp sprouts with no sour odor, browning, or slime.",
    prep: "Rinse gently and add near the end of preparation to preserve crunch.",
    pairings: ["salads", "sandwiches", "bowls", "citrus", "light dressings"],
    wellness: "Adds freshness, texture, and concentrated young-plant character.",
  },
  flower_vegetable: {
    family: "edible flower or floral bud",
    flavor: "delicate, vegetal, floral, or faintly sweet",
    texture: "tender and often short-lived",
    storage: "Store cold and protected from crushing or free moisture.",
    selection: "Pick vivid color, springy petals or buds, and no browning edges.",
    prep: "Use gently to preserve texture, color, and visual appeal.",
    pairings: ["soft herbs", "citrus", "light broths", "eggs", "fresh cheeses"],
    wellness: "Usually more about phytochemical diversity and sensory elegance than bulk nutrition.",
  },
  stalk: {
    family: "stalk or stem vegetable",
    flavor: "crisp, vegetal, and sometimes aromatic or slightly bitter",
    texture: "fibrous to juicy depending on maturity",
    storage: "Refrigerate upright or wrapped to limit moisture loss.",
    selection: "Choose rigid stalks with no split ends or interior pith collapse.",
    prep: "Peel strings where needed and slice according to fiber direction.",
    pairings: ["broths", "alliums", "herbs", "citrus", "creamy textures"],
    wellness: "Useful for crunch, structure, and vegetable volume with modest energy load.",
  },
  aquatic: {
    family: "aquatic vegetable",
    flavor: "clean, mineral, and sometimes slightly sweet or marshy",
    texture: "crisp or succulent with high water content",
    storage: "Keep very cold and use quickly because tenderness drops fast.",
    selection: "Look for turgid structure and no swampy or sour odor.",
    prep: "Rinse carefully to remove grit and cook lightly unless the ingredient is commonly eaten raw.",
    pairings: ["ginger", "sesame", "broth", "rice", "light acids"],
    wellness: "Often brings hydration, mineral character, and textural novelty.",
  },
  nightshade: {
    family: "nightshade vegetable or pepper",
    flavor: "sweet, savory, grassy, or pungent-hot depending on the cultivar",
    texture: "juicy, tender, or thin-walled",
    storage: "Hold cool but not freezing; very cold storage can mute texture in some peppers and tomatoes.",
    selection: "Choose glossy skin, good weight, and no wrinkling.",
    prep: "Use raw for brightness or roast, char, or saute to deepen sweetness.",
    pairings: ["alliums", "herbs", "citrus", "smoke", "legumes"],
    wellness: "Often prized more for flavor architecture and carotenoid diversity than alkalinity alone.",
  },
  aromatic_vegetable: {
    family: "aromatic vegetable",
    flavor: "fragrant, anise-like, or savory depending on species",
    texture: "crisp and layered, softening sweetly in heat",
    storage: "Refrigerate whole and trim only when ready to use.",
    selection: "Seek firmness, strong aroma, and no interior browning.",
    prep: "Slice thin for raw use or sweat gently to build broth and sauce bases.",
    pairings: ["citrus", "olive oil", "white beans", "roots", "broths"],
    wellness: "Useful for digestibility, flavor lift, and vegetable complexity.",
  },
  spring_vegetable: {
    family: "spring vegetable",
    flavor: "green, vivid, and seasonally tender",
    texture: "snappy and fast-cooking",
    storage: "Keep cold and use during peak freshness rather than long storage.",
    selection: "Choose taut spears or shoots with moist cut ends and no limpness.",
    prep: "Use quick cooking to preserve color, snap, and aromatic freshness.",
    pairings: ["lemon", "eggs", "peas", "soft herbs", "olive oil"],
    wellness: "Strong fit for seasonal reset meals because flavor is lively and energy density is low.",
  },
  cactus: {
    family: "cactus vegetable",
    flavor: "tart, green, and slightly mucilaginous",
    texture: "succulent and hydrating",
    storage: "Refrigerate wrapped and use before pads lose firmness.",
    selection: "Choose young, unblemished paddles with no deep cuts.",
    prep: "Trim spines fully, rinse, and grill, saute, or dice for salads.",
    pairings: ["lime", "chile", "cilantro", "onion", "beans"],
    wellness: "Often used in warm climates where hydration and fiber are both important.",
  },
  miscellaneous: {
    family: "specialty produce",
    flavor: "varies widely by species",
    texture: "varies widely by species and maturity",
    storage: "Storage depends on tenderness and water content; use quickly when in doubt.",
    selection: "Favor freshness, intact structure, and absence of spoilage or off-odor.",
    prep: "Match preparation to the ingredient's water content, fiber level, and traditional use.",
    pairings: ["herbs", "citrus", "broths", "alliums", "grains"],
    wellness: "This category is diverse, so usefulness depends heavily on species-specific context.",
  },
  pod_vegetable: {
    family: "pod vegetable",
    flavor: "sweet-green and fresh when young",
    texture: "snappy, juicy, and fiber-lined",
    storage: "Keep cold and dry and use while the pods still snap cleanly.",
    selection: "Choose taut pods without limpness or seed bulging unless mature seeds are intended.",
    prep: "Trim ends, string if needed, and cook just until vivid.",
    pairings: ["mint", "shallot", "lemon", "butter-style sauces", "grains"],
    wellness: "Useful for fiber and freshness without the heaviness of dried legumes.",
  },
};

const supportMap = [
  { match: /(vit c|citrus bioflavonoids)/i, value: "antioxidant and collagen-supportive nutrition" },
  { match: /(fiber|inulin|pectin|glucomannan|fos|prebiotic)/i, value: "gut-friendly bulk and fermentation support" },
  { match: /(potassium|magnesium)/i, value: "electrolyte and neuromuscular support" },
  { match: /(iron|folate|b12|b6|thiamine|riboflavin|niacin)/i, value: "blood-building and energy-metabolism support" },
  { match: /(anthocyanins|polyphenols|flavonoids|resveratrol|ellagic acid|betalains|xanthones)/i, value: "polyphenol-rich oxidative stress buffering" },
  { match: /(glucosinolate|sulforaphane|isothiocyanate|cynarin)/i, value: "detox-enzyme and bitter-green style support" },
  { match: /(vit a|beta-carotene|carotenoids|lutein|zeaxanthin)/i, value: "vision, skin, and mucosal support" },
  { match: /(omega-3|omega-7|mct|fatty acids)/i, value: "lipid and membrane nourishment" },
  { match: /(iodine|sea minerals|minerals)/i, value: "trace-mineral diversity" },
  { match: /(protein|amino acids)/i, value: "plant protein contribution" },
  { match: /(capsaicin)/i, value: "circulatory-warming pungency" },
  { match: /(adaptogen|withanolides|cordycepin|hericenones|erinacines|beta-glucans|psk|psp)/i, value: "functional-food style resilience support" },
];

const cautionRules = [
  { match: /(iodine|sea_vegetable)/i, text: "Marine vegetables can deliver concentrated iodine, so portion size matters for people monitoring thyroid-related intake." },
  { match: /(oxalic acid|oxalate)/i, text: "Oxalate-rich foods are often rotated or balanced with calcium-rich foods when sensitive diners are planning long-term intake." },
  { match: /(capsaicin)/i, text: "Capsaicin-heavy peppers can overwhelm a dish quickly and may irritate sensitive mouths or digestion." },
  { match: /(grapefruit|ugli-fruit|pomelo|tangelo)/i, text: "Some citrus types have notable food-drug interaction reputations, so medication-aware use is prudent." },
  { match: /(mushroom)/i, text: "Wild mushroom identity matters; cultivated sourcing or expert identification is the safest route." },
  { match: /(sprout)/i, text: "Sprouts are extremely perishable and should be handled with strong cold-chain discipline." },
  { match: /(ackee)/i, text: "Ackee requires correct ripeness and traditional handling; unripe fruit is not used casually." },
  { match: /(cassava)/i, text: "Cassava is a traditional staple, but it depends on correct peeling and preparation rather than raw use." },
  { match: /(elderberry)/i, text: "Raw elderberry preparations are typically approached cautiously; cooked or processed forms are more common." },
  { match: /(rhubarb)/i, text: "Rhubarb is valued for its stalks, while the leaves are not treated as edible produce." },
  { match: /(chaya)/i, text: "Chaya is usually cooked rather than treated like an ordinary raw salad green." },
  { match: /(bamboo-shoots)/i, text: "Fresh bamboo shoots benefit from proper boiling or soaking before regular culinary use." },
  { match: /(nettles)/i, text: "Fresh nettles need careful handling because the raw plant stings before cooking or processing." },
  { match: /(fiddlehead)/i, text: "Fiddleheads are generally cooked rather than eaten raw." },
];

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function extractArrayLiteral(source, declaration) {
  const start = source.indexOf(declaration);
  if (start === -1) {
    throw new Error(`Could not find declaration: ${declaration}`);
  }

  const arrayStart = source.indexOf("[", start + declaration.length);
  if (arrayStart === -1) {
    throw new Error(`Could not find array start for declaration: ${declaration}`);
  }

  let depth = 0;
  let inString = false;
  let stringQuote = "";
  let escaped = false;

  for (let index = arrayStart; index < source.length; index += 1) {
    const char = source[index];

    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }

      if (char === "\\") {
        escaped = true;
        continue;
      }

      if (char === stringQuote) {
        inString = false;
        stringQuote = "";
      }

      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      inString = true;
      stringQuote = char;
      continue;
    }

    if (char === "[") {
      depth += 1;
      continue;
    }

    if (char === "]") {
      depth -= 1;
      if (depth === 0) {
        return source.slice(arrayStart, index + 1);
      }
    }
  }

  throw new Error(`Unbalanced array for declaration: ${declaration}`);
}

function evaluateArrayLiteral(arrayLiteral) {
  return Function(`"use strict"; return (${arrayLiteral});`)();
}

function normalizeSeason(value) {
  return value.toLowerCase().replace(/\s+/g, "_");
}

function titleCase(value) {
  return value
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function humanList(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}

function toId(index) {
  return `prd-${String(index + 1).padStart(3, "0")}`;
}

function normalizeBotanicalName(value) {
  if (!value || value === "—") return null;
  return value;
}

function canonicalName(name) {
  return name.replace(/\s*\([^)]*\)/g, "").trim();
}

function extractAliases(name) {
  const aliases = [];
  const seen = new Set();
  const matches = [...name.matchAll(/\(([^)]+)\)/g)];

  for (const match of matches) {
    for (const part of match[1].split(/\s*[,;/]\s*|\s+or\s+/i)) {
      const cleaned = part.trim();
      if (cleaned && !seen.has(cleaned)) {
        seen.add(cleaned);
        aliases.push(cleaned);
      }
    }
  }

  const base = canonicalName(name);
  if (base !== name && !seen.has(base)) {
    aliases.unshift(base);
  }

  return aliases;
}

function classifyDensity(value, bands) {
  for (const band of bands) {
    if (value <= band.max) return band.label;
  }
  return bands.at(-1).label;
}

function phNarrative(value) {
  if (value < 3.5) return "distinctly acidic in measured chemistry despite its broader alkaline-diet framing in some traditions";
  if (value < 5) return "moderately acidic in measured chemistry with a flavor profile that often reads bright or tart";
  if (value < 6.5) return "near the middle of the culinary pH spectrum, often reading balanced rather than sharply acidic";
  return "relatively high on the produce pH spectrum and often associated with greener, mineral, or more savory character";
}

function deriveClimateProfile(text) {
  const value = text.toLowerCase();
  if (value.includes("tropical perennial")) return "tropical and frost-sensitive";
  if (value.includes("subtropical evergreen")) return "subtropical with mild-winter preference";
  if (value.includes("cool-season brassica") || value.includes("cool-season crop")) return "cool-season and generally frost tolerant or frost appreciative";
  if (value.includes("warm-season annual")) return "warm-season and heat loving";
  if (value.includes("indoor micro-crop")) return "indoor controlled-environment friendly";
  if (value.includes("marine beds") || value.includes("aquaculture")) return "marine or coastal harvest system";
  if (value.includes("shallow freshwater")) return "aquatic or wetland growing system";
  if (value.includes("perennial vine")) return "perennial vining habit in suitable climates";
  if (value.includes("deciduous")) return "temperate orchard or perennial tree ecology";
  if (value.includes("annual or perennial herb")) return "herbaceous and flexible across garden or container systems";
  return "mixed or source-generic growing conditions";
}

function deriveAvailabilityProfile(peakSeason, scarcity) {
  const seasonText = humanList(peakSeason.map((item) => item.replace(/_/g, " ")));
  const scarcityText = scarcity.replace(/_/g, " ");
  return `Peak interest clusters around ${seasonText || "the listed season window"}, with overall market availability described in the source as ${scarcityText}.`;
}

function deriveSupportAreas(keyNutrients) {
  const values = [];
  const seen = new Set();

  for (const nutrient of keyNutrients) {
    for (const rule of supportMap) {
      if (rule.match.test(nutrient) && !seen.has(rule.value)) {
        seen.add(rule.value);
        values.push(rule.value);
      }
    }
  }

  return values.slice(0, 4);
}

function deriveCautions(profile) {
  const haystack = [
    profile.slug,
    profile.name,
    profile.produceGroup,
    ...profile.keyNutrients,
    profile.notes,
  ].join(" | ");

  const cautions = [];

  for (const rule of cautionRules) {
    if (rule.match.test(haystack)) {
      cautions.push(rule.text);
    }
  }

  if (profile.scarcity === "very_rare") {
    cautions.push("Very rare produce often comes with narrow sourcing windows, variable quality, and limited handling familiarity in general retail channels.");
  }

  return [...new Set(cautions)];
}

function deriveExpandedUses(profile) {
  const group = groupProfiles[profile.produceGroup] || groupProfiles.miscellaneous;
  const uses = [...profile.bestUses];
  const additions = [];

  if (/smoothies|juice/.test(uses.join(" "))) additions.push("cold blends", "hydration-focused bowls");
  if (/roast|saute|steam|soup|stew/.test(uses.join(" "))) additions.push("sheet-pan cooking", "broth enrichment");
  if (/salads|garnish/.test(uses.join(" "))) additions.push("finishing accents", "raw texture contrast");
  if (profile.produceGroup === "mushroom") additions.push("umami layering", "broth concentrates");
  if (profile.produceGroup === "herb") additions.push("aromatic finishing", "infusions");
  if (profile.produceGroup === "citrus") additions.push("zest work", "acid balancing");
  if (profile.produceGroup === "root") additions.push("purees", "tray roasts");

  return [...new Set([...uses, ...additions, ...group.pairings.slice(0, 2)])].slice(0, 6);
}

function deriveFlavorProfile(profile) {
  const group = groupProfiles[profile.produceGroup] || groupProfiles.miscellaneous;
  const nutrientText = profile.keyNutrients.join(" ").toLowerCase();

  if (nutrientText.includes("capsaicin")) return `${group.flavor}, with a capsaicin-driven heat signature that can range from gentle to extreme.`;
  if (profile.produceGroup === "berry" || profile.produceGroup === "stone_fruit") return `${group.flavor}, with a sweet-tart balance that usually sharpens as acidity rises.`;
  if (profile.produceGroup === "citrus") return `${group.flavor}, where peel oils and juice acidity can behave like separate ingredients.`;
  if (profile.produceGroup === "mushroom") return `${group.flavor}, often becoming deeper and more savory as moisture cooks off.`;
  return `${group.flavor}.`;
}

function deriveTextureProfile(profile) {
  const group = groupProfiles[profile.produceGroup] || groupProfiles.miscellaneous;
  const note = profile.notes.toLowerCase();

  if (note.includes("fiber") && profile.nutritionPer100g.fiber_g >= 6) {
    return `${group.texture}, with enough fiber density to create a more substantial mouthfeel than its category average.`;
  }

  if (profile.produceGroup === "melon" || profile.produceGroup === "citrus") {
    return `${group.texture}, so cut size and chill level noticeably affect perceived quality.`;
  }

  return `${group.texture}.`;
}

function deriveNutrientSummary(profile) {
  const calories = classifyDensity(profile.nutritionPer100g.calories, [
    { max: 20, label: "very_low_calorie" },
    { max: 50, label: "low_calorie" },
    { max: 100, label: "moderate_calorie" },
    { max: 200, label: "energy_dense" },
    { max: Number.POSITIVE_INFINITY, label: "very_energy_dense" },
  ]);

  const fiber = classifyDensity(profile.nutritionPer100g.fiber_g, [
    { max: 1, label: "minimal_fiber" },
    { max: 3, label: "light_fiber" },
    { max: 6, label: "moderate_fiber" },
    { max: Number.POSITIVE_INFINITY, label: "high_fiber" },
  ]);

  const protein = classifyDensity(profile.nutritionPer100g.protein_g, [
    { max: 1, label: "trace_protein" },
    { max: 3, label: "light_protein" },
    { max: 6, label: "moderate_protein" },
    { max: Number.POSITIVE_INFINITY, label: "high_protein_for_produce" },
  ]);

  const supportAreas = deriveSupportAreas(profile.keyNutrients);
  const supportSentence = supportAreas.length
    ? `The nutrient emphasis points toward ${humanList(supportAreas)}.`
    : "The nutrient profile is directionally useful, even where the source does not provide micronutrient quantities.";

  return {
    calorie_density: calories,
    fiber_density: fiber,
    protein_density: protein,
    summary: `Per 100 grams this entry reads as ${calories.replace(/_/g, " ")} with ${fiber.replace(/_/g, " ")} and ${protein.replace(/_/g, " ")}. ${supportSentence}`,
    support_areas: supportAreas,
  };
}

function deriveAlkalineNarrative(profile) {
  return `The source classifies this item as ${profile.alkalineRating.replace(/_/g, " ")}, while the listed pH of ${profile.phBalance} is ${phNarrative(profile.phBalance)}.`;
}

function deriveSourceGaps(profile) {
  const gaps = [];
  if (!normalizeBotanicalName(profile.botanicalName)) gaps.push("Botanical name was unresolved in the source documents.");
  if (profile.origin === "Various") gaps.push("Origin was given generically as 'Various', so regional specificity is limited.");
  if (profile.origin.includes("Tropical Americas / Southeast Asia")) gaps.push("Origin field reflects a broad source bucket rather than a tightly bounded native range.");
  return gaps;
}

function deriveRawCookedPosture(profile) {
  const uses = new Set(profile.bestUses);
  const rawSignals = ["salads", "smoothies", "juice", "snacking", "garnish", "fruit bowls", "dressings"];
  const cookedSignals = ["roast", "saute", "steam", "soup", "stew", "braise", "broth", "boil", "bake", "grill", "stir-fry", "mash"];
  const rawCount = rawSignals.filter((item) => uses.has(item)).length;
  const cookedCount = cookedSignals.filter((item) => uses.has(item)).length;

  if (rawCount > cookedCount) return "raw_leaning";
  if (cookedCount > rawCount) return "cooked_leaning";
  return "mixed_use";
}

function derivePrimaryCulinaryRole(profile) {
  if (profile.produceGroup === "herb") return "aromatic accent and finishing ingredient";
  if (profile.produceGroup === "citrus") return "acid-balancing and aromatic brightener";
  if (profile.produceGroup === "mushroom") return "savory depth builder";
  if (profile.produceGroup === "root") return "grounding starch or structured base vegetable";
  if (profile.produceGroup === "leafy_green") return "mineral-rich volume base";
  if (profile.produceGroup === "berry" || profile.produceGroup === "fruit" || profile.produceGroup === "tropical_fruit") {
    return "fresh sweetness and hydration-forward fruit component";
  }
  if (profile.produceGroup === "allium") return "flavor architecture and aromatic backbone";
  if (profile.produceGroup === "gourd") return "hydrating vegetable or comfort-food carrier depending on maturity";
  return "specialty produce component with flexible supporting roles";
}

function deriveRipenessOrCookingArc(profile) {
  if (["fruit", "berry", "tropical_fruit", "temperate_fruit", "stone_fruit", "melon", "citrus", "vine_fruit"].includes(profile.produceGroup)) {
    return "Quality usually peaks when aroma, sugar, and acidity feel balanced; underripe fruit reads flat or austere, while overripe fruit drops structure quickly.";
  }

  if (profile.produceGroup === "mushroom") {
    return "The ingredient usually improves once surface moisture cooks off and deeper savory notes concentrate.";
  }

  if (["root", "gourd", "brassica", "nightshade"].includes(profile.produceGroup)) {
    return "Texture and sweetness usually sharpen with controlled heat, while overcooking can flatten character or push sulfur, wateriness, or mushiness depending on the species.";
  }

  if (profile.produceGroup === "herb") {
    return "Its most distinctive volatile compounds are strongest when handled lightly and added late rather than simmered aggressively.";
  }

  return "Its best eating quality depends on matching technique to water content, fiber structure, and maturity rather than forcing a single preparation style.";
}

function deriveOriginNarrative(profile, gaps) {
  if (profile.origin === "Various") {
    return "The source treats this ingredient as globally distributed or too diffuse for a narrow regional claim, so the context should be read as culinary rather than strict native-range botany.";
  }

  if (gaps.some((gap) => gap.includes("broad source bucket"))) {
    return `The source places this ingredient within ${profile.origin}, but that framing is broad enough to signal market-region shorthand rather than a definitive botanical origin claim.`;
  }

  return `The source associates this ingredient with ${profile.origin}, which helps anchor its market narrative, likely climatic preferences, and culinary lineage.`;
}

function deriveProcurementNarrative(profile) {
  const scarcityText = profile.scarcity.replace(/_/g, " ");

  if (profile.scarcity === "very_rare") {
    return "Procurement is specialist-led: expect narrow windows, uneven familiarity in retail handling, and a higher chance of substitution planning.";
  }

  if (profile.scarcity === "rare") {
    return `This is a ${scarcityText} item in the source, so quality usually matters more than frequency of appearance and sourcing often shifts toward specialty growers, ethnic markets, or seasonal producers.`;
  }

  if (profile.scarcity === "moderate") {
    return `This is a ${scarcityText} item in the source, suggesting it is obtainable with some regularity but still benefits from seasonal timing and quality discrimination.`;
  }

  return "This entry reads as a relatively dependable market ingredient, making it easier to build repeatable meal structures or substitution logic around it.";
}

function deriveSeasonalityNarrative(profile) {
  const seasons = humanList(profile.peakSeason.map((item) => item.replace(/_/g, " ")));
  const posture = deriveRawCookedPosture(profile).replace(/_/g, " ");
  return `The source places peak use in ${seasons}, and that seasonal window supports a ${posture} kitchen posture rather than one rigid preparation identity.`;
}

function deriveKitchenStrategy(profile, group) {
  const primaryRole = derivePrimaryCulinaryRole(profile);
  const posture = deriveRawCookedPosture(profile).replace(/_/g, " ");
  return `Treat this primarily as a ${primaryRole}. In practice it performs best when you respect its ${posture} tendency, use ${group.selection.toLowerCase()}, and pair technique with its water and fiber profile rather than following generic produce rules.`;
}

function deriveNutrientNarrative(profile, nutrientProfile) {
  const topNutrients = humanList(profile.keyNutrients.slice(0, 3));
  const support = nutrientProfile.support_areas.length
    ? `The strongest interpretive themes are ${humanList(nutrientProfile.support_areas)}.`
    : "The micronutrient direction is more qualitative than quantified in the source.";

  return `At 100 grams, this item sits in the ${nutrientProfile.calorie_density.replace(/_/g, " ")} range, with ${nutrientProfile.fiber_density.replace(/_/g, " ")} and ${nutrientProfile.protein_density.replace(/_/g, " ")}. The headline nutrients are ${topNutrients}. ${support}`;
}

function deriveWellnessNarrative(profile, group, nutrientProfile) {
  const support = nutrientProfile.support_areas.length
    ? humanList(nutrientProfile.support_areas)
    : "general produce diversity and meal brightness";

  return `In food-as-strategy terms, this entry is most useful for ${support}. Its broader role still depends on portion, preparation, and context, but the dataset frames it as ${group.wellness.toLowerCase()}`;
}

function deriveEntryOverview(profile, group, nutrientProfile, gaps) {
  const botanicalStatus = normalizeBotanicalName(profile.botanicalName)
    ? `Its botanical identity is explicitly provided as ${profile.botanicalName}.`
    : "Its botanical identity is not fully resolved in the source, so the entry should be read with stronger culinary than taxonomic confidence.";

  const limitationSentence = gaps.length
    ? `Source limitations remain visible here: ${gaps[0]}`
    : "The available source fields are coherent enough to support a moderate-to-high confidence summary.";

  return `${profile.name} is positioned in this compendium as a ${group.family} that primarily serves as ${derivePrimaryCulinaryRole(profile)}. ${nutrientProfile.summary} ${botanicalStatus} ${limitationSentence}`;
}

function buildEntry(profile, index, sourceLabel) {
  const group = groupProfiles[profile.produceGroup] || groupProfiles.miscellaneous;
  const botanicalName = normalizeBotanicalName(profile.botanicalName);
  const nutrientProfile = deriveNutrientSummary(profile);
  const cautions = deriveCautions(profile);
  const gaps = deriveSourceGaps(profile);

  return {
    id: toId(index),
    slug: profile.slug,
    name: profile.name,
    canonical_name: canonicalName(profile.name),
    aliases: extractAliases(profile.name),
    entry_overview: {
      abstract: deriveEntryOverview(profile, group, nutrientProfile, gaps),
      primary_culinary_role: derivePrimaryCulinaryRole(profile),
      raw_cooked_posture: deriveRawCookedPosture(profile),
    },
    taxonomy: {
      botanical_name: botanicalName,
      botanical_name_status: botanicalName ? "provided_in_source" : "missing_in_source",
      produce_group: profile.produceGroup,
      broad_family: group.family,
    },
    classification: {
      color: profile.color,
      scarcity: profile.scarcity,
      alkaline_rating: profile.alkalineRating,
      ph_balance: profile.phBalance,
      alkaline_context: deriveAlkalineNarrative(profile),
    },
    seasonality: {
      peak_season: profile.peakSeason.map(normalizeSeason),
      harvest_window_summary: `Peak seasons listed in the source are ${humanList(profile.peakSeason.map((item) => item.replace(/_/g, " ")))}.`,
      grow_harvest_season: profile.growHarvestSeason,
      climate_profile: deriveClimateProfile(profile.growHarvestSeason),
      availability_profile: deriveAvailabilityProfile(profile.peakSeason, profile.scarcity),
      seasonality_narrative: deriveSeasonalityNarrative(profile),
      procurement_posture: deriveProcurementNarrative(profile),
    },
    sensory_profile: {
      flavor: deriveFlavorProfile(profile),
      texture: deriveTextureProfile(profile),
      aroma_and_behavior: `In culinary use, this behaves like a ${group.family}: ${group.wellness}`,
      ripeness_or_cooking_arc: deriveRipenessOrCookingArc(profile),
    },
    nutrition_profile: {
      per_100g: profile.nutritionPer100g,
      key_nutrients: profile.keyNutrients,
      nutrient_density: {
        calorie_density: nutrientProfile.calorie_density,
        fiber_density: nutrientProfile.fiber_density,
        protein_density: nutrientProfile.protein_density,
      },
      summary: nutrientProfile.summary,
      likely_support_areas: nutrientProfile.support_areas,
      interpretive_narrative: deriveNutrientNarrative(profile, nutrientProfile),
    },
    culinary_intelligence: {
      best_uses_from_source: profile.bestUses,
      expanded_uses: deriveExpandedUses(profile),
      primary_culinary_role: derivePrimaryCulinaryRole(profile),
      raw_cooked_posture: deriveRawCookedPosture(profile),
      selection_guidance: group.selection,
      storage_guidance: group.storage,
      preparation_guidance: group.prep,
      pairing_affinities: group.pairings,
      kitchen_strategy: deriveKitchenStrategy(profile, group),
    },
    origin_and_context: {
      source_origin: profile.origin,
      regional_reading: `The source situates this entry in ${profile.origin}.`,
      scarcity_reading: `Market rarity is marked as ${profile.scarcity.replace(/_/g, " ")}, which is useful when planning sourcing expectations or substitution flexibility.`,
      origin_narrative: deriveOriginNarrative(profile, gaps),
    },
    wellness_context: {
      orientation: group.wellness,
      notes: profile.notes,
      food_strategy_reading: deriveWellnessNarrative(profile, group, nutrientProfile),
      cautions,
    },
    source_intelligence: {
      source_document: sourceLabel,
      direct_fields: [
        "name",
        "botanicalName",
        "produceGroup",
        "color",
        "alkalineRating",
        "peakSeason",
        "bestUses",
        "keyNutrients",
        "notes",
        "phBalance",
        "nutritionPer100g",
        "origin",
        "growHarvestSeason",
        "scarcity",
      ],
      synthesized_fields: [
        "entry_overview",
        "canonical_name",
        "aliases",
        "broad_family",
        "alkaline_context",
        "climate_profile",
        "availability_profile",
        "seasonality_narrative",
        "procurement_posture",
        "sensory_profile",
        "ripeness_or_cooking_arc",
        "nutrient_density",
        "likely_support_areas",
        "interpretive_narrative",
        "expanded_uses",
        "primary_culinary_role",
        "raw_cooked_posture",
        "selection_guidance",
        "storage_guidance",
        "preparation_guidance",
        "pairing_affinities",
        "kitchen_strategy",
        "regional_reading",
        "scarcity_reading",
        "origin_narrative",
        "food_strategy_reading",
        "cautions",
      ],
      source_gaps: gaps,
      confidence: botanicalName && gaps.length === 0 ? "moderate_to_high" : "moderate",
    },
  };
}

function countBy(values) {
  return Object.fromEntries(
    Object.entries(
      values.reduce((accumulator, value) => {
        accumulator[value] = (accumulator[value] || 0) + 1;
        return accumulator;
      }, {}),
    ).sort(([left], [right]) => left.localeCompare(right)),
  );
}

function buildCompendium(entries) {
  const produceGroups = countBy(entries.map((entry) => entry.taxonomy.produce_group));
  const alkalineRatings = countBy(entries.map((entry) => entry.classification.alkaline_rating));
  const scarcity = countBy(entries.map((entry) => entry.classification.scarcity));
  const colors = countBy(entries.map((entry) => entry.classification.color));
  const seasons = countBy(entries.flatMap((entry) => entry.seasonality.peak_season));

  return {
    document: {
      title: "Herbal Produce Master Compendium",
      generated_at: DATA_DATE,
      entry_count: entries.length,
      schema_version: "1.1.0",
      methodology: {
        description:
          "This compendium merges the core herbal produce dataset with expansion volumes 1 and 2, then adds structured synthesis for culinary, nutritional, seasonality, sourcing, and compact monograph-style interpretation.",
        direct_source_scope:
          "All names, direct nutrition figures, pH values, alkaline ratings, origin strings, season strings, scarcity values, and key nutrient lists come from the source produce documents.",
        synthesis_scope:
          "Flavor, texture, storage, pairings, climate framing, support areas, procurement posture, kitchen strategy, and compact monograph narratives are generated from produce-group heuristics plus source-specific signals so the file can stay extensive without pretending every unresolved item has monograph-level taxonomic detail.",
        limitation_note:
          "Many expansion-volume entries omit confirmed botanical names and sometimes use broad origin buckets; those gaps are flagged per entry instead of silently invented.",
        source_documents: [
          "apps/herbal/src/data/produce.ts",
          "apps/herbal/src/data/produce-expansion-vol1.ts",
          "apps/herbal/src/data/produce-expansion-vol2.ts",
          "Botanist.md",
        ],
      },
      indexes: {
        produce_groups: produceGroups,
        alkaline_ratings: alkalineRatings,
        scarcity,
        colors,
        peak_seasons: seasons,
      },
    },
    entries,
  };
}

function main() {
  const coreText = read(sourceFiles.core);
  const vol1Text = read(sourceFiles.vol1);
  const vol2Text = read(sourceFiles.vol2);

  const coreProfiles = evaluateArrayLiteral(
    extractArrayLiteral(coreText, "const produceProfiles: ProduceProfile[] ="),
  );
  const vol1Profiles = evaluateArrayLiteral(
    extractArrayLiteral(vol1Text, "export const produceProfilesVol1: ProduceProfile[] ="),
  );
  const vol2Profiles = evaluateArrayLiteral(
    extractArrayLiteral(vol2Text, "export const produceProfilesVol2: ProduceProfile[] ="),
  );

  const combined = [
    ...coreProfiles.map((profile) => ({ ...profile, __source: "apps/herbal/src/data/produce.ts" })),
    ...vol1Profiles.map((profile) => ({ ...profile, __source: "apps/herbal/src/data/produce-expansion-vol1.ts" })),
    ...vol2Profiles.map((profile) => ({ ...profile, __source: "apps/herbal/src/data/produce-expansion-vol2.ts" })),
  ];

  const entries = combined.map((profile, index) => buildEntry(profile, index, profile.__source));
  const compendium = buildCompendium(entries);

  fs.writeFileSync(outputFile, `${JSON.stringify(compendium, null, 2)}\n`);
  console.log(`Wrote ${entries.length} entries to ${path.relative(repoRoot, outputFile)}`);
}

main();