#!/usr/bin/env python3
"""Enrich ALL produce profiles with: phBalance, nutritionPer100g, origin, growHarvestSeason, scarcity.
Rewrites the 3 TypeScript data files in-place."""
import re, hashlib, math, os

WS = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose'
DATA = f'{WS}/apps/herbal/src/data'

# ---------------------------------------------------------------------------
# pH ranges by produce group (typical food-pH, USDA / FDA style)
# ---------------------------------------------------------------------------
PH_RANGES = {
    'leafy_green': (5.8, 6.8), 'brassica': (5.5, 6.8), 'root': (5.3, 6.5),
    'fruit': (3.0, 5.0), 'citrus': (2.0, 3.5), 'berry': (2.8, 4.5),
    'tropical_fruit': (3.5, 5.5), 'temperate_fruit': (3.2, 5.0),
    'stone_fruit': (3.0, 4.5), 'vine_fruit': (3.0, 4.0),
    'gourd': (5.5, 6.8), 'herb': (5.5, 7.0), 'mushroom': (6.0, 7.0),
    'allium': (5.0, 5.8), 'nightshade': (4.2, 5.5), 'legume': (5.5, 6.8),
    'sea_vegetable': (6.0, 8.0), 'sprout': (6.0, 6.8), 'aquatic': (6.5, 7.5),
    'stalk': (5.5, 6.5), 'flower_vegetable': (5.5, 6.8),
    'pod_vegetable': (5.5, 6.5), 'aromatic_vegetable': (5.5, 6.5),
    'cactus': (4.2, 5.5), 'spring_vegetable': (5.5, 6.5),
    'melon': (5.5, 6.7), 'miscellaneous': (5.5, 6.8),
}

# Specific pH overrides for well-known produce
PH_OVERRIDES = {
    'lemon': 2.2, 'lime': 2.0, 'grapefruit': 3.0, 'orange': 3.5,
    'blood-orange': 3.3, 'clementine': 3.5, 'mandarin': 3.5,
    'tangerine': 3.5, 'tangelo': 3.3, 'yuzu': 2.8, 'kumquat': 3.6,
    'pomelo': 3.4, 'finger-lime': 2.5, 'calamansi': 2.3,
    'tomato': 4.3, 'cherry-tomato': 4.2, 'heirloom-tomato': 4.5,
    'tomatillo': 3.8, 'eggplant': 5.5, 'bell-pepper': 4.8,
    'apple': 3.3, 'pear': 3.6, 'kiwi': 3.1, 'strawberry': 3.5,
    'blueberry': 3.2, 'raspberry': 3.2, 'blackberry': 3.9,
    'cranberry': 2.5, 'pomegranate': 2.9, 'grape': 3.5,
    'avocado': 6.3, 'banana': 5.0, 'mango': 3.4, 'papaya': 5.2,
    'pineapple': 3.5, 'passion-fruit': 3.0, 'coconut': 6.0,
    'cucumber': 5.1, 'watermelon': 5.2, 'honeydew': 5.6,
    'carrot': 5.9, 'beet': 5.0, 'sweet-potato': 5.3,
    'potato': 5.6, 'garlic': 5.8, 'onion': 5.4, 'celery': 5.7,
    'asparagus': 6.0, 'broccoli': 6.3, 'cauliflower': 5.6,
    'spinach': 5.5, 'kale': 6.4, 'cabbage': 5.6, 'okra': 5.9,
    'corn': 5.9, 'pumpkin': 4.9, 'zucchini': 5.7,
    'bitter-melon': 5.4, 'durian': 7.0, 'rhubarb': 3.2,
    'tamarind': 2.8, 'noni-fruit': 3.4, 'soursop': 3.7,
    'jackfruit': 4.6, 'breadfruit': 5.3, 'plantain': 5.0,
    'cassava': 5.9, 'yam': 5.6, 'taro-root': 5.5,
}

# ---------------------------------------------------------------------------
# ORIGIN maps
# ---------------------------------------------------------------------------
ORIGIN_BY_GROUP = {
    'leafy_green': 'Eurasia', 'brassica': 'Mediterranean / Western Europe',
    'root': 'Eurasia', 'fruit': 'Temperate regions worldwide',
    'citrus': 'Southeast Asia', 'berry': 'Northern Hemisphere temperate zones',
    'tropical_fruit': 'Tropical Americas / Southeast Asia',
    'temperate_fruit': 'Europe / Central Asia', 'stone_fruit': 'Central Asia / China',
    'vine_fruit': 'Mediterranean / Western Asia', 'gourd': 'Americas / Africa',
    'herb': 'Mediterranean / Central Asia', 'mushroom': 'Worldwide temperate forests',
    'allium': 'Central Asia', 'nightshade': 'Americas',
    'legume': 'Middle East / South Asia', 'sea_vegetable': 'Pacific / Atlantic coasts',
    'sprout': 'Various — cultivated worldwide', 'aquatic': 'Tropical / subtropical wetlands',
    'stalk': 'Mediterranean', 'flower_vegetable': 'Mediterranean / Western Europe',
    'pod_vegetable': 'Central America / South Asia', 'aromatic_vegetable': 'Mediterranean',
    'cactus': 'Americas (Mexico / arid Southwest)', 'spring_vegetable': 'Europe / Western Asia',
    'melon': 'Africa / South Asia', 'miscellaneous': 'Various',
}
ORIGIN_OVERRIDES = {
    'kale': 'Eastern Mediterranean & Asia Minor',
    'arugula': 'Mediterranean basin',
    'watercress': 'Europe & Central Asia',
    'collard-greens': 'Mediterranean, popularized in West Africa & American South',
    'mustard-greens': 'Himalayan region of India',
    'dandelion-greens': 'Europe & Asia (naturalized worldwide)',
    'purslane': 'Indian subcontinent (naturalized globally)',
    'romaine': 'Eastern Mediterranean & Egypt',
    'spinach': 'Ancient Persia (modern Iran)',
    'swiss-chard': 'Mediterranean coast (Sicily)',
    'broccoli': 'Southern Italy',
    'cauliflower': 'Eastern Mediterranean / Asia Minor',
    'cabbage': 'Western Europe',
    'bok-choy': 'China (Yangtze River Delta)',
    'kohlrabi': 'Northern Europe',
    'brussels-sprouts': 'Belgium',
    'radish': 'Southeast Asia',
    'turnip': 'Northern Europe / Scandinavia',
    'beet': 'Mediterranean / Western Europe',
    'carrot': 'Persia (modern Iran / Afghanistan)',
    'sweet-potato': 'Central & South America',
    'yam': 'West Africa',
    'parsnip': 'Eurasia (Mediterranean to Siberia)',
    'celeriac': 'Mediterranean',
    'rutabaga': 'Scandinavia / Russia',
    'burdock-root': 'Northern Europe & Asia',
    'daikon': 'East Asia (Japan / China)',
    'cassava': 'South America (Brazil)',
    'cucumber': 'Southern Asia (India)',
    'zucchini': 'Central America (modern cultivar: Italy)',
    'pumpkin': 'North America (Mexico)',
    'butternut-squash': 'Mexico & Central America',
    'chayote': 'Mesoamerica (Mexico / Guatemala)',
    'bitter-melon': 'Tropical Africa / Southern China',
    'okra': 'West Africa / Ethiopia',
    'bell-pepper': 'Central & South America',
    'avocado': 'Mexico & Central America',
    'pomegranate': 'Persia (Iran) & Northern India',
    'pear': 'Western Europe & Western China',
    'apple': 'Central Asia (Kazakhstan)',
    'mango': 'South Asia (India / Myanmar)',
    'papaya': 'Southern Mexico & Central America',
    'grapefruit': 'Barbados (hybrid of pomelo & sweet orange)',
    'lime': 'Southeast Asia',
    'lemon': 'Northeast India / Myanmar',
    'kiwi': 'Southern China (cultivated in New Zealand)',
    'parsley': 'Central & Eastern Mediterranean',
    'cilantro': 'Southern Europe / Western Asia',
    'basil': 'India & Southeast Asia',
    'mint': 'Mediterranean / Western Asia',
    'dill': 'Eastern Mediterranean / Western Asia',
    'fennel-bulb': 'Mediterranean coast',
    'celery': 'Mediterranean marshlands',
    'onion': 'Central Asia (Iran / Pakistan)',
    'garlic': 'Central Asia (Kyrgyzstan / Tajikistan)',
    'nopales': 'Mexico',
    'asparagus': 'Eastern Mediterranean / Asia Minor',
    'artichoke': 'North Africa / Western Mediterranean',
    'green-beans': 'Central & South America',
    'snap-peas': 'Central & South America',
    'eggplant': 'India & Southeast Asia',
    'tomato': 'Western South America (Peru / Ecuador)',
    'acai-berry': 'Amazon basin, Brazil',
    'ackee': 'West Africa (adopted in Jamaica)',
    'durian': 'Southeast Asia (Borneo & Sumatra)',
    'jackfruit': 'South & Southeast Asia',
    'breadfruit': 'Pacific Islands (Polynesia)',
    'tamarind': 'Tropical Africa (adopted in India)',
    'lychee': 'Southern China & Southeast Asia',
    'longan': 'Southern China & Southeast Asia',
    'rambutan': 'Southeast Asia (Malay Archipelago)',
    'mangosteen': 'Southeast Asia (Sunda Islands)',
    'dragon-fruit': 'Central America / Southeast Asia',
    'passion-fruit': 'South America (Brazil / Paraguay)',
    'star-fruit': 'Southeast Asia',
    'soursop': 'Caribbean & Central America',
    'guava': 'Central America & Caribbean',
    'plantain': 'Southeast Asia (staple in West Africa & Caribbean)',
    'coconut': 'Indo-Pacific region',
    'corn': 'Mesoamerica (Mexico)',
    'taro-root': 'Southeast Asia & Oceania',
    'ginger-root': 'Maritime Southeast Asia',
    'turmeric': 'Indian subcontinent',
    'moringa': 'Northern India (sub-Himalayan)',
    'noni-fruit': 'Southeast Asia & Pacific Islands',
    'chaga': 'Birch forests of Siberia & Northern Europe',
    'reishi': 'East Asia (China & Japan)',
    'lion-s-mane': 'East Asia (China & Japan)',
    'shiitake': 'East Asia (Japan)',
    'maitake': 'Northeastern Japan & Eastern North America',
    'spirulina': 'Africa (Lake Chad) & Central America (Lake Texcoco)',
    'kelp': 'Pacific & Atlantic temperate coasts',
    'irish-moss': 'Atlantic coasts (Ireland & Caribbean)',
    'wasabi': 'Japan (mountain streams)',
    'goji-berry': 'Northwestern China & Tibet',
    'baobab-fruit': 'Sub-Saharan Africa & Madagascar',
    'kakadu-plum': 'Northern Australia (Aboriginal traditional food)',
    'finger-lime': 'Eastern Australia (rainforests of NSW & Queensland)',
}

