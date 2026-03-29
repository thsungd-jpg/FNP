export function getColorSwatches(value: string) {
  const normalized = value.toLowerCase();
  const swatches: string[] = [];

  const add = (color: string) => {
    if (!swatches.includes(color)) {
      swatches.push(color);
    }
  };

  if (normalized.includes("deep green") || normalized.includes("dark green")) {
    add("#1f5f3a");
  }
  if (normalized.includes("light green") || normalized.includes("pale green")) {
    add("#8fcf7a");
  }
  if (normalized.includes("green")) {
    add("#4f8f4c");
  }
  if (normalized.includes("red")) {
    add("#c83d3d");
  }
  if (normalized.includes("purple")) {
    add("#6f4aa8");
  }
  if (normalized.includes("blue")) {
    add("#4a79c9");
  }
  if (normalized.includes("yellow") || normalized.includes("gold")) {
    add("#e3bb3e");
  }
  if (normalized.includes("orange")) {
    add("#e88932");
  }
  if (normalized.includes("pink")) {
    add("#dc7aa6");
  }
  if (normalized.includes("white") || normalized.includes("cream")) {
    add("#f3f0e7");
  }
  if (normalized.includes("brown") || normalized.includes("tan")) {
    add("#8b5e3c");
  }
  if (normalized.includes("black")) {
    add("#2a2a2a");
  }

  if (swatches.length === 0) {
    add("#b7b1a4");
  }

  return swatches;
}