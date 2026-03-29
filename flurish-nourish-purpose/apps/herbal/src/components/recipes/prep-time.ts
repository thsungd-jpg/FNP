export type RecipePrepTimeRange = "up-to-15" | "16-to-30" | "31-to-60" | "60-plus";

export const PREP_TIME_OPTIONS: Array<{
  label: string;
  value: RecipePrepTimeRange | null;
}> = [
  { label: "Any", value: null },
  { label: "Up to 15 min", value: "up-to-15" },
  { label: "16-30 min", value: "16-to-30" },
  { label: "31-60 min", value: "31-to-60" },
  { label: "60+ min", value: "60-plus" },
];

export function matchesPrepTimeRange(
  prepTimeMinutes: number | null | undefined,
  range: RecipePrepTimeRange | null
) {
  if (range === null) {
    return true;
  }

  if (prepTimeMinutes == null) {
    return false;
  }

  switch (range) {
    case "up-to-15":
      return prepTimeMinutes <= 15;
    case "16-to-30":
      return prepTimeMinutes >= 16 && prepTimeMinutes <= 30;
    case "31-to-60":
      return prepTimeMinutes >= 31 && prepTimeMinutes <= 60;
    case "60-plus":
      return prepTimeMinutes > 60;
    default:
      return true;
  }
}