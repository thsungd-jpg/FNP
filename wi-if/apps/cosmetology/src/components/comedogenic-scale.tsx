import { cn } from "@wi-if/ui";

type ComedogenicScaleProps = {
  rating: number;
  className?: string;
};

const scaleLabels: Record<number, string> = {
  0: "Non-Comedogenic",
  1: "Slightly Comedogenic",
  2: "Moderately Low",
  3: "Moderate",
  4: "Fairly High",
  5: "Highly Comedogenic",
};

const scaleColors: Record<number, string> = {
  0: "bg-emerald-500 dark:bg-emerald-400",
  1: "bg-green-500 dark:bg-green-400",
  2: "bg-yellow-500 dark:bg-yellow-400",
  3: "bg-amber-500 dark:bg-amber-400",
  4: "bg-orange-500 dark:bg-orange-400",
  5: "bg-red-500 dark:bg-red-400",
};

const textColors: Record<number, string> = {
  0: "text-emerald-700 dark:text-emerald-300",
  1: "text-green-700 dark:text-green-300",
  2: "text-yellow-700 dark:text-yellow-300",
  3: "text-amber-700 dark:text-amber-300",
  4: "text-orange-700 dark:text-orange-300",
  5: "text-red-700 dark:text-red-300",
};

export function ComedogenicScale({ rating, className }: ComedogenicScaleProps) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Comedogenic Rating</p>
        <span className={cn("text-sm font-bold", textColors[clamped])}>
          {clamped}/5
        </span>
      </div>

      {/* Scale bar */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={cn(
              "flex-1 h-3 rounded-full transition-opacity",
              level <= clamped ? scaleColors[level] : "bg-muted"
            )}
          />
        ))}
      </div>

      {/* Labels */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-muted-foreground">Won&apos;t clog pores</span>
        <span className={cn("text-xs font-medium", textColors[clamped])}>
          {scaleLabels[clamped]}
        </span>
        <span className="text-[10px] text-muted-foreground">Likely to clog</span>
      </div>
    </div>
  );
}
