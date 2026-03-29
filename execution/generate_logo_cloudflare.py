#!/usr/bin/env python3
import os
import sys
import json
import urllib.request
import time
from pathlib import Path

# Paths
PROJECT_ROOT = Path(__file__).resolve().parent.parent
HERBAL_PUBLIC_DIR = PROJECT_ROOT / "flurish-nourish-purpose" / "apps" / "herbal" / "public"
LOGO_OUTPUT_DIR = HERBAL_PUBLIC_DIR / "images" / "logo"
LOGO_OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Botanical style based on the rest of the app's generation
STYLE_CORE = (
    "botanical specimen illustration, scientifically accurate morphology, ultra-delicate ink linework, "
    "soft watercolor and cel-painted shading, pale sage and moss greens, "
    "blush pink and dusty mauve accents where natural, ivory-white background, "
    "clean negative space, refined archival botanical plate mood, calm and luminous"
)

STYLE_AVOID = (
    "no product photography, no glossy 3d render, no dramatic shadows, "
    "no busy scenery, no thick outlines, no flat vector icon look, no text"
)

def _load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    for env_path in [PROJECT_ROOT / ".env", PROJECT_ROOT / "flurish-nourish-purpose" / ".env.local"]:
        if env_path.exists():
            with open(env_path) as f:
                for line in f:
                    line = line.strip()
                    if "=" in line and not line.startswith("#"):
                        k, _, v = line.partition("=")
                        env[k.strip()] = v.strip().strip('"').strip("'")
    return env

def generate_cloudflare(word: str, account_id: str, api_token: str):
    print(f"🖌️  Generating logo image for '{word}' via Cloudflare AI ...")
    
    # Prompt integrating plants and fruits into typography
    prompt = (
        f'The word "{word}" elegantly spelled out, formed entirely from beautiful intertwined plants, '
        f'vibrant green leaves, and colorful blooming fruits shaped into the letters. {STYLE_CORE}'
    )
    
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0"
    headers = {
        "Authorization": f"Bearer {api_token}",
        "Content-Type": "application/json"
    }
    payload = {
        "prompt": prompt
    }
    
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req) as resp:
            data = resp.read()
            output_path = LOGO_OUTPUT_DIR / f"{word.lower()}.png"
            with open(output_path, "wb") as f:
                f.write(data)
            print(f"✅ Saved correctly: {output_path}")
    except urllib.error.HTTPError as e:
        print(f"❌ Failed to generate {word}: {e}")
        try:
            print(e.read().decode())
        except:
            pass

def main():
    env = _load_env()
    account_id = os.environ.get("CF_ACCOUNT_ID", env.get("CF_ACCOUNT_ID", ""))
    api_token = os.environ.get("CF_API_TOKEN", env.get("CF_API_TOKEN", ""))
    
    if not account_id or not api_token:
        print("⚠️  Warning: CF_ACCOUNT_ID or CF_API_TOKEN not found in env.")
        print("Please set them to run Cloudflare SDXL generation.")
        print("Example:")
        print("export CF_ACCOUNT_ID='...'")
        print("export CF_API_TOKEN='...'")
        sys.exit(1)
        
    words = ["Flurish", "Nourish", "Purpose"]
    for w in words:
        generate_cloudflare(w, account_id, api_token)
        # small delay to respect CF limits if needed
        time.sleep(2)

if __name__ == "__main__":
    main()
