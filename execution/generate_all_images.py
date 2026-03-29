#!/usr/bin/env python3
"""
Unified botanical image generator — Produce + Ingredients.
Provider cascade (tries each in order until one succeeds):
  1. Pollinations.ai  — zero setup, no API key, unlimited free
  2. Cloudflare AI   — 10,000 images/day free (needs CF_ACCOUNT_ID + CF_API_TOKEN)
  3. Hugging Face    — free tier (needs HF_TOKEN)

Env vars (add to .env or export):
    CF_ACCOUNT_ID=your-cloudflare-account-id
    CF_API_TOKEN=your-cloudflare-api-token
    HF_TOKEN=hf_your-token

Usage:
    python3 execution/generate_all_images.py              # both datasets
    python3 execution/generate_all_images.py --produce     # produce only
    python3 execution/generate_all_images.py --ingredients  # ingredients only
    python3 execution/generate_all_images.py --limit 10    # first 10 per dataset
    python3 execution/generate_all_images.py --provider pollinations
    python3 execution/generate_all_images.py --provider cloudflare
    python3 execution/generate_all_images.py --provider hf
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from urllib import error, request
from pathlib import Path

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
PROJECT_ROOT = Path(__file__).resolve().parent.parent
MONOREPO_ROOT = PROJECT_ROOT / "flurish-nourish-purpose"
APP_ROOT = MONOREPO_ROOT / "apps" / "herbal"

PRODUCE_OUTPUT_DIR = APP_ROOT / "public" / "images" / "produce"
INGREDIENT_OUTPUT_DIR = APP_ROOT / "public" / "images" / "ingredients"

PRODUCE_FILE = APP_ROOT / "src" / "data" / "produce.ts"
PRODUCE_EXPANSION_FILES = [
    APP_ROOT / "src" / "data" / "produce-expansion-vol1.ts",
    APP_ROOT / "src" / "data" / "produce-expansion-vol2.ts",
]
INGREDIENTS_FILE = APP_ROOT / "src" / "data" / "ingredients.ts"

# ---------------------------------------------------------------------------
# Style direction
# ---------------------------------------------------------------------------
STYLE_NAME = "botanical-plate-cel"

STYLE_CORE = (
    "elegant botanical specimen illustration, exactly one subject, centered single subject, "
    "scientifically accurate morphology, ultra-delicate ink linework, "
    "soft watercolor and cel-painted shading, restrained palette, pale sage and moss greens, "
    "blush pink and dusty mauve accents where natural, ivory-white background, "
    "clean negative space, refined archival botanical plate mood, no surrounding ephemera, "
    "calm and luminous, not photorealistic"
)

STYLE_AVOID = (
    "no product photography, no glossy 3d render, no dramatic shadows, "
    "no busy scenery, no thick outlines, no flat vector icon look, "
    "no collage, no text, no labels, no decorative border, no cutaway composition, "
    "no repeated subjects, no pattern layout, no notebook page, no specimen board, "
    "no tools, no props, no human hands, no animals, no wallpaper print, no wrapping-paper layout, no floating assortment"
)

PRODUCE_SUBJECT_OVERRIDES = {
    "artichoke": "one intact artichoke plant with a single dominant flower head and attached leaves, no secondary studies",
    "cauliflower": "one intact cauliflower plant or one single whole cauliflower head only, no repeated florets",
    "cauliflower-florets": "one single small cauliflower floret cluster only, isolated on a blank ivory background, never a repeated pattern",
    "banana-pepper": "one single banana pepper specimen or one small natural cluster on the plant, never a repeating pattern",
    "chrysanthemum-greens": "one single chrysanthemum greens sprig with clear leaf structure, no specimen sheet layout",
    "arugula": "one single arugula sprig with clear stem and leaf structure, no specimen sheet layout",
    "onion": "one single onion plant or one single onion bulb with natural leaves only, no repeating bulbs",
    "red-onion": "one single red onion bulb or one intact red onion plant only, isolated, no repeating bulbs",
    "cipollini-onion": "one single cipollini onion bulb only, isolated, no repeating bulbs",
    "wild-garlic": "one single wild garlic specimen with leaves and flowers, no repeated botanical elements",
    "spring-onion": "one single spring onion specimen with bulb and greens, no repeated botanical elements",
    "garlic": "one single garlic bulb or one intact garlic plant only, no repeated cloves",
    "elephant-garlic": "one single elephant garlic bulb only, isolated, no repeating cloves or bulbs",
    "irish-moss": "one single natural sea moss frond cluster, isolated, no repeating pattern",
    "pawpaw": "one single pawpaw fruit cluster on a branch with a few leaves only, no text, no poster layout, no title lettering",
    "potato": "one single potato plant with one to three attached tubers only, isolated botanical study, never a repeating pattern",
    "nopales": "one single nopales cactus pad cluster with one blossom at most, isolated, never a repeating cactus pattern",
    "button-mushroom": "one single button mushroom specimen or one small natural cluster only, isolated, never a repeating pattern of mushrooms",
    "cremini": "one single cremini mushroom specimen or one small natural cluster only, isolated, never a repeating pattern of mushrooms",
    "oyster-mushroom": "one single oyster mushroom cluster only, isolated on a blank background, never a repeating pattern",
    "shiitake": "one single shiitake specimen or one small natural cluster only, isolated, never a repeating pattern of mushrooms",
    "portobello": "one single portobello mushroom specimen only, isolated, no repeated mushrooms",
    "beech-mushroom": "one single beech mushroom cluster only, isolated, never a repeated pattern",
}

INGREDIENT_SUBJECT_OVERRIDES = {
    "sea-moss": "one single natural sea moss frond cluster, isolated and elegant, no repeated pattern",
    "maca": "one single maca root specimen with restrained botanical context only, no animals, no landscape references",
}


def describe_produce_subject(item: dict) -> str:
    produce_group = item.get("produce_group", "")
    slug = item.get("slug", "")
    name = item["name"]
    botanical = item.get("botanical", "")

    if slug in PRODUCE_SUBJECT_OVERRIDES:
        composition = PRODUCE_SUBJECT_OVERRIDES[slug]
        return (
            f"botanical illustration of {name} ({botanical}), {composition}, "
            "accurate shape, surface character, natural coloration, single-study composition"
        )

    if produce_group in {"leafy_green", "herb", "spring_vegetable", "aromatic_vegetable"}:
        composition = "one full leafy specimen with stem structure and characteristic leaves visible, never a spread of multiple stems"
    elif produce_group in {"root", "allium", "cactus"}:
        composition = "one whole specimen with root or bulb form visible, including leaves or shoots when botanically appropriate"
    elif produce_group in {"fruit", "citrus", "tropical_fruit", "berry", "melon", "stone_fruit", "vine_fruit"}:
        composition = "one whole fruit specimen with stem, leaf, and blossom hints when botanically appropriate, no repeated fruit pattern"
    elif produce_group == "mushroom":
        composition = "one single mushroom specimen or one small natural cluster only, isolated on blank ivory background, no repeated pattern"
    else:
        composition = "one single full specimen showing the ingredient's natural growth form"

    return (
        f"botanical illustration of {name} ({botanical}), {composition}, "
        "accurate shape, surface character, natural coloration, single-study composition"
    )


def describe_ingredient_subject(item: dict) -> str:
    category = item.get("category", "")
    slug = item.get("slug", "")
    name = item["name"]
    scientific = item.get("scientific", "")

    if slug in INGREDIENT_SUBJECT_OVERRIDES:
        composition = INGREDIENT_SUBJECT_OVERRIDES[slug]
        return (
            f"botanical illustration of {name} ({scientific}), {composition}, "
            "scientifically grounded, visually graceful, single-study composition"
        )

    if category in {"herb", "leaf", "flower"}:
        composition = "one complete botanical sprig with leaves, stem, and flowers or seedheads when appropriate"
    elif category in {"root", "rhizome", "bark"}:
        composition = "one whole medicinal specimen with root structure visible and foliage included when appropriate"
    elif category in {"fruit", "berry", "seed", "nut"}:
        composition = "one whole botanical specimen with fruiting form clearly visible"
    elif category in {"fungi", "mushroom"}:
        composition = "one elegant specimen cluster showing cap and stem structure"
    elif category in {"mineral", "resin", "oil"}:
        composition = "one single isolated natural specimen rendered as an archival study object"
    else:
        composition = "one single isolated specimen showing the ingredient's defining botanical form"

    return (
        f"botanical illustration of {name} ({scientific}), {composition}, "
        "scientifically grounded, visually graceful, single-study composition"
    )


def build_prompt(item: dict, dataset_label: str) -> str:
    subject = describe_produce_subject(item) if dataset_label == "Produce" else describe_ingredient_subject(item)
    return f"{subject}, {STYLE_CORE}, {STYLE_AVOID}."


def build_negative_prompt() -> str:
    return (
        "collage, specimen board, notebook page, repeated objects, tiled layout, wallpaper pattern, multiple studies, "
        "surrounding tools, labels, annotations, title text, animals, people, hands, decorative props"
    )

# ---------------------------------------------------------------------------
# Delays
# ---------------------------------------------------------------------------
DELAY_POLLINATIONS = 1   # Pollinations is generous, 1s is plenty
DELAY_CLOUDFLARE  = 1
DELAY_HF          = 3


# ---------------------------------------------------------------------------
# Env loader
# ---------------------------------------------------------------------------
def _load_env() -> dict[str, str]:
    """Load key=value pairs from .env files into a dict."""
    env: dict[str, str] = {}
    for env_path in [PROJECT_ROOT / ".env", MONOREPO_ROOT / ".env.local"]:
        if env_path.exists():
            with open(env_path) as f:
                for line in f:
                    line = line.strip()
                    if "=" in line and not line.startswith("#"):
                        k, _, v = line.partition("=")
                        env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def _get(key: str, env: dict[str, str]) -> str:
    return os.environ.get(key, env.get(key, "")).strip()


# ---------------------------------------------------------------------------
# Provider: Pollinations.ai  (authenticated — priority queue)
# ---------------------------------------------------------------------------
def generate_pollinations(prompt: str, output_path: Path, api_key: str = "", retries: int = 2) -> bool:
    import urllib.parse

    encoded = urllib.parse.quote(prompt)
    url = f"https://image.pollinations.ai/prompt/{encoded}?width=1024&height=1024&nologo=true&model=flux"
    headers: dict[str, str] = {"User-Agent": "FNP-BotanicalGen/1.0"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"

    attempt = 0
    while True:
        req = request.Request(url, headers=headers, method="GET")
        try:
            with request.urlopen(req, timeout=60) as resp:
                data = resp.read()
                if len(data) < 1000:
                    return False
                output_path.parent.mkdir(parents=True, exist_ok=True)
                with open(output_path, "wb") as f:
                    f.write(data)
                return True
        except error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")
            if e.code in {500, 502, 503, 504} and attempt < retries:
                wait_seconds = 5 * (attempt + 1)
                print(f"   [pollinations] HTTP {e.code} — retrying in {wait_seconds}s")
                time.sleep(wait_seconds)
                attempt += 1
                continue
            print(f"   [pollinations] HTTP {e.code}: {body[:150]}")
            return False
        except Exception as e:
            if attempt < retries:
                wait_seconds = 5 * (attempt + 1)
                print(f"   [pollinations] error: {e}; retrying in {wait_seconds}s")
                time.sleep(wait_seconds)
                attempt += 1
                continue
            print(f"   [pollinations] error: {e}")
            return False


# ---------------------------------------------------------------------------
# Provider: Cloudflare Workers AI
# ---------------------------------------------------------------------------
def generate_cloudflare(prompt: str, output_path: Path, account_id: str, api_token: str) -> bool:
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_token}",
    }
    payload = json.dumps({
        "prompt": prompt,
        "negative_prompt": build_negative_prompt(),
    }).encode("utf-8")
    req = request.Request(url, data=payload, headers=headers, method="POST")
    try:
        with request.urlopen(req, timeout=90) as resp:
            data = resp.read()
            if len(data) < 1000:
                return False
            output_path.parent.mkdir(parents=True, exist_ok=True)
            with open(output_path, "wb") as f:
                f.write(data)
            return True
    except error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        print(f"   [cloudflare] HTTP {e.code}: {body[:150]}")
        return False
    except Exception as e:
        print(f"   [cloudflare] error: {e}")
        return False


# ---------------------------------------------------------------------------
# Provider: Hugging Face
# ---------------------------------------------------------------------------
HF_API_URL = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0"


def generate_hf(prompt: str, output_path: Path, api_key: str, retries: int = 1) -> bool:
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
    }
    payload = json.dumps({
        "inputs": prompt,
        "parameters": {"num_inference_steps": 30, "guidance_scale": 7.5},
    }).encode("utf-8")
    req = request.Request(HF_API_URL, data=payload, headers=headers, method="POST")
    try:
        with request.urlopen(req, timeout=120) as resp:
            data = resp.read()
            if len(data) < 1000:
                return False
            output_path.parent.mkdir(parents=True, exist_ok=True)
            with open(output_path, "wb") as f:
                f.write(data)
            return True
    except error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        print(f"   [hf] HTTP {e.code}: {body[:150]}")
        if e.code == 503 and retries > 0:
            print("   [hf] model loading — waiting 20s...")
            time.sleep(20)
            return generate_hf(prompt, output_path, api_key, retries - 1)
        return False
    except Exception as e:
        print(f"   [hf] error: {e}")
        return False


# ---------------------------------------------------------------------------
# Cascade: try each provider in order, stop at first success
# ---------------------------------------------------------------------------
def generate_image(
    prompt: str,
    output_path: Path,
    provider: str,
    cf_account_id: str,
    cf_api_token: str,
    hf_token: str,
    pollinations_key: str = "",
) -> tuple[bool, str]:
    """
    Try providers in cascade order. Returns (success, provider_used).
    provider arg: 'auto' | 'pollinations' | 'cloudflare' | 'hf'
    """
    order: list[str]
    if provider == "pollinations":
        order = ["pollinations"]
    elif provider == "cloudflare":
        order = ["cloudflare"]
    elif provider == "hf":
        order = ["hf"]
    else:  # auto
        order = []
        order.append("pollinations")
        if cf_account_id and cf_api_token:
            order.append("cloudflare")
        if hf_token:
            order.append("hf")

    for p in order:
        if p == "pollinations":
            if generate_pollinations(prompt, output_path, pollinations_key):
                return True, "pollinations"
        elif p == "cloudflare":
            if cf_account_id and cf_api_token:
                if generate_cloudflare(prompt, output_path, cf_account_id, cf_api_token):
                    return True, "cloudflare"
            else:
                print("   [cloudflare] skipped — CF_ACCOUNT_ID / CF_API_TOKEN not set")
        elif p == "hf":
            if hf_token:
                if generate_hf(prompt, output_path, hf_token):
                    return True, "hf"
            else:
                print("   [hf] skipped — HF_TOKEN not set")

    return False, "none"


# ---------------------------------------------------------------------------
# Produce extraction
# ---------------------------------------------------------------------------
def extract_produce() -> list[dict]:
    """Parse the produce base file plus expansion files and extract name/botanical/slug."""
    source_files = [PRODUCE_FILE, *PRODUCE_EXPANSION_FILES]
    items: list[dict] = []

    for source_file in source_files:
        if not source_file.exists():
            print(f"   ⚠️  {source_file.name} not found")
            continue

        content = source_file.read_text()
        slugs = re.findall(r'slug:\s*"([^"]+)"', content)
        names = re.findall(r'name:\s*"([^"]+)"', content)
        botanicals = re.findall(r'botanicalName:\s*"([^"]+)"', content)
        produce_groups = re.findall(r'produceGroup:\s*"([^"]+)"', content)

        for i, slug in enumerate(slugs):
            items.append({
                "slug": slug,
                "name": names[i] if i < len(names) else slug.replace("-", " ").title(),
                "botanical": botanicals[i] if i < len(botanicals) else "—",
                "produce_group": produce_groups[i] if i < len(produce_groups) else "",
            })

    # Preserve first occurrence if duplicates exist across source files.
    deduped: list[dict] = []
    seen: set[str] = set()
    for item in items:
        if item["slug"] in seen:
            continue
        seen.add(item["slug"])
        deduped.append(item)

    return deduped


def parse_slug_list(raw: str | None) -> list[str]:
    if not raw:
        return []
    return [slug.strip() for slug in raw.split(",") if slug.strip()]


def filter_items_by_slug(items: list[dict], slugs: list[str]) -> list[dict]:
    if not slugs:
        return items

    wanted = set(slugs)
    filtered = [item for item in items if item["slug"] in wanted]
    missing = sorted(wanted - {item["slug"] for item in filtered})
    if missing:
        print(f"   ⚠️  Missing slugs: {', '.join(missing)}")
    return filtered


# ---------------------------------------------------------------------------
# Ingredient extraction
# ---------------------------------------------------------------------------
def extract_ingredients() -> list[dict]:
    """Parse ingredients.ts and extract name/scientific/slug."""
    if not INGREDIENTS_FILE.exists():
        print(f"   ⚠️  {INGREDIENTS_FILE.name} not found")
        return []

    content = INGREDIENTS_FILE.read_text()
    slugs = re.findall(r'slug:\s*"([^"]+)"', content)
    names = re.findall(r'name_common:\s*"([^"]+)"', content)
    scientifics = re.findall(r'name_scientific:\s*"([^"]+)"', content)
    categories = re.findall(r'category:\s*"([^"]+)"', content)

    items: list[dict] = []
    for i, slug in enumerate(slugs):
        items.append({
            "slug": slug,
            "name": names[i] if i < len(names) else slug.replace("-", " ").title(),
            "scientific": scientifics[i] if i < len(scientifics) else "",
            "category": categories[i] if i < len(categories) else "",
        })

    return items


# ---------------------------------------------------------------------------
# Generation pipeline
# ---------------------------------------------------------------------------
def run_batch(
    items: list[dict],
    output_dir: Path,
    dataset_label: str,
    file_extension: str,
    provider: str,
    cf_account_id: str,
    cf_api_token: str,
    hf_token: str,
    pollinations_key: str = "",
    limit: int | None = None,
    overwrite: bool = False,
):
    """Generate images for a list of items, skipping existing files."""
    output_dir.mkdir(parents=True, exist_ok=True)
    existing = {f.stem for f in output_dir.iterdir() if f.is_file() and f.suffix.lower() in {".png", ".jpg", ".jpeg"}}

    total = min(len(items), limit) if limit else len(items)
    generated = 0
    skipped = 0
    provider_counts: dict[str, int] = {}

    for i, item in enumerate(items[:total], 1):
        slug = item["slug"]
        stem = slug.replace("-", "_") + "_sketch"
        filename = f"{stem}.{file_extension}"

        if stem in existing and not overwrite:
            print(f"  [{i}/{total}] ⏭️  {item['name']} — already exists")
            skipped += 1
            continue

        prompt = build_prompt(item, dataset_label)
        output_path = output_dir / filename

        action = "Regenerating" if output_path.exists() and overwrite else "Generating"
        print(f"  [{i}/{total}] 🖌️  {action} {item['name']}...", end=" ", flush=True)

        success, used = generate_image(
            prompt, output_path, provider,
            cf_account_id, cf_api_token, hf_token, pollinations_key,
        )

        if success:
            size_kb = output_path.stat().st_size / 1024
            print(f"✅ [{used}] {size_kb:.0f} KB")
            generated += 1
            provider_counts[used] = provider_counts.get(used, 0) + 1
        else:
            print("❌ all providers failed — will retry on next run")

        # Delay based on which provider succeeded (or default)
        if i < total:
            delay = {"pollinations": DELAY_POLLINATIONS, "cloudflare": DELAY_CLOUDFLARE}.get(used, DELAY_HF)
            time.sleep(delay)

    print(f"\n  {dataset_label}: {generated} generated, {skipped} skipped, {total - generated - skipped} failed")
    if provider_counts:
        for p, c in sorted(provider_counts.items()):
            print(f"    via {p}: {c}")
    return generated


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="Generate botanical images — multi-provider")
    parser.add_argument("--produce", action="store_true", help="Generate produce images only")
    parser.add_argument("--ingredients", action="store_true", help="Generate ingredient images only")
    parser.add_argument("--limit", type=int, default=None, help="Max items per dataset")
    parser.add_argument(
        "--provider", default="auto",
        choices=["auto", "pollinations", "cloudflare", "hf"],
        help="Force a specific provider (default: auto cascade)",
    )
    parser.add_argument(
        "--overwrite", action="store_true",
        help="Regenerate images even when the output file already exists",
    )
    parser.add_argument(
        "--produce-slugs", default="",
        help="Comma-separated produce slugs to regenerate selectively",
    )
    parser.add_argument(
        "--ingredient-slugs", default="",
        help="Comma-separated ingredient slugs to regenerate selectively",
    )
    args = parser.parse_args()

    do_both = not args.produce and not args.ingredients

    print("🎨  FNP Botanical Image Generator")
    print("=" * 55)
    print(f"Style: {STYLE_NAME}")

    # Load credentials
    env = _load_env()
    hf_token        = _get("HF_TOKEN", env) or _get("HUGGINGFACE_API_KEY", env)
    cf_account_id   = _get("CF_ACCOUNT_ID", env)
    cf_api_token    = _get("CF_API_TOKEN", env)
    pollinations_key = _get("POLLINATIONS_API_KEY", env)

    # Report available providers
    providers_available = []
    if pollinations_key:
        providers_available.append(f"pollinations ✅ authenticated (...{pollinations_key[-4:]})")
    else:
        providers_available.append("pollinations ✅ (anonymous)")
    if cf_account_id and cf_api_token:
        providers_available.append("cloudflare ✅")
    else:
        providers_available.append("cloudflare ⚠️  (CF_ACCOUNT_ID / CF_API_TOKEN not set)")
    if hf_token:
        providers_available.append(f"huggingface ✅ (...{hf_token[-4:]})")
    else:
        providers_available.append("huggingface ⚠️  (HF_TOKEN not set)")

    print("Providers:")
    for p in providers_available:
        print(f"  • {p}")
    print(f"Mode: {args.provider}\n")

    total_generated = 0

    shared = dict(
        provider=args.provider,
        cf_account_id=cf_account_id,
        cf_api_token=cf_api_token,
        hf_token=hf_token,
        pollinations_key=pollinations_key,
        limit=args.limit,
    )

    if do_both or args.produce:
        print("🥬  PRODUCE ILLUSTRATIONS")
        print("-" * 40)
        produce_items = filter_items_by_slug(extract_produce(), parse_slug_list(args.produce_slugs))
        print(f"   Found {len(produce_items)} produce items")
        total_generated += run_batch(
            produce_items, PRODUCE_OUTPUT_DIR,
            "Produce", "png", overwrite=args.overwrite, **shared,
        )
        print()

    if do_both or args.ingredients:
        print("🌿  INGREDIENT ILLUSTRATIONS")
        print("-" * 40)
        ingredient_items = filter_items_by_slug(extract_ingredients(), parse_slug_list(args.ingredient_slugs))
        print(f"   Found {len(ingredient_items)} ingredients")
        total_generated += run_batch(
            ingredient_items, INGREDIENT_OUTPUT_DIR,
            "Ingredients", "png", overwrite=args.overwrite, **shared,
        )
        print()

    print("=" * 55)
    print(f"🎉  Done! {total_generated} total images generated.")
    print(f"   Produce dir:     {PRODUCE_OUTPUT_DIR}")
    print(f"   Ingredients dir: {INGREDIENT_OUTPUT_DIR}")


if __name__ == "__main__":
    main()
