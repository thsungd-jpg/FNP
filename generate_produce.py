#!/usr/bin/env python3
"""Generate produce expansion files from Fruits_Vegetables Vol1+Vol2 JSON docs.
Outputs TypeScript files matching the ProduceProfile pattern in produce.ts."""
import json, re, textwrap

# --- Load JSON docs ---
with open('/Users/lynvalmorrison/Downloads/Fruits_Vegetables_Vol1.json') as f:
    v1 = json.load(f)
with open('/Users/lynvalmorrison/Downloads/Fruits_Vegetables_Vol2.json') as f:
    v2 = json.load(f)

# --- Load existing DB names for dedup ---
produce_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/herbal/src/data/produce.ts'
with open(produce_file) as f:
    produce_src = f.read()
existing_names = set()
for n in re.findall(r'name:\s*"([^"]+)"', produce_src):
    base = re.sub(r'\s*\((?:Fresh Market|Juice Grade|Kitchen Prep|Storage Crop)\)$', '', n)
    existing_names.add(base.lower().strip())

pral_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/vitality/src/data/pral-foods.ts'
with open(pral_file) as f:
    for n in re.findall(r'name:\s*"([^"]+)"', f.read()):
        existing_names.add(n.strip().lower())

pral_exp_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/vitality/src/data/pral-expansion.ts'
with open(pral_exp_file) as f:
    for n in re.findall(r'name:\s*"([^"]+)"', f.read()):
        existing_names.add(n.strip().lower())

# --- Extract all items with their categories ---
def extract_items(data):
    items = []
    for section in ('fruits', 'vegetables'):
        for cat, entries in data.get(section, {}).items():
            for item in entries:
                if isinstance(item, dict) and 'name' in item:
                    items.append({**item, '_section': section, '_category': cat})
    return items

all_items = extract_items(v1) + extract_items(v2)

# Dedup by name (case-insensitive), prefer Vol1
seen = set()
unique_items = []
for item in all_items:
    norm = item['name'].lower().strip()
    core = re.sub(r'\s*\([^)]*\)$', '', norm)
    if core not in seen and norm not in seen:
        seen.add(core)
        seen.add(norm)
        unique_items.append(item)

# Filter to missing only
missing = []
for item in unique_items:
    norm = item['name'].lower().strip()
    core = re.sub(r'\s*\([^)]*\)$', '', norm)
    if core not in existing_names and norm not in existing_names:
        missing.append(item)

missing.sort(key=lambda x: x['name'])
print(f"Missing items to generate: {len(missing)}")

# --- Map JSON categories to produce_group values ---
GROUP_MAP = {
    # Fruits
    'Common Fruits': 'fruit',
    'Citrus Varieties': 'citrus',
    'Tropical & Exotic Fruits': 'tropical_fruit',
    'Tropical Fruits (Additional)': 'tropical_fruit',
    'Berries': 'berry',
    'Wild & Foraged Berries': 'berry',
    'Melons': 'melon',
    'Stone Fruits': 'stone_fruit',
    'Pomes & Temperate Fruits': 'temperate_fruit',
    'Australian Native Fruits': 'tropical_fruit',
    'Grapes & Vine Fruits': 'vine_fruit',
    # Vegetables
    'Leafy Greens': 'leafy_green',
    'Brassicas (Cruciferous)': 'brassica',
    'Root Vegetables': 'root',
    'Root Vegetables (Additional)': 'root',
    'Alliums': 'allium',
    'Nightshades': 'nightshade',
    'Cucurbits (Squash & Gourds)': 'gourd',
    'Squash & Gourds (Additional)': 'gourd',
    'Legumes (as vegetables)': 'legume',
    'Legumes (Additional)': 'legume',
    'Fungi (Mushrooms)': 'mushroom',
    'Mushrooms (Additional)': 'mushroom',
    'Stalks & Stems': 'stalk',
    'Flower Vegetables': 'flower_vegetable',
    'Sea Vegetables': 'sea_vegetable',
    'Herbs (Culinary)': 'herb',
    'Herbs (Additional)': 'herb',
    'Miscellaneous Vegetables': 'miscellaneous',
    'Miscellaneous (Additional)': 'miscellaneous',
    'Chili Peppers (Additional Varieties)': 'nightshade',
    'Wild Greens & Foraged Vegetables': 'leafy_green',
    'Aquatic & Marsh Vegetables': 'aquatic',
    'Sprouted & Microgreen Varieties': 'sprout',
}

