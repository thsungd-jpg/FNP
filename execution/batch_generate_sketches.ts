import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HF_TOKEN = process.env.HF_TOKEN || process.env.HUGGINGFACE_API_KEY || process.env.HUGGING_FACE_TOKEN;

if (!HF_TOKEN) {
  console.error("❌ HF_TOKEN not found.");
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, "..");
const MONOREPO_ROOT = path.join(PROJECT_ROOT, "flurish-nourish-purpose");
const OUTPUT_DIR = path.join(MONOREPO_ROOT, "apps", "herbal", "public", "images", "produce");
const INGREDIENTS_FILE = path.join(MONOREPO_ROOT, "apps", "herbal", "src", "data", "ingredients.ts");

const ALREADY_DONE = new Set([
  "Sea Moss", "Burdock Root", "Elderberry", "Turmeric", "Moringa", "Ashwagandha"
]);

const DELAY_MS = 2000;

const STYLE_CORE = [
  "elegant botanical specimen illustration",
  "centered single subject",
  "scientifically accurate morphology",
  "ultra-delicate ink linework",
  "soft watercolor and cel-painted shading",
  "pale sage and moss greens",
  "blush pink and dusty mauve accents where natural",
  "airy light background",
  "clean negative space",
  "refined archival botanical plate mood",
  "calm and luminous"
].join(", ");

const STYLE_AVOID = [
  "no product photography",
  "no glossy 3d render",
  "no dramatic shadows",
  "no busy scenery",
  "no thick outlines",
  "no flat vector icon look",
  "no text"
].join(", ");

function buildPrompt(name: string, scientific: string, category: string): string {
  let composition = "single isolated specimen showing the ingredient's defining botanical form";

  if (["herb", "leaf", "flower"].includes(category)) {
    composition = "complete botanical sprig with leaves, stem, and flowers or seedheads when appropriate";
  } else if (["root", "rhizome", "bark"].includes(category)) {
    composition = "whole medicinal specimen with root structure visible and foliage included when appropriate";
  } else if (["fruit", "berry", "seed", "nut"].includes(category)) {
    composition = "whole botanical specimen with fruiting form clearly visible";
  } else if (["fungi", "mushroom"].includes(category)) {
    composition = "single elegant specimen cluster showing cap and stem structure";
  }

  return `botanical illustration of ${name} (${scientific}), ${composition}, ${STYLE_CORE}, ${STYLE_AVOID}.`;
}

async function generateImage(prompt: string, outputPath: string, retryCount = 0): Promise<boolean> {
  const url = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${HF_TOKEN}`
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { guidance_scale: 7.5, num_inference_steps: 30 }
      })
    });

    if (!response.ok) {
      if (response.status === 503 && retryCount < 3) {
        console.log("   ⏳ Model loading... waiting 20s");
        await new Promise(r => setTimeout(r, 20000));
        return generateImage(prompt, outputPath, retryCount + 1);
      }
      const text = await response.text();
      console.error(`   ❌ API Error ${response.status}: ${text.slice(0, 150)}`);
      return false;
    }

    const buffer = await response.arrayBuffer();
    fs.writeFileSync(outputPath, Buffer.from(buffer));
    return true;
  } catch (error) {
    console.error(`   ❌ Request failed: ${error}`);
    return false;
  }
}

function updateIngredientsFile(slug: string, filename: string) {
  let content = fs.readFileSync(INGREDIENTS_FILE, "utf-8");
  const artworkUrl = `/images/produce/${filename}`;

  const slugPattern = `slug: "${slug}"`;
  const slugPos = content.indexOf(slugPattern);
  if (slugPos === -1) {
    console.log(`   ⚠️ Could not find slug '${slug}' in ingredients file`);
    return;
  }

  let target = 'status: "published", created_at:';
  let targetPos = content.indexOf(target, slugPos);

  if (targetPos !== -1) {
    const replacement = `status: "published", artwork_url: "${artworkUrl}", created_at:`;
    content = content.slice(0, targetPos) + replacement + content.slice(targetPos + target.length);
  } else {
    target = 'status: "published",';
    targetPos = content.indexOf(target, slugPos);
    if (targetPos !== -1) {
      const replacement = `status: "published", artwork_url: "${artworkUrl}",`;
      content = content.slice(0, targetPos) + replacement + content.slice(targetPos + target.length);
    }
  }

  fs.writeFileSync(INGREDIENTS_FILE, content);
}

async function main() {
  console.log("🎨 Botanical Sketch Batch Generator (TS Node Fetch)");
  console.log("==================================================");

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const content = fs.readFileSync(INGREDIENTS_FILE, "utf-8");
  const names = [...content.matchAll(/name_common:\s*"([^"]+)"/g)].map(m => m[1]);
  const scientifics = [...content.matchAll(/name_scientific:\s*"([^"]+)"/g)].map(m => m[1]);
  const slugs = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map(m => m[1]);
  const categories = [...content.matchAll(/category:\s*"([^"]+)"/g)].map(m => m[1]);

  const ingredients = [];
  for (let i = 0; i < names.length; i++) {
    if (!ALREADY_DONE.has(names[i])) {
      ingredients.push({
        name: names[i],
        scientific: scientifics[i] || "",
        slug: slugs[i] || "",
        category: categories[i] || ""
      });
    }
  }

  console.log(`🌿 Found ${ingredients.length} ingredients to generate\n`);
  let skipped = 0;
  let successCount = 0;

  for (let i = 0; i < ingredients.length; i++) {
    const ing = ingredients[i];
    const filename = `${ing.slug.replace(/-/g, '_')}_sketch.png`;
    const outputPath = path.join(OUTPUT_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`  [${i + 1}/${ingredients.length}] ⏭️  ${ing.name} — already exists, skipping`);
      skipped++;
      continue;
    }

    const prompt = buildPrompt(ing.name, ing.scientific, ing.category);

    console.log(`  [${i + 1}/${ingredients.length}] 🖌️  Generating ${ing.name}...`);
    const success = await generateImage(prompt, outputPath);

    if (success) {
      console.log(`  [${i + 1}/${ingredients.length}] ✅ Saved → ${filename}`);
      updateIngredientsFile(ing.slug, filename);
      successCount++;
    } else {
      console.log(`  [${i + 1}/${ingredients.length}] ❌ Failed`);
    }

    if (i < ingredients.length - 1) {
      await new Promise(r => setTimeout(r, DELAY_MS));
    }
  }

  console.log(`\n🎉 Done! Generated ${successCount} new images, skipped ${skipped}.`);
}

main().catch(console.error);
