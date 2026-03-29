# Batch Generate Botanical Sketches

## Goal
Generate refined botanical specimen illustrations for the catalog using the free Hugging Face Inference API (Stable Diffusion XL). The target look is a scientific botanical plate with delicate linework and soft cel-painted watercolor shading, not a generic watercolor sketch.

## Prerequisites
- A **free Hugging Face API token**. You can get one in 10 seconds at: [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

## Steps

1. Set your API token:
   ```bash
   export HF_TOKEN="hf_..."
   ```
   Or add `HF_TOKEN=hf_...` to `/Users/lynvalmorrison/Desktop/nurish | flurish | purpose B/flurish-nourish-purpose/.env.local`

2. Run the script:
   ```bash
   cd "/Users/lynvalmorrison/Desktop/nurish | flurish | purpose B"
   python3 execution/batch_generate_sketches.py
   ```

3. The script will:
   - Generate a 1024×1024 archival botanical specimen illustration for each ingredient
   - Save images to `apps/herbal/public/images/produce/`
   - Automatically update `ingredients.ts` with `artwork_url` references
   - **Resume safely** — if interrupted, re-running will skip already-generated images

4. To regenerate the entire image library with the new art direction, use the unified script instead:
   ```bash
   python3 execution/generate_all_images.py --overwrite
   ```

5. The new prompt direction emphasizes:
   - Single centered specimen compositions
   - Scientifically accurate morphology
   - Fine ink linework with soft cel-painted watercolor shading
   - Pale sage, moss, blush, and dusty mauve tones where natural
   - Light airy backgrounds and generous negative space
   - Avoidance of glossy, photoreal, 3D, or busy commercial styling

## Rate Limits
- Hugging Face free-tier speed varies by queue state and model load time
- The batch scripts pause briefly between requests to reduce throttling
- A full overwrite run will take substantially longer than a resume pass

## Edge Cases / Learnings
- The script uses raw `urllib` to avoid needing extra SDK dependencies
- If an image fails, it's skipped and can be retried on the next run
- The `artwork_url` insertion targets the pattern `status: "published", created_at:` near each ingredient's slug
