import os, urllib.request, json
url = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0"
key = os.environ.get("HF_TOKEN", "")
if not key:
    raise SystemExit("Set HF_TOKEN env var first:  export HF_TOKEN='hf_...'  or add to .env")
req = urllib.request.Request(url, method="POST", headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
req.data = json.dumps({"inputs": "A test sketch"}).encode('utf-8')
try:
    with urllib.request.urlopen(req) as r:
        with open("test.png", "wb") as f:
            f.write(r.read())
        print("Success!")
except Exception as e:
    import urllib.error
    if isinstance(e, urllib.error.HTTPError):
        print("HTTP Error:", e.code, e.read().decode())
    else:
        print("Error:", e)