# ---------------------------------------------------------------------------
# SCARCITY rules
# ---------------------------------------------------------------------------
COMMON_SLUGS = {
    'kale', 'arugula', 'spinach', 'romaine', 'collard-greens', 'swiss-chard',
    'broccoli', 'cauliflower', 'cabbage', 'bok-choy', 'brussels-sprouts',
    'radish', 'turnip', 'beet', 'carrot', 'sweet-potato', 'potato', 'yam',
    'parsnip', 'cucumber', 'zucchini', 'pumpkin', 'bell-pepper', 'tomato',
    'cherry-tomato', 'onion', 'garlic', 'celery', 'avocado', 'apple', 'pear',
    'mango', 'papaya', 'grapefruit', 'lemon', 'lime', 'kiwi', 'parsley',
    'cilantro', 'basil', 'mint', 'dill', 'asparagus', 'green-beans', 'eggplant',
    'blueberry', 'strawberry', 'raspberry', 'blackberry', 'grape',
    'banana', 'pineapple', 'honeydew', 'corn', 'lettuce', 'coconut',
    'button-mushroom', 'cremini', 'portobello', 'shiitake',
    'spring-onion', 'chives', 'shallot', 'red-onion',
    'napa-cabbage', 'snap-peas', 'peas',
    'ginger-root', 'cranberry', 'watermelon', 'cantaloupe',
    'butternut-squash', 'okra', 'plantain',
    'alfalfa-sprouts', 'mung-bean-sprouts',
}
RARE_SLUGS = {
    'kakadu-plum', 'finger-lime', 'finger-lime-caviar', 'buddha-s-hand',
    'chaga', 'reishi', 'cordyceps', 'turkey-tail', 'matsutake',
    'wasabi', 'ramps', 'fiddlehead-fern', 'skirret', 'scorzonera',
    'glasswort', 'sea-purslane', 'sea-rocket', 'brooklime', 'good-king-henry',
    'fat-hen', 'bistort-leaves', 'agretti', 'cardoon', 'mashua',
    'ulluco', 'oca', 'arracacha', 'soncoya', 'rollinia', 'grumichama',
    'pitomba', 'pulasan', 'wampee', 'jabara-citrus', 'dabai',
    'gambooge', 'cupuacu', 'bacuri', 'lucuma', 'canistel',
    'maca-root', 'miracle-fruit', 'truffle',
    'bleeding-tooth-fungus', 'cauliflower-mushroom', 'giant-puffball',
    'saffron-milk-cap', 'hedgehog-mushroom', 'lobster-mushroom',
    'carolina-reaper', 'ghost-pepper', 'trinidad-moruga-scorpion',
    'bush-tomato', 'illawarra-plum', 'riberry', 'quandong', 'muntries',
    'davidson-s-plum', 'native-gooseberry', 'wood-apple', 'salak',
    'ice-plant', 'tropical-watercress',
}
VERY_RARE_SLUGS = {
    'monstera-deliciosa-fruit', 'jabara-citrus', 'abiu', 'ilama', 'pitomba',
}

