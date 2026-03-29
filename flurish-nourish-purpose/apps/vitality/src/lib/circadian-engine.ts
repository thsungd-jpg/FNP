import type { Chronotype } from "@fnp/types";

// ─── MCTQ-Based Chronotype Calculation ───────────────────────────
// Munich Chronotype Questionnaire (Roenneberg et al.)
// MSFsc = Mid-Sleep on Free days, corrected for sleep debt

export interface MCTQInput {
  /** Workday sleep onset (24h, e.g. "23:30") */
  work_sleep_onset: string;
  /** Workday wake time (24h, e.g. "06:30") */
  work_wake_time: string;
  /** Free-day sleep onset (24h, e.g. "00:30") */
  free_sleep_onset: string;
  /** Free-day wake time (24h, e.g. "09:00") */
  free_wake_time: string;
  /** Work days per week (default 5) */
  work_days?: number;
}

export interface CircadianPhaseMap {
  chronotype: Chronotype;
  mid_sleep_free: string;
  social_jetlag_hours: number;
  /** All times in 24h format "HH:MM" */
  cortisol_peak: string;
  insulin_sensitivity_peak: string;
  optimal_eating_window_start: string;
  optimal_eating_window_end: string;
  optimal_exercise_peak: string;
  digestive_enzyme_peak: string;
  melatonin_onset: string;
  growth_hormone_peak: string;
  body_temp_peak: string;
  body_temp_nadir: string;
  optimal_fasting_start: string;
  deep_sleep_window_start: string;
  deep_sleep_window_end: string;
  /** Full 24h event timeline for the atlas */
  events: CircadianEvent[];
}

export interface CircadianEvent {
  time: string;
  hour_decimal: number;
  label: string;
  category: "hormonal" | "metabolic" | "neural" | "digestive" | "behavioral";
  description: string;
  icon: string;
}

// ─── Time Utilities ──────────────────────────────────────────────
function parseTime(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h + m / 60;
}

