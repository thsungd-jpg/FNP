import { fastingStages, getStageAtHour, type FastingStage } from "../data/fasting-protocols";

// ─── Fasting Stage Engine ────────────────────────────────────────
// Real-time calculator: given fast start time → current stage + events

export interface FastingStatus {
  elapsed_hours: number;
  elapsed_display: string;
  current_stage: FastingStage;
  progress_in_stage: number;
  bhb_estimate: number;
  next_stage: FastingStage | null;
  hours_to_next_stage: number | null;
  active_effects: string[];
  safety_level: "green" | "yellow" | "orange" | "red";
  safety_message: string;
}

export function calculateFastingStatus(fastStartTime: Date, now?: Date): FastingStatus {
  const current = now ?? new Date();
  const elapsedMs = current.getTime() - fastStartTime.getTime();
  const elapsedHours = Math.max(0, elapsedMs / (1000 * 60 * 60));

  const currentStage = getStageAtHour(elapsedHours);

  // Progress within stage
  const stageStart = currentStage.hours_start;
  const stageEnd = currentStage.hours_end;
  let progressInStage = 0;
  if (stageEnd !== null) {
    progressInStage = Math.min(1, (elapsedHours - stageStart) / (stageEnd - stageStart));
  } else {
    // Open-ended stage (72h+), use 168h (1 week) as conceptual max
    progressInStage = Math.min(1, (elapsedHours - stageStart) / (168 - stageStart));
  }

  // Next stage
  const stageIndex = fastingStages.indexOf(currentStage);
  const nextStage = stageIndex < fastingStages.length - 1 ? fastingStages[stageIndex + 1] : null;
  const hoursToNext = nextStage ? Math.max(0, nextStage.hours_start - elapsedHours) : null;

  // BHB estimate (simplified linear interpolation)
  const bhb = estimateBHB(elapsedHours);

  // Active effects accumulation
  const activeEffects: string[] = [];
  for (const stage of fastingStages) {
    if (elapsedHours >= stage.hours_start) {
      activeEffects.push(...stage.key_events);
    }
  }

  // Safety level
  const { level, message } = assessSafety(elapsedHours, currentStage);

  // Display format
  const totalMinutes = Math.floor(elapsedHours * 60);
  const displayHours = Math.floor(totalMinutes / 60);
  const displayMinutes = totalMinutes % 60;
  const elapsedDisplay = displayHours > 0
    ? `${displayHours}h ${displayMinutes}m`
    : `${displayMinutes}m`;

  return {
    elapsed_hours: Math.round(elapsedHours * 100) / 100,
    elapsed_display: elapsedDisplay,
    current_stage: currentStage,
    progress_in_stage: Math.round(progressInStage * 100) / 100,
    bhb_estimate: Math.round(bhb * 100) / 100,
    next_stage: nextStage,
    hours_to_next_stage: hoursToNext !== null ? Math.round(hoursToNext * 10) / 10 : null,
    active_effects: activeEffects,
    safety_level: level,
    safety_message: message,
  };
}

function estimateBHB(hours: number): number {
  if (hours < 8) return 0;
  if (hours < 16) return 0.1 + (hours - 8) * 0.05;
  if (hours < 24) return 0.5 + (hours - 16) * 0.0625;
  if (hours < 48) return 1.0 + (hours - 24) * 0.083;
  if (hours < 72) return 3.0 + (hours - 48) * 0.083;
  return Math.min(7, 5.0 + (hours - 72) * 0.02);
}

function assessSafety(hours: number, _stage: FastingStage): { level: FastingStatus["safety_level"]; message: string } {
  if (hours < 16) return { level: "green", message: "Safe zone. Stay hydrated and listen to your body." };
  if (hours < 24) return { level: "green", message: "Mild fasting. Electrolytes recommended. Break fast if dizzy or nauseous." };
  if (hours < 48) return { level: "yellow", message: "Extended fasting. Monitor energy, cognition, heart rate. Electrolyte supplementation required." };
  if (hours < 72) return { level: "orange", message: "Deep fasting. Medical awareness recommended. Watch for: severe headache, heart palpitations, confusion." };
  return { level: "red", message: "Extended remodeling zone. Medical supervision strongly recommended. Refeeding protocol CRITICAL when breaking fast." };
}

// ─── Stage Color Mapping ─────────────────────────────────────────
export const STAGE_COLORS: Record<number, string> = {
  1: "bg-gray-100 text-gray-700 border-gray-200",
  2: "bg-blue-50 text-blue-700 border-blue-200",
  3: "bg-cyan-50 text-cyan-700 border-cyan-200",
  4: "bg-emerald-50 text-emerald-700 border-emerald-200",
  5: "bg-amber-50 text-amber-700 border-amber-200",
  6: "bg-orange-50 text-orange-700 border-orange-200",
  7: "bg-red-50 text-red-700 border-red-200",
};

export const SAFETY_COLORS: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  yellow: "bg-yellow-50 text-yellow-800 border-yellow-200",
  orange: "bg-orange-50 text-orange-800 border-orange-200",
  red: "bg-red-50 text-red-800 border-red-200",
};