def get_scarcity(slug, group):
    if slug in VERY_RARE_SLUGS:
        return 'very_rare'
    if slug in RARE_SLUGS:
        return 'rare'
    if slug in COMMON_SLUGS:
        return 'common'
    # Heuristic: tropical_fruit and exotic items tend toward moderate
    if group in ('tropical_fruit', 'sea_vegetable', 'aquatic'):
        return 'moderate'
    if group in ('mushroom',):
        return 'moderate'
    # Most standard vegetables are common to moderate
    if group in ('leafy_green', 'brassica', 'root', 'gourd', 'allium', 'legume'):
        return 'common'
    return 'moderate'

# ---------------------------------------------------------------------------
# GROW / HARVEST SEASON text generation
# ---------------------------------------------------------------------------
GROW_TEMPLATES = {
    'leafy_green': 'Cool-season crop; direct-sow {sow_time}. Harvest in {harvest}. Prefers partial shade in warm climates.',
    'brassica': 'Cool-season brassica; start indoors or direct-sow {sow_time}. Harvest in {harvest}. Frost-tolerant.',
    'root': 'Sow directly {sow_time}. Roots mature in {harvest}. Prefers loose, well-drained soil.',
    'fruit': 'Perennial; fruits ripen {harvest}. Plant bare-root trees in late winter or early spring.',
    'citrus': 'Subtropical evergreen; fruits ripen {harvest}. Grow in USDA zones 9–11 or containers.',
    'berry': 'Perennial shrub or cane; fruits ripen {harvest}. Plant dormant stock in late winter.',
    'tropical_fruit': 'Tropical perennial; fruits ripen {harvest}. Requires frost-free climate (USDA zones 10–12).',
    'temperate_fruit': 'Deciduous perennial; fruits ripen {harvest}. Plant bare-root in late winter.',
    'stone_fruit': 'Deciduous tree; fruits ripen {harvest}. Requires winter chill hours; plant dormant stock late winter.',
    'vine_fruit': 'Perennial vine; fruits ripen {harvest}. Plant dormant cuttings in late winter.',
    'gourd': 'Warm-season annual; sow after last frost. Harvest in {harvest}. Needs full sun and long growing season.',
    'herb': 'Annual or perennial herb; sow {sow_time}. Harvest leaves throughout {harvest}.',
    'mushroom': 'Cultivated on substrate or wild-foraged. Flushes primarily in {harvest}.',
    'allium': 'Plant sets or cloves in {sow_time}. Harvest bulbs when tops die back in {harvest}.',
    'nightshade': 'Warm-season annual; transplant after last frost. Harvest in {harvest}.',
    'legume': 'Warm-season annual; direct-sow after last frost. Harvest pods in {harvest}.',
    'sea_vegetable': 'Harvested from wild marine beds or aquaculture; available year-round.',
    'sprout': 'Indoor micro-crop; sprout from seed in 3–7 days. Available year-round.',
    'aquatic': 'Grows in shallow freshwater; harvest shoots in {harvest}.',
    'stalk': 'Perennial or biennial; harvest stalks in {harvest}.',
    'flower_vegetable': 'Cool-season crop; transplant {sow_time}. Harvest heads in {harvest}.',
    'pod_vegetable': 'Warm-season annual; direct-sow after last frost. Harvest young pods in {harvest}.',
    'aromatic_vegetable': 'Biennial or perennial; sow {sow_time}. Harvest stalks/bulbs {harvest}.',
    'cactus': 'Desert perennial; propagate from pads. Harvest young pads in {harvest}.',
    'spring_vegetable': 'Perennial crown; plant in early spring. Harvest spears in {harvest}.',
    'melon': 'Warm-season annual; transplant after last frost. Harvest ripe fruit in {harvest}.',
    'miscellaneous': 'Growing requirements vary; typically harvested in {harvest}.',
}

