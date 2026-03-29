#!/usr/bin/env python3
"""
Using the free Hugging Face Inference API with Stable Diffusion XL.
Outputs images to the herbal app's public directory and updates 
the ingredients.ts data file with artwork_url references.

Usage:
    export HF_TOKEN="hf_..."
    python3 execution/batch_generate_sketches.py

Or place HF_TOKEN in your .env file.
"""

import os
import sys
import json
import re
import time
import urllib.request
from pathlib import Path

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
PROJECT_ROOT = Path(__file__).resolve().parent.parent
MONOREPO_ROOT = PROJECT_ROOT / "flurish-nourish-purpose"
OUTPUT_DIR = MONOREPO_ROOT / "apps" / "herbal" / "public" / "images" / "produce"
INGREDIENTS_FILE = MONOREPO_ROOT / "apps" / "herbal" / "src" / "data" / "ingredients.ts"

# Already generated (Top 6)
ALREADY_DONE = {
    "Sea Moss", "Burdock Root", "Elderberry", "Turmeric", "Moringa", "Ashwagandha"
}

STYLE_CORE = (
    "elegant botanical specimen illustration, centered single subject, "
    "scientifically accurate morphology, ultra-delicate ink linework, "
    "soft watercolor and cel-painted shading, pale sage and moss greens, "
    "blush pink and dusty mauve accents where natural, airy light background, "
    "clean negative space, refined archival botanical plate mood, calm and luminous"
)

STYLE_AVOID = (
    "no product photography, no glossy 3d render, no dramatic shadows, "
    "no busy scenery, no thick outlines, no flat vector icon look, no text"
)


def build_prompt(name: str, scientific: str, category: str = "") -> str:
    if category in {"herb", "leaf", "flower"}:
        composition = "complete botanical sprig with leaves, stem, and flowers or seedheads when appropriate"
    elif category in {"root", "rhizome", "bark"}:
        composition = "whole medicinal specimen with root structure visible and foliage included when appropriate"
    elif category in {"fruit", "berry", "seed", "nut"}:
        composition = "whole botanical specimen with fruiting form clearly visible"
    elif category in {"fungi", "mushroom"}:
        composition = "single elegant specimen cluster showing cap and stem structure"
    else:
        composition = "single isolated specimen showing the ingredient's defining botanical form"

    return (
        f"botanical illustration of {name} ({scientific}), {composition}, "
        f"{STYLE_CORE}, {STYLE_AVOID}."
    )

# Rate limit: Hugging Face free tier is generous (1000s/day) but we should still delay a bit
DELAY_BETWEEN_REQUESTS = 3  # seconds


def load_api_key() -> str:
    """Load Hugging Face token from environment or .env file."""
    for key_name in ["HF_TOKEN", "HUGGINGFACE_API_KEY", "HUGGING_FACE_TOKEN"]:
        val = os.environ.get(key_name)
        if val: return val

    # Try loading from .env files
    for env_path in [PROJECT_ROOT / ".env", MONOREPO_ROOT / ".env.local"]:
        if env_path.exists():
            with open(env_path) as f:
                for line in f:
                    line = line.strip()
                    if line.startswith("HF_TOKEN=") or line.startswith("HUGGING_FACE_TOKEN="):
                        return line.split("=", 1)[1].strip().strip('"').strip("'")

    print("❌  HF_TOKEN not found.")
    print("    Get a free token in 10 seconds at: https://huggingface.co/settings/tokens")
    print("    Set it via:  export HF_TOKEN='hf_...'")
    print("    Or add it to your .env file.")
    sys.exit(1)


def extract_ingredients() -> list[dict]:
    """Parse ingredients.ts and extract name/scientific/slug for items without artwork."""
    content = INGREDIENTS_FILE.read_text()

    names = [m.group(1) for m in re.finditer(r'name_common:\s*"([^"]+)"', content)]
    scientifics = [m.group(1) for m in re.finditer(r'name_scientific:\s*"([^"]+)"', content)]
    categories = [m.group(1) for m in re.finditer(r'category:\s*"([^"]+)"', content)]
    slugs = [m.group(1) for m in re.finditer(r'slug:\s*"([^"]+)"', content)]

    ingredients = []
    for i, name in enumerate(names):
        if name in ALREADY_DONE:
            continue
        # Check if artwork_url already exists for this ingredient (crude but effective)
        # We search forward from the name_common match to the next ingredient block
        ingredients.append({
            "name": name,
            "scientific": scientifics[i] if i < len(scientifics) else "",
            "slug": slugs[i] if i < len(slugs) else "",
            "category": categories[i] if i < len(categories) else "",
        })

    return ingredients