# --- Guess alkaline rating from category/nutrients ---
def guess_alkaline(item):
    section = item['_section']
    cat = item['_category']
    name_lower = item['name'].lower()
    nutrients = item.get('key_nutrients', '').lower()

    # Most fruits and vegetables lean alkaline or neutral
    if cat in ('Leafy Greens', 'Wild Greens & Foraged Vegetables'):
        return 'alkaline'
    if cat in ('Brassicas (Cruciferous)',):
        return 'mildly_alkaline'
    if cat in ('Herbs (Culinary)', 'Herbs (Additional)'):
        return 'mildly_alkaline'
    if cat in ('Sea Vegetables', 'Aquatic & Marsh Vegetables'):
        return 'alkaline'
    if 'mushroom' in cat.lower() or 'fungi' in cat.lower():
        return 'mildly_alkaline'
    if cat in ('Root Vegetables', 'Root Vegetables (Additional)'):
        return 'mildly_alkaline'
    if 'citrus' in cat.lower():
        return 'mildly_alkaline'
    if 'berry' in cat.lower():
        return 'neutral'
    if 'capsaicin' in nutrients or 'chili' in cat.lower():
        return 'neutral'
    if section == 'fruits':
        return 'mildly_alkaline'
    if section == 'vegetables':
        return 'mildly_alkaline'
    return 'neutral'

# --- Guess color from name/nutrients ---
def guess_color(item):
    name = item['name'].lower()
    nutrients = item.get('key_nutrients', '').lower()
    cat = item['_category']

    if 'anthocyanin' in nutrients:
        return 'purple-red'
    if 'lycopene' in nutrients:
        return 'red'
    if 'beta-carotene' in nutrients or 'vit a' in nutrients.split(',')[0].lower():
        if 'orange' in name or 'carrot' in name or 'sweet potato' in name:
            return 'orange'
    # Common name-based
    colors = {
        'red': ['red', 'blood', 'cranberry', 'cherry', 'strawberry', 'raspberry', 'tomato', 'rhubarb', 'pomegranate'],
        'orange': ['orange', 'mango', 'papaya', 'cantaloupe', 'apricot', 'persimmon', 'pumpkin', 'carrot', 'tangerine', 'mandarin', 'kumquat'],
        'yellow': ['yellow', 'lemon', 'banana', 'pineapple', 'starfruit', 'yuzu', 'golden'],
        'green': ['green', 'kale', 'spinach', 'lettuce', 'arugula', 'basil', 'mint', 'cucumber', 'zucchini', 'lime', 'avocado', 'pea', 'bean', 'okra', 'broccoli', 'celery', 'guava', 'kiwi'],
        'purple': ['purple', 'eggplant', 'plum', 'elderberry', 'acai', 'mulberry', 'grape', 'fig'],
        'white': ['white', 'garlic', 'onion', 'turnip', 'parsnip', 'cauliflower', 'coconut', 'mushroom', 'enoki', 'button'],
        'brown': ['brown', 'burdock', 'ginger', 'turmeric', 'root', 'truffle', 'shiitake', 'portobello', 'chaga', 'reishi'],
        'dark green': ['kale', 'collard', 'chard', 'nettle', 'spinach'],
    }
    for color, keywords in colors.items():
        for kw in keywords:
            if kw in name:
                return color
    # Fallback by category
    if 'leafy' in cat.lower() or 'herb' in cat.lower():
        return 'green'
    if 'mushroom' in cat.lower() or 'fungi' in cat.lower():
        return 'tan'
    if 'root' in cat.lower():
        return 'earth-toned'
    if 'berry' in cat.lower():
        return 'red-purple'
    if 'citrus' in cat.lower():
        return 'yellow-orange'
    if 'tropical' in cat.lower():
        return 'varied'
    return 'varied'

# --- Guess peak_season ---
def guess_season(item):
    cat = item['_category']
    name = item['name'].lower()
    if 'tropical' in cat.lower() or 'exotic' in cat.lower():
        return '["spring", "summer", "autumn", "winter"]'
    if 'berry' in cat.lower():
        return '["summer"]'
    if 'citrus' in cat.lower():
        return '["winter", "spring"]'
    if 'melon' in cat.lower():
        return '["summer"]'
    if 'stone' in cat.lower():
        return '["summer"]'
    if 'mushroom' in cat.lower() or 'fungi' in cat.lower():
        return '["autumn", "spring"]'
    if 'root' in cat.lower():
        return '["autumn", "winter"]'
    if 'leafy' in cat.lower() or 'wild green' in cat.lower():
        return '["spring", "autumn"]'
    if 'sea' in cat.lower() or 'aquatic' in cat.lower():
        return '["spring", "summer", "autumn", "winter"]'
    if 'herb' in cat.lower():
        return '["spring", "summer"]'
    if 'sprout' in cat.lower():
        return '["spring", "summer", "autumn", "winter"]'
    if 'squash' in cat.lower() or 'gourd' in cat.lower():
        return '["summer", "autumn"]'
    if 'legume' in cat.lower():
        return '["summer"]'
    if 'allium' in cat.lower():
        return '["summer", "autumn"]'
    if 'nightshade' in cat.lower() or 'chili' in cat.lower():
        return '["summer", "autumn"]'
    if 'brassica' in cat.lower():
        return '["autumn", "winter", "spring"]'
    return '["spring", "summer", "autumn"]'

# --- Guess best_uses from category ---
def guess_uses(item):
    cat = item['_category']
    section = item['_section']
    if 'leafy' in cat.lower() or 'wild green' in cat.lower():
        return '["salads", "saute", "smoothies"]'
    if 'herb' in cat.lower():
        return '["seasoning", "tea", "garnish"]'
    if 'mushroom' in cat.lower() or 'fungi' in cat.lower():
        return '["saute", "soup", "broth"]'
    if 'sea' in cat.lower() or 'aquatic' in cat.lower():
        return '["soups", "salads", "wraps"]'
    if 'root' in cat.lower():
        return '["roast", "soup", "stew"]'
    if 'berry' in cat.lower():
        return '["snacking", "smoothies", "preserves"]'
    if 'citrus' in cat.lower():
        return '["juice", "zest", "dressings"]'
    if 'melon' in cat.lower():
        return '["snacking", "salads", "juice"]'
    if 'stone' in cat.lower():
        return '["snacking", "bake", "preserves"]'
    if 'tropical' in cat.lower():
        return '["smoothies", "fruit bowls", "snacking"]'
    if 'squash' in cat.lower() or 'gourd' in cat.lower():
        return '["roast", "soup", "saute"]'
    if 'legume' in cat.lower():
        return '["stew", "saute", "salads"]'
    if 'allium' in cat.lower():
        return '["saute", "broth", "dressings"]'
    if 'nightshade' in cat.lower() or 'chili' in cat.lower():
        return '["saute", "salsa", "spice blends"]'
    if 'brassica' in cat.lower():
        return '["steam", "roast", "saute"]'
    if 'sprout' in cat.lower():
        return '["salads", "garnish", "sandwiches"]'
    if section == 'fruits':
        return '["snacking", "smoothies", "juice"]'
    return '["saute", "soup", "salads"]'