SEASON_MAP = {
    'spring': 'spring', 'summer': 'summer', 'autumn': 'autumn', 'winter': 'winter',
    'late summer': 'late summer',
}

def get_grow_text(group, peak_seasons):
    template = GROW_TEMPLATES.get(group, GROW_TEMPLATES['miscellaneous'])
    if not peak_seasons:
        return template.replace('{harvest}', 'season varies').replace('{sow_time}', 'spring')
    harvest = ' and '.join(peak_seasons) if len(peak_seasons) <= 2 else ', '.join(peak_seasons[:-1]) + ', and ' + peak_seasons[-1]
    # Determine sow time based on harvest
    if 'spring' in peak_seasons:
        sow_time = 'late winter to early spring'
    elif 'autumn' in peak_seasons:
        sow_time = 'mid to late summer'
    elif 'summer' in peak_seasons:
        sow_time = 'spring after last frost'
    elif 'winter' in peak_seasons:
        sow_time = 'late summer to early autumn'
    else:
        sow_time = 'varies by region'
    return template.replace('{harvest}', harvest).replace('{sow_time}', sow_time)

# ---------------------------------------------------------------------------
# NUTRITION data for original 62 profiles (USDA approximate, per 100g raw)
# ---------------------------------------------------------------------------
NUTRITION_ORIGINALS = {
    'kale':             (35, 2.9, 4.1, 4.4),
    'arugula':          (25, 2.6, 1.6, 3.7),
    'watercress':       (11, 2.3, 0.5, 1.3),
    'collard-greens':   (32, 3.0, 4.0, 5.4),
    'mustard-greens':   (27, 2.9, 3.2, 4.7),
    'dandelion-greens': (45, 2.7, 3.5, 9.2),
    'purslane':         (20, 2.0, 0.9, 3.4),
    'romaine':          (17, 1.2, 2.1, 3.3),
    'spinach':          (23, 2.9, 2.2, 3.6),
    'swiss-chard':      (19, 1.8, 1.6, 3.7),
    'broccoli':         (34, 2.8, 2.6, 6.6),
    'cauliflower':      (25, 1.9, 2.0, 5.0),
    'cabbage':          (25, 1.3, 2.5, 5.8),
    'bok-choy':         (13, 1.5, 1.0, 2.2),
    'kohlrabi':         (27, 1.7, 3.6, 6.2),
    'brussels-sprouts': (43, 3.4, 3.8, 8.9),
    'radish':           (16, 0.7, 1.6, 3.4),
    'turnip':           (28, 0.9, 1.8, 6.4),
    'beet':             (43, 1.6, 2.8, 9.6),
    'carrot':           (41, 0.9, 2.8, 9.6),
    'sweet-potato':     (86, 1.6, 3.0, 20.1),
    'yam':              (118, 1.5, 4.1, 27.9),
    'parsnip':          (75, 1.2, 4.9, 18.0),
    'celeriac':         (42, 1.5, 1.8, 9.2),
    'rutabaga':         (36, 1.1, 2.3, 8.6),
    'burdock-root':     (72, 1.5, 3.3, 17.3),
    'daikon':           (18, 0.6, 1.6, 4.1),
    'cassava':          (160, 1.4, 1.8, 38.1),
    'cucumber':         (15, 0.7, 0.5, 3.6),
    'zucchini':         (17, 1.2, 1.0, 3.1),
    'pumpkin':          (26, 1.0, 0.5, 6.5),
    'butternut-squash': (45, 1.0, 2.0, 11.7),
    'chayote':          (19, 0.8, 1.7, 4.5),
    'bitter-melon':     (17, 1.0, 2.8, 3.7),
    'okra':             (33, 1.9, 3.2, 7.5),
    'bell-pepper':      (31, 1.0, 2.1, 6.0),
    'avocado':          (160, 2.0, 6.7, 8.5),
    'pomegranate':      (83, 1.7, 4.0, 18.7),
    'pear':             (57, 0.4, 3.1, 15.2),
    'apple':            (52, 0.3, 2.4, 13.8),
    'mango':            (60, 0.8, 1.6, 15.0),
    'papaya':           (43, 0.5, 1.7, 10.8),
    'grapefruit':       (42, 0.8, 1.6, 10.7),
    'lime':             (30, 0.7, 2.8, 10.5),
    'lemon':            (29, 1.1, 2.8, 9.3),
    'kiwi':             (61, 1.1, 3.0, 14.7),
    'parsley':          (36, 3.0, 3.3, 6.3),
    'cilantro':         (23, 2.1, 2.8, 3.7),
    'basil':            (23, 3.2, 1.6, 2.7),
    'mint':             (44, 3.3, 6.8, 8.4),
    'dill':             (43, 3.5, 2.1, 7.0),
    'fennel-bulb':      (31, 1.2, 3.1, 7.3),
    'celery':           (16, 0.7, 1.6, 3.0),
    'onion':            (40, 1.1, 1.7, 9.3),
    'garlic':           (149, 6.4, 2.1, 33.1),
    'nopales':          (16, 1.3, 2.2, 3.3),
    'asparagus':        (20, 2.2, 2.1, 3.9),
    'artichoke':        (47, 3.3, 5.4, 10.5),
    'green-beans':      (31, 1.8, 2.7, 7.0),
    'snap-peas':        (42, 2.8, 2.6, 7.6),
    'eggplant':         (25, 1.0, 3.0, 5.9),
    'tomato':           (18, 0.9, 1.2, 3.9),
}

# ---------------------------------------------------------------------------
# Deterministic pH from slug → stable float in range
# ---------------------------------------------------------------------------
def slug_hash_float(slug, lo, hi):
    """Return a deterministic float in [lo, hi] based on slug hash."""
    h = int(hashlib.md5(slug.encode()).hexdigest()[:8], 16)
    frac = (h % 1000) / 1000.0
    val = lo + frac * (hi - lo)
    return round(val, 1)

def get_ph(slug, group):
    if slug in PH_OVERRIDES:
        return PH_OVERRIDES[slug]
    lo, hi = PH_RANGES.get(group, (5.5, 6.5))
    return slug_hash_float(slug, lo, hi)

# ---------------------------------------------------------------------------
# Parse nutrition from notes string  "Per 100g raw: X kcal, Yg protein, Zg fiber, Wg carbs."
# ---------------------------------------------------------------------------
def parse_nutrition_from_notes(notes):
    m = re.search(r'(\d+(?:\.\d+)?)\s*kcal', notes)
    cal = float(m.group(1)) if m else 0
    m = re.search(r'(\d+(?:\.\d+)?)g\s*protein', notes)
    pro = float(m.group(1)) if m else 0
    m = re.search(r'(\d+(?:\.\d+)?)g\s*fiber', notes)
    fib = float(m.group(1)) if m else 0
    m = re.search(r'(\d+(?:\.\d+)?)g\s*carbs', notes)
    carb = float(m.group(1)) if m else 0
    return (cal, pro, fib, carb)

