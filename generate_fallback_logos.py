import urllib.request
import urllib.parse
from pathlib import Path
import time

LOGO_OUTPUT_DIR = Path("flurish-nourish-purpose/apps/herbal/public/images/logo")
LOGO_OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

words = ["Flurish", "Nourish", "Purpose"]
for w in words:
    prompt = f'The word "{w}" uniquely constructed entirely from green botanical leaves and colorful fruits, typography, botanical illustration, clean isolated white background, extremely beautiful, highly detailed'
    enc = urllib.parse.quote(prompt)
    url = f"https://image.pollinations.ai/prompt/{enc}?nologo=true"
    
    print(f"Generating {w}...")
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req).read()
            with open(LOGO_OUTPUT_DIR / f"{w.lower()}.png", "wb") as f:
                f.write(data)
            print(f"Saved {w}")
            break
        except Exception as e:
            print(f"Failed {w} (attempt {i+1}): {e}")
            time.sleep(3)
