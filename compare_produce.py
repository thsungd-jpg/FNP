#!/usr/bin/env python3
"""Compare Fruits_Vegetables Vol1+Vol2 against the herbal produce database."""
import json, re

# --- Load JSON docs ---
with open('/Users/lynvalmorrison/Downloads/Fruits_Vegetables_Vol1.json') as f:
    v1 = json.load(f)
with open('/Users/lynvalmorrison/Downloads/Fruits_Vegetables_Vol2.json') as f:
    v2 = json.load(f)

def extract_names(data):
    names = []
    for section in ('fruits', 'vegetables'):
        for cat, items in data.get(section, {}).items():
            for item in items:
                if isinstance(item, dict) and 'name' in item:
                    names.append(item['name'])
    return names

doc_names = sorted(set(extract_names(v1) + extract_names(v2)))

# --- Load herbal produce.ts names ---
produce_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/herbal/src/data/produce.ts'
with open(produce_file) as f:
    produce_src = f.read()

produce_names = re.findall(r'name:\s*"([^"]+)"', produce_src)
base_produce = set()
for n in produce_names:
    base = re.sub(r'\s*\((?:Fresh|Dried|Frozen|Powdered|Juice|Oil|Tea|Paste|Fermented|Roasted)\)$', '', n)
    base_produce.add(base.lower().strip())

# --- Load vitality pral foods ---
pral_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/vitality/src/data/pral-foods.ts'
with open(pral_file) as f:
    pral_src = f.read()
pral_names = re.findall(r'name:\s*"([^"]+)"', pral_src)

pral_exp_file = '/Users/lynvalmorrison/Desktop/nurish | flurish | purpose/flurish-nourish-purpose/apps/vitality/src/data/pral-expansion.ts'
with open(pral_exp_file) as f:
    pral_exp_src = f.read()
pral_exp_names = re.findall(r'name:\s*"([^"]+)"', pral_exp_src)

# Combine all existing DB names
all_db = set()
for n in list(base_produce) + [x.lower() for x in pral_names] + [x.lower() for x in pral_exp_names]:
    all_db.add(n.strip().lower())

# --- Compare ---
def normalize(name):
    return name.lower().strip()

missing = []
found = []
for name in doc_names:
    norm = normalize(name)
    matched = False
    for db_name in all_db:
        if norm == db_name:
            matched = True
            break
        core = re.sub(r'\s*\([^)]*\)$', '', norm)
        if core == db_name or db_name == core:
            matched = True
            break
    if matched:
        found.append(name)
    else:
        missing.append(name)

print(f"=== COMPARISON RESULTS ===")
print(f"Total in Vol1+Vol2: {len(doc_names)}")
print(f"Already in DB:      {len(found)}")
print(f"NOT in DB:          {len(missing)}")
print(f"\n=== FOUND IN DB ({len(found)}) ===")
for n in sorted(found):
    print(f"  + {n}")
print(f"\n=== MISSING FROM DB ({len(missing)}) ===")
for n in sorted(missing):
    print(f"  - {n}")
