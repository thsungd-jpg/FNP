import { jsPDF } from "jspdf";
import "jspdf-autotable";
import type { Edition } from "@wi-if/types";

// ---------------------------------------------------------------------------
// Edition theming for PDFs
// ---------------------------------------------------------------------------
const editionColors: Record<Edition, { primary: [number, number, number]; accent: [number, number, number] }> = {
  herbal: { primary: [45, 106, 79], accent: [198, 139, 89] },
  cosmetology: { primary: [142, 68, 100], accent: [210, 165, 140] },
  vitality: { primary: [30, 58, 95], accent: [65, 145, 180] },
};

const editionNames: Record<Edition, string> = {
  herbal: "wi-if Herbal",
  cosmetology: "wi-if Cosmetology",
  vitality: "wi-if Vitality",
};

// ---------------------------------------------------------------------------
// Shared PDF utilities
// ---------------------------------------------------------------------------
export function createPdf(edition: Edition): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const colors = editionColors[edition];

  // Header bar
  doc.setFillColor(...colors.primary);
  doc.rect(0, 0, 210, 18, "F");

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(editionNames[edition], 10, 12);

  // Date
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), 200, 12, {
    align: "right",
  });

  // Reset text color
  doc.setTextColor(30, 30, 30);

  return doc;
}

export function addSection(doc: jsPDF, y: number, title: string, edition: Edition): number {
  const colors = editionColors[edition];
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...colors.primary);
  doc.text(title, 10, y);

  // Underline
  doc.setDrawColor(...colors.accent);
  doc.setLineWidth(0.5);
  doc.line(10, y + 1.5, 200, y + 1.5);

  doc.setTextColor(30, 30, 30);
  return y + 8;
}

export function addBodyText(doc: jsPDF, y: number, text: string, maxWidth = 190): number {
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, 10, y);
  return y + lines.length * 4.5 + 2;
}

export function addFooter(doc: jsPDF, edition: Edition) {
  const pageCount = doc.getNumberOfPages();
  const colors = editionColors[edition];
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(130, 130, 130);
    doc.text(
      `${editionNames[edition]} — Generated ${new Date().toISOString().split("T")[0]} — Page ${i} of ${pageCount}`,
      105,
      290,
      { align: "center" }
    );
    // Footer line
    doc.setDrawColor(...colors.primary);
    doc.setLineWidth(0.3);
    doc.line(10, 286, 200, 286);
  }
}