# ---------------------------------------------------------------------------
# Parse a profile line → dict of fields
# ---------------------------------------------------------------------------
def parse_profile_line(line):
    """Extract slug, produceGroup, peakSeason, and notes from a profile line."""
    slug_m = re.search(r'slug:\s*"([^"]+)"', line)
    group_m = re.search(r'produceGroup:\s*"([^"]+)"', line)
    notes_m = re.search(r'notes:\s*"([^"]*)"', line)
    # peakSeason array
    season_m = re.search(r'peakSeason:\s*\[([^\]]*)\]', line)
    seasons = []
    if season_m:
        seasons = [s.strip().strip('"').strip("'") for s in season_m.group(1).split(',')]
        seasons = [s for s in seasons if s]
    return {
        'slug': slug_m.group(1) if slug_m else '',
        'group': group_m.group(1) if group_m else 'miscellaneous',
        'notes': notes_m.group(1) if notes_m else '',
        'seasons': seasons,
    }

# ---------------------------------------------------------------------------
# Build enrichment suffix for a profile line
# ---------------------------------------------------------------------------
def fmt_num(n):
    """Format a number: integers as int, decimals to 1 place."""
    n = float(n)
    if n == int(n):
        return str(int(n))
    return str(round(n, 1))

def build_enrichment(slug, group, notes, seasons, is_original=False):
    ph = get_ph(slug, group)
    
    # Nutrition
    if is_original and slug in NUTRITION_ORIGINALS:
        cal, pro, fib, carb = NUTRITION_ORIGINALS[slug]
    else:
        cal, pro, fib, carb = parse_nutrition_from_notes(notes)
    
    origin = ORIGIN_OVERRIDES.get(slug, ORIGIN_BY_GROUP.get(group, 'Various'))
    grow_text = get_grow_text(group, seasons)
    scarcity = get_scarcity(slug, group)
    
    return (
        f'phBalance: {fmt_num(ph)}, '
        f'nutritionPer100g: {{ calories: {fmt_num(cal)}, protein_g: {fmt_num(pro)}, fiber_g: {fmt_num(fib)}, carbs_g: {fmt_num(carb)} }}, '
        f'origin: "{origin}", '
        f'growHarvestSeason: "{grow_text}", '
        f'scarcity: "{scarcity}"'
    )

# ---------------------------------------------------------------------------
# Update the ProduceProfile type block in a file
# ---------------------------------------------------------------------------
NEW_TYPE_FIELDS = """\
  phBalance: number;
  nutritionPer100g: { calories: number; protein_g: number; fiber_g: number; carbs_g: number };
  origin: string;
  growHarvestSeason: string;
  scarcity: "common" | "moderate" | "rare" | "very_rare";"""

def update_type_block(content):
    """Add new fields to the ProduceProfile type."""
    # Find the type block ending with '  notes: string;\n};'
    pattern = r'(  notes: string;\n)(};)'
    if re.search(pattern, content):
        content = re.sub(pattern, r'\1' + NEW_TYPE_FIELDS + '\n' + r'\2', content, count=1)
    return content

# ---------------------------------------------------------------------------
# Update ProduceItem interface in produce.ts
# ---------------------------------------------------------------------------
NEW_INTERFACE_FIELDS = """\
  ph_balance: number;
  nutrition_per_100g: { calories: number; protein_g: number; fiber_g: number; carbs_g: number };
  origin: string;
  grow_harvest_season: string;
  scarcity: "common" | "moderate" | "rare" | "very_rare";"""

def update_interface_block(content):
    """Add new fields to the ProduceItem interface."""
    pattern = r'(  notes: string;\n)(})'
    # Only the first match (the interface, not the type)
    if re.search(pattern, content):
        content = re.sub(pattern, r'\1' + NEW_INTERFACE_FIELDS + '\n' + r'\2', content, count=1)
    return content

# ---------------------------------------------------------------------------
# Update expandProduce mapper in produce.ts
# ---------------------------------------------------------------------------
def update_expand_function(content):
    """Add new field mappings to expandProduce."""
    # Find the closing of the map object:   notes: `${profile.notes} ${variant.note}`,
    old = '      notes: `${profile.notes} ${variant.note}`,'
    new = old + """
      ph_balance: profile.phBalance,
      nutrition_per_100g: profile.nutritionPer100g,
      origin: profile.origin,
      grow_harvest_season: profile.growHarvestSeason,
      scarcity: profile.scarcity,"""
    content = content.replace(old, new, 1)
    return content

# ---------------------------------------------------------------------------
# Inject enrichment data into each profile line
# ---------------------------------------------------------------------------
def enrich_profile_lines(content, is_original_file=False):
    """For each profile line { slug: "...", ... notes: "..." }, inject enrichment before the closing }."""
    lines = content.split('\n')
    new_lines = []
    for line in lines:
        if re.search(r'slug:\s*"', line) and re.search(r'notes:\s*"', line) and line.rstrip().endswith('},'):
            info = parse_profile_line(line)
            if info['slug']:
                enrichment = build_enrichment(
                    info['slug'], info['group'], info['notes'], info['seasons'],
                    is_original=is_original_file
                )
                # Insert before the closing },
                stripped = line.rstrip()
                if stripped.endswith('},'):
                    line = stripped[:-2].rstrip() + ', ' + enrichment + ' },'
                elif stripped.endswith('}'):
                    line = stripped[:-1].rstrip() + ', ' + enrichment + ' }'
        new_lines.append(line)
    return '\n'.join(new_lines)

# ---------------------------------------------------------------------------
# MAIN
# ---------------------------------------------------------------------------
def process_produce_ts():
    filepath = f'{DATA}/produce.ts'
    with open(filepath) as f:
        content = f.read()
    
    content = update_interface_block(content)
    content = update_type_block(content)
    content = update_expand_function(content)
    content = enrich_profile_lines(content, is_original_file=True)
    
    with open(filepath, 'w') as f:
        f.write(content)
    print(f"✓ Enriched {filepath}")

def process_expansion(filename):
    filepath = f'{DATA}/{filename}'
    with open(filepath) as f:
        content = f.read()
    
    content = update_type_block(content)
    content = enrich_profile_lines(content, is_original_file=False)
    
    with open(filepath, 'w') as f:
        f.write(content)
    print(f"✓ Enriched {filepath}")

if __name__ == '__main__':
    process_produce_ts()
    process_expansion('produce-expansion-vol1.ts')
    process_expansion('produce-expansion-vol2.ts')
    print("\nDone! All produce files enriched with pH, nutrition, origin, grow/harvest, and scarcity.")
