import type { Edition } from "@wi-if/types";
import { createPdf, addSection, addBodyText, addFooter } from "./pdf-core";

interface SynthesisExportData {
  title: string;
  tier: 1 | 2 | 3;
  ingredientNames: string[];
  sections: Array<{ heading: string; body: string }>;
  contraindications?: string[];
  sources?: Array<{ author?: string; title: string; year?: number }>;
}

/**
 * Generate a PDF for a synthesis / formulation output.
 */
export function generateSynthesisPdf(
  data: SynthesisExportData,
  edition: Edition
): Uint8Array {
  const doc = createPdf(edition);
  let y = 28;

  // Title
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(data.title, 10, y);
  y += 7;

  // Meta
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(`Synthesis Tier: ${data.tier} | Ingredients: ${data.ingredientNames.join(", ")}`, 10, y);
  doc.setTextColor(30, 30, 30);
  y += 8;

  // Sections
  for (const section of data.sections) {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    y = addSection(doc, y, section.heading, edition);
    y = addBodyText(doc, y, section.body);
    y += 2;
  }

  // Contraindications
  if (data.contraindications?.length) {
    if (y > 250) { doc.addPage(); y = 20; }
    y = addSection(doc, y, "Contraindications & Safety Notes", edition);
    for (const c of data.contraindications) {
      y = addBodyText(doc, y, `⚠ ${c}`);
    }
  }

  // Sources
  if (data.sources?.length) {
    if (y > 250) { doc.addPage(); y = 20; }
    y = addSection(doc, y, "References", edition);
    for (const s of data.sources) {
      const cite = [s.author, s.title, s.year?.toString()].filter(Boolean).join(". ");
      y = addBodyText(doc, y, `• ${cite}`);
    }
  }

  addFooter(doc, edition);
  return doc.output("arraybuffer") as unknown as Uint8Array;
}
