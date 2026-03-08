import type { Ingredient, Edition } from "@wi-if/types";
import { createPdf, addSection, addBodyText, addFooter } from "./pdf-core";

/**
 * Generate a PDF for a single ingredient profile.
 */
export function generateIngredientPdf(
  ingredient: Ingredient,
  edition: Edition
): Uint8Array {
  const doc = createPdf(edition);
  let y = 28;

  // Ingredient name
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text(ingredient.name_common, 10, y);
  y += 6;

  if (ingredient.name_scientific) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100, 100, 100);
    doc.text(ingredient.name_scientific, 10, y);
    doc.setTextColor(30, 30, 30);
    y += 8;
  }

  // Quick facts
  y = addSection(doc, y, "Quick Facts", edition);
  const facts: string[] = [];
  if (ingredient.category) facts.push(`Category: ${ingredient.category}`);
  if (ingredient.ph_value != null) facts.push(`pH Value: ${ingredient.ph_value}`);
  if (ingredient.alkaline_rating) facts.push(`Alkaline Rating: ${ingredient.alkaline_rating.replace(/_/g, " ")}`);
  if (ingredient.plant_family) facts.push(`Plant Family: ${ingredient.plant_family}`);
  if (ingredient.geographic_origin?.length) facts.push(`Origin: ${ingredient.geographic_origin.join(", ")}`);

  for (const fact of facts) {
    y = addBodyText(doc, y, fact);
  }

  // Description
  if (ingredient.description) {
    y = addSection(doc, y, "Description", edition);
    y = addBodyText(doc, y, ingredient.description);
  }

  // Benefits
  if (ingredient.benefits?.length) {
    y = addSection(doc, y, "Benefits", edition);
    for (const b of ingredient.benefits) {
      y = addBodyText(doc, y, `• ${b}`);
    }
  }

  // Traditions
  if (ingredient.traditions?.length) {
    y = addSection(doc, y, "Traditional Uses", edition);
    for (const t of ingredient.traditions) {
      y = addBodyText(doc, y, `${t.name}: ${t.description}`);
    }
  }

  // Compounds
  if (ingredient.compounds?.length) {
    y = addSection(doc, y, "Key Compounds", edition);
    for (const c of ingredient.compounds) {
      const line = c.description ? `${c.name} — ${c.description}` : c.name;
      y = addBodyText(doc, y, `• ${line}`);
    }
  }

  // Contraindications
  if (ingredient.contraindications?.length) {
    y = addSection(doc, y, "Contraindications", edition);
    for (const c of ingredient.contraindications) {
      y = addBodyText(doc, y, `⚠ [${c.severity}] ${c.description}`);
    }
  }

  // Sources
  if (ingredient.sources?.length) {
    y = addSection(doc, y, "Sources", edition);
    for (const s of ingredient.sources) {
      const cite = [s.author, s.title, s.journal, s.year?.toString()].filter(Boolean).join(". ");
      y = addBodyText(doc, y, `• ${cite}`);
    }
  }

  addFooter(doc, edition);
  return doc.output("arraybuffer") as unknown as Uint8Array;
}