function formatTime(decimal: number): string {
  const normalized = ((decimal % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const m = Math.round((normalized - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function sleepDuration(onset: number, wake: number): number {
  if (wake > onset) return wake - onset;
  return 24 - onset + wake;
}

function midSleep(onset: number, wake: number): number {
  const dur = sleepDuration(onset, wake);
  return (onset + dur / 2) % 24;
}

// ─── MCTQ Chronotype Calculation ─────────────────────────────────
export function calculateChronotype(input: MCTQInput): {
  chronotype: Chronotype;
  msf_sc: number;
  social_jetlag: number;
} {
  const workDays = input.work_days ?? 5;
  const freeDays = 7 - workDays;

  const wOnset = parseTime(input.work_sleep_onset);
  const wWake = parseTime(input.work_wake_time);
  const fOnset = parseTime(input.free_sleep_onset);
  const fWake = parseTime(input.free_wake_time);

  const sdWork = sleepDuration(wOnset, wWake);
  const sdFree = sleepDuration(fOnset, fWake);

  const msfRaw = midSleep(fOnset, fWake);

  // Average sleep duration
  const sdWeek = (sdWork * workDays + sdFree * freeDays) / 7;

  // Corrected MSF: subtract oversleep on free days
  let msfSc = msfRaw;
  if (sdFree > sdWeek) {
    msfSc = msfRaw - (sdFree - sdWeek) / 2;
  }
  msfSc = ((msfSc % 24) + 24) % 24;

  // Social jetlag
  const mswRaw = midSleep(wOnset, wWake);
  const socialJetlag = Math.abs(msfSc - mswRaw);
  const correctedJetlag = socialJetlag > 12 ? 24 - socialJetlag : socialJetlag;

  // Chronotype classification
  let chronotype: Chronotype;
  if (msfSc < 2.5) chronotype = "early_bird";
  else if (msfSc < 4.5) chronotype = "intermediate";
  else if (msfSc < 6.5) chronotype = "night_owl";
  else chronotype = "extreme_night_owl";

  return { chronotype, msf_sc: msfSc, social_jetlag: correctedJetlag };
}

// ─── Phase Map Generation ────────────────────────────────────────
// Offsets are relative to MSFsc (mid-sleep on free days, corrected)
// Based on Roenneberg, Wittmann, and circadian physiology literature

export function generatePhaseMap(input: MCTQInput): CircadianPhaseMap {
  const { chronotype, msf_sc, social_jetlag } = calculateChronotype(input);

  // Core body temp nadir is ~2h before natural wake ≈ MSFsc - sleep_duration/2 + 0
  // Approximate: temp nadir ≈ MSFsc - 2h
  const tempNadir = msf_sc - 2;

  // Cortisol peak: ~30 min after habitual wake, approximated as MSFsc + sleep_duration_free/2 + 0.5
  const fOnset = parseTime(input.free_sleep_onset);
  const fWake = parseTime(input.free_wake_time);
  const sdFree = sleepDuration(fOnset, fWake);
  const naturalWake = (fOnset + sdFree) % 24;
  const cortisolPeak = naturalWake + 0.5;

  // Event offsets from natural wake
  const w = naturalWake;

  const events: CircadianEvent[] = [
    { time: formatTime(w - 2), hour_decimal: ((w - 2) % 24 + 24) % 24, label: "Core Body Temp Nadir", category: "metabolic", description: "Lowest core body temperature — deepest sleep phase", icon: "temperature" },
    { time: formatTime(w - 1), hour_decimal: ((w - 1) % 24 + 24) % 24, label: "Melatonin Declining", category: "hormonal", description: "Melatonin production decreasing, preparing for wakefulness", icon: "sleep" },
    { time: formatTime(w), hour_decimal: ((w) % 24 + 24) % 24, label: "Natural Wake", category: "behavioral", description: "Circadian wake signal — optimal time for light exposure", icon: "wake" },
    { time: formatTime(w + 0.5), hour_decimal: ((w + 0.5) % 24 + 24) % 24, label: "Cortisol Awakening Response", category: "hormonal", description: "Cortisol surges 50–75% — glucose mobilization, immune priming", icon: "energy" },
    { time: formatTime(w + 1), hour_decimal: ((w + 1) % 24 + 24) % 24, label: "Peak Alertness Begins", category: "neural", description: "Cortisol peak clears sleep inertia — ideal for focused work", icon: "focus" },
    { time: formatTime(w + 2), hour_decimal: ((w + 2) % 24 + 24) % 24, label: "Peak Insulin Sensitivity", category: "metabolic", description: "Optimal time for carbohydrate-containing meals", icon: "peak" },
    { time: formatTime(w + 3), hour_decimal: ((w + 3) % 24 + 24) % 24, label: "Optimal Eating Window Opens", category: "digestive", description: "Digestive enzymes peak — front-load caloric intake", icon: "meal" },
    { time: formatTime(w + 4), hour_decimal: ((w + 4) % 24 + 24) % 24, label: "Digestive Enzyme Peak", category: "digestive", description: "Gastric acid, pancreatic enzymes, and bile at maximum", icon: "science" },
    { time: formatTime(w + 6), hour_decimal: ((w + 6) % 24 + 24) % 24, label: "Mid-Day Alertness Peak", category: "neural", description: "Second wave of cortisol-driven focus and productivity", icon: "insight" },
    { time: formatTime(w + 8), hour_decimal: ((w + 8) % 24 + 24) % 24, label: "Cardiovascular Peak", category: "metabolic", description: "Heart efficiency and reaction time at maximum — ideal for intense exercise", icon: "heart" },
    { time: formatTime(w + 9), hour_decimal: ((w + 9) % 24 + 24) % 24, label: "Core Body Temp Peak", category: "metabolic", description: "Peak core temp — maximum muscle strength and coordination", icon: "metabolism" },
    { time: formatTime(w + 10), hour_decimal: ((w + 10) % 24 + 24) % 24, label: "Optimal Eating Window Closes", category: "digestive", description: "Insulin sensitivity declining — minimize food intake after this", icon: "fasting" },
    { time: formatTime(w + 12), hour_decimal: ((w + 12) % 24 + 24) % 24, label: "Melatonin Onset (DLMO)", category: "hormonal", description: "Dim-light melatonin onset — begin winding down, reduce blue light", icon: "sunrise" },
    { time: formatTime(w + 13), hour_decimal: ((w + 13) % 24 + 24) % 24, label: "Body Cooling Begins", category: "metabolic", description: "Core temp drops to initiate sleep architecture", icon: "cold" },
    { time: formatTime(w + 14), hour_decimal: ((w + 14) % 24 + 24) % 24, label: "Sleep Window Opens", category: "behavioral", description: "Circadian sleep gate — natural drowsiness peak", icon: "rest" },
    { time: formatTime(w + 14.5), hour_decimal: ((w + 14.5) % 24 + 24) % 24, label: "Growth Hormone Surge", category: "hormonal", description: "GH secretion peaks in first cycle of slow-wave sleep", icon: "data" },
    { time: formatTime(w + 15), hour_decimal: ((w + 15) % 24 + 24) % 24, label: "Deep Sleep Window", category: "neural", description: "N3 slow-wave sleep dominant — physical repair, glymphatic clearance", icon: "dream" },
  ];

  // Sort by hour_decimal
  events.sort((a, b) => a.hour_decimal - b.hour_decimal);

  return {
    chronotype,
    mid_sleep_free: formatTime(msf_sc),
    social_jetlag_hours: Math.round(social_jetlag * 10) / 10,
    cortisol_peak: formatTime(cortisolPeak),
    insulin_sensitivity_peak: formatTime(w + 2),
    optimal_eating_window_start: formatTime(w + 3),
    optimal_eating_window_end: formatTime(w + 10),
    optimal_exercise_peak: formatTime(w + 8),
    digestive_enzyme_peak: formatTime(w + 4),
    melatonin_onset: formatTime(w + 12),
    growth_hormone_peak: formatTime(w + 14.5),
    body_temp_peak: formatTime(w + 9),
    body_temp_nadir: formatTime(tempNadir),
    optimal_fasting_start: formatTime(w + 10),
    deep_sleep_window_start: formatTime(w + 14),
    deep_sleep_window_end: formatTime(w - 0.5),
    events,
  };
}

// ─── Preset Chronotype Profiles ──────────────────────────────────
export const CHRONOTYPE_PRESETS: Record<Chronotype, MCTQInput> = {
  early_bird: {
    work_sleep_onset: "21:30",
    work_wake_time: "05:30",
    free_sleep_onset: "22:00",
    free_wake_time: "06:00",
  },
  intermediate: {
    work_sleep_onset: "23:00",
    work_wake_time: "07:00",
    free_sleep_onset: "23:30",
    free_wake_time: "08:00",
  },
  night_owl: {
    work_sleep_onset: "00:30",
    work_wake_time: "07:00",
    free_sleep_onset: "01:30",
    free_wake_time: "09:30",
  },
  extreme_night_owl: {
    work_sleep_onset: "02:00",
    work_wake_time: "08:00",
    free_sleep_onset: "03:00",
    free_wake_time: "11:00",
  },
};

export const CHRONOTYPE_LABELS: Record<Chronotype, string> = {
  early_bird: "Early Bird (Lark)",
  intermediate: "Intermediate",
  night_owl: "Night Owl",
  extreme_night_owl: "Extreme Night Owl",
};
