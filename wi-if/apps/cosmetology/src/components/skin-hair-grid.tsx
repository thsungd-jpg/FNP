import { Badge, cn } from "@wi-if/ui";

type SkinHairGridProps = {
  skinTypes?: string[];
  hairTypes?: string[];
  className?: string;
};

const skinTypeEmoji: Record<string, string> = {
  dry: "🏜️",
  oily: "💧",
  combination: "⚖️",
  sensitive: "🌸",
  normal: "✨",
  mature: "🌹",
  acne_prone: "🔴",
};

const hairTypeEmoji: Record<string, string> = {
  dry: "🌵",
  oily: "💦",
  fine: "🪶",
  thick: "🧶",
  curly: "🌀",
  straight: "➖",
  color_treated: "🎨",
  damaged: "⚡",
  normal: "✨",
  low_porosity: "🛡️",
  high_porosity: "🧽",
};

function formatLabel(s: string) {
  return s
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function SkinHairGrid({ skinTypes, hairTypes, className }: SkinHairGridProps) {
  const hasSkin = skinTypes && skinTypes.length > 0;
  const hasHair = hairTypes && hairTypes.length > 0;

  if (!hasSkin && !hasHair) return null;

  return (
    <div className={cn("space-y-6", className)}>
      {hasSkin && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-plum-700 dark:text-plum-300 uppercase tracking-wide">
            Skin Types
          </h3>
          <div className="flex flex-wrap gap-2">
            {skinTypes.map((type) => (
              <Badge
                key={type}
                variant="outline"
                className="bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-900/20 dark:text-rose-300 dark:border-rose-800 text-sm px-3 py-1.5"
              >
                <span className="mr-1.5">{skinTypeEmoji[type] ?? "🧴"}</span>
                {formatLabel(type)}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {hasHair && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-plum-700 dark:text-plum-300 uppercase tracking-wide">
            Hair Types
          </h3>
          <div className="flex flex-wrap gap-2">
            {hairTypes.map((type) => (
              <Badge
                key={type}
                variant="outline"
                className="bg-champagne-50 text-champagne-800 border-champagne-200 dark:bg-champagne-900/20 dark:text-champagne-300 dark:border-champagne-800 text-sm px-3 py-1.5"
              >
                <span className="mr-1.5">{hairTypeEmoji[type] ?? "💇"}</span>
                {formatLabel(type)}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