def generate_image_hf(api_key: str, prompt: str, output_path: Path) -> bool:
    """Generate an image using Hugging Face Inference API."""
    url = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
    }
    payload = json.dumps({
        "inputs": prompt,
        "parameters": {
            "num_inference_steps": 30,
            "guidance_scale": 7.5
        }
    }).encode("utf-8")

    req = urllib.request.Request(url, data=payload, headers=headers, method="POST")

    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            # Hugging Face returns the raw image byte stream for this endpoint
            with open(output_path, "wb") as f:
                f.write(resp.read())
            return True
            
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        print(f"   ❌  API error {e.code}: {body[:200]}")
        # If model is loading (503), it usually tells us estimated time in JSON
        if e.code == 503:
            print("   ⏳  Model is currently loading on Hugging Face servers. Waiting 20 seconds and retrying...")
            time.sleep(20)
            return generate_image_hf(api_key, prompt, output_path)
        return False
    except Exception as e:
        print(f"   ❌  Error: {e}")
        return False


def update_ingredients_file(slug: str, filename: str):
    """Insert artwork_url into the ingredients.ts file for the given slug."""
    content = INGREDIENTS_FILE.read_text()
    artwork_url = f"/images/produce/{filename}"

    # Find the line with this slug and add artwork_url before created_at
    # Pattern: status: "published", created_at:  →  status: "published", artwork_url: "...", created_at:
    # We need to be specific to avoid replacing the wrong one
    slug_pattern = f'slug: "{slug}"'
    slug_pos = content.find(slug_pattern)
    if slug_pos == -1:
        print(f"   ⚠️  Could not find slug '{slug}' in ingredients file")
        return

    # Find the nearest `status: "published", created_at:` after the slug
    search_start = slug_pos
    target = 'status: "published", created_at:'
    target_pos = content.find(target, search_start)
    if target_pos == -1:
        # Try alternate pattern
        target = "status: \"published\","
        target_pos = content.find(target, search_start)
        if target_pos == -1:
            print(f"   ⚠️  Could not find insertion point for slug '{slug}'")
            return
        replacement = f'status: "published", artwork_url: "{artwork_url}",'
        content = content[:target_pos] + replacement + content[target_pos + len(target):]
    else:
        replacement = f'status: "published", artwork_url: "{artwork_url}", created_at:'
        content = content[:target_pos] + replacement + content[target_pos + len(target):]

    INGREDIENTS_FILE.write_text(content)


def main():
    try:
        print("🎨  Botanical Sketch Batch Generator")
        print("=" * 50)

        api_key = load_api_key()
        print(f"✅  API key loaded (ends in ...{api_key[-4:]})")

        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        print(f"📁  Output directory: {OUTPUT_DIR}")

        ingredients = extract_ingredients()
        print(f"🌿  Found {len(ingredients)} ingredients to generate\n")

        # Check for already-generated files (resume support)
        existing = {f.stem for f in OUTPUT_DIR.glob("*.png")}
        skipped = 0

        for i, ing in enumerate(ingredients, 1):
            slug = ing["slug"]
            filename = f"{slug.replace('-', '_')}_sketch.png"

            # Skip if already generated
            if filename.replace(".png", "") in existing or slug.replace("-", "_") + "_sketch" in existing:
                print(f"  [{i}/{len(ingredients)}] ⏭️  {ing['name']} — already exists, skipping")
                skipped += 1
                continue

            prompt = build_prompt(ing["name"], ing["scientific"], ing["category"])
            output_path = OUTPUT_DIR / filename

            print(f"  [{i}/{len(ingredients)}] 🖌️  Generating {ing['name']} ({ing['scientific']})...")

            success = generate_image_hf(api_key, prompt, output_path)

            if success:
                print(f"  [{i}/{len(ingredients)}] ✅  Saved → {filename}")
                update_ingredients_file(slug, filename)
            else:
                print(f"  [{i}/{len(ingredients)}] ❌  Failed — will retry on next run")

            # Rate limiting
            if i < len(ingredients):
                print(f"  ⏳  Waiting {DELAY_BETWEEN_REQUESTS}s (rate limit)...")
                time.sleep(DELAY_BETWEEN_REQUESTS)

        print(f"\n{'=' * 50}")
        print(f"🎉  Done! Generated {len(ingredients) - skipped} images, skipped {skipped}.")
        print(f"    Images saved to: {OUTPUT_DIR}")
        print(f"    Ingredients file updated: {INGREDIENTS_FILE}")
    except Exception as e:
        import traceback
        print(f"\n❌ FATAL ERROR: {e}")
        traceback.print_exc()

if __name__ == "__main__":
    main()