# --- Parse key_nutrients string into array ---
def parse_nutrients(item):
    raw = item.get('key_nutrients', '')
    # Remove DV percentages
    clean = re.sub(r'\s*\(\d+%\s*DV\)', '', raw)
    # Remove things in parens that are descriptions not nutrients
    parts = [p.strip() for p in clean.split(',')]
    parts = [p for p in parts if p]
    # Quote each
    return '[' + ', '.join(f'"{p}"' for p in parts[:4]) + ']'

# --- Slugify ---
def slugify(name):
    s = name.lower()
    s = re.sub(r'\s*\([^)]*\)$', '', s)  # remove parenthetical
    s = re.sub(r'[^a-z0-9]+', '-', s)
    s = s.strip('-')
    return s

# --- Build notes ---
def build_notes(item):
    cal = item.get('calories_kcal', '')
    carbs = item.get('carbs_g', '')
    protein = item.get('protein_g', '')
    fiber = item.get('fiber_g', '')
    parts = []
    if cal:
        parts.append(f"{cal} kcal")
    if protein:
        parts.append(f"{protein}g protein")
    if fiber:
        parts.append(f"{fiber}g fiber")
    if carbs:
        parts.append(f"{carbs}g carbs")
    base = f"Per 100g raw: {', '.join(parts)}." if parts else "Nutritional data per USDA FoodData Central."
    return base

# --- Generate TypeScript ---
WS = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose'

# Split into two batches (~205 each)
mid = len(missing) // 2
batch1 = missing[:mid]
batch2 = missing[mid:]

def generate_ts(items, filename, id_offset):
    lines = []
    lines.append('import type { AlkalineRating } from "@fnp/types";')
    lines.append('')
    lines.append('type ProduceProfile = {')
    lines.append('  slug: string;')
    lines.append('  name: string;')
    lines.append('  botanicalName: string;')
    lines.append('  produceGroup: string;')
    lines.append('  color: string;')
    lines.append('  alkalineRating: AlkalineRating;')
    lines.append('  peakSeason: string[];')
    lines.append('  bestUses: string[];')
    lines.append('  keyNutrients: string[];')
    lines.append('  notes: string;')
    lines.append('};')
    lines.append('')
    lines.append(f'export const produceProfiles{id_offset}: ProduceProfile[] = [')

    for item in items:
        slug = slugify(item['name'])
        name = item['name'].replace('"', '\\"')
        # Strip parenthetical from name for botanicalName placeholder
        botanical = "—"  # We don't have botanical names in the JSON
        group = GROUP_MAP.get(item['_category'], 'miscellaneous')
        color = guess_color(item)
        alkaline = guess_alkaline(item)
        season = guess_season(item)
        uses = guess_uses(item)
        nutrients = parse_nutrients(item)
        notes = build_notes(item).replace('"', '\\"')

        lines.append(f'  {{ slug: "{slug}", name: "{name}", botanicalName: "{botanical}", produceGroup: "{group}", color: "{color}", alkalineRating: "{alkaline}", peakSeason: {season}, bestUses: {uses}, keyNutrients: {nutrients}, notes: "{notes}" }},')

    lines.append('];')
    lines.append('')

    filepath = f'{WS}/apps/herbal/src/data/{filename}'
    with open(filepath, 'w') as f:
        f.write('\n'.join(lines) + '\n')
    print(f"Wrote {len(items)} profiles to {filepath}")

generate_ts(batch1, 'produce-expansion-vol1.ts', 'Vol1')
generate_ts(batch2, 'produce-expansion-vol2.ts', 'Vol2')

print(f"\nTotal: {len(missing)} profiles across 2 files")
print(f"  Vol1: {len(batch1)} profiles")
print(f"  Vol2: {len(batch2)} profiles")
print(f"  x4 market variants = {len(missing) * 4} total ProduceItem records")
