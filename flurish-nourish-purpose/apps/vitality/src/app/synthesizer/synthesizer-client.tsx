"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ContentRailLayout, useLocalStorage } from "@fnp/ui";
import {
  generatePhaseMap,
  CHRONOTYPE_PRESETS,
  CHRONOTYPE_LABELS,
  type CircadianPhaseMap,
} from "../../lib/circadian-engine";
import { fastingProtocols, getStageAtHour } from "../../data/fasting-protocols";
import type { Chronotype } from "@fnp/types";

// ─── Types ───────────────────────────────────────────────────────

interface SynthesizerInputs {
  chronotype: Chronotype;
  fasting_protocol: string;
  ph_goal: "alkaline_dominant" | "balanced" | "performance";
  hydration_target_liters: number;
  include_autophagy: boolean;
}

interface ProtocolEvent {
  time: string;
  hour: number;
  pillar: "water" | "ph" | "autophagy" | "fasting" | "circadian";
  action: string;
  detail: string;
  priority: "essential" | "optimal" | "bonus";
}

interface SynthesizedProtocol {
  title: string;
  summary: string;
  events: ProtocolEvent[];
  phaseMap: CircadianPhaseMap;
  fasting_window: { start: string; end: string };
  eating_window: { start: string; end: string };
  pillar_coverage: Record<string, number>;
}

// ─── Pillar Config ───────────────────────────────────────────────

const PILLAR_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  water: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", dot: "bg-sky-400" },
  ph: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-400" },
  autophagy: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200", dot: "bg-purple-400" },
  fasting: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-400" },
  circadian: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", dot: "bg-indigo-400" },
};

const PILLAR_LABELS: Record<string, string> = {
  water: "Water Intelligence",
  ph: "pH Balance",
  autophagy: "Autophagy",
  fasting: "Fasting",
  circadian: "Circadian Biology",
};

const PH_GOAL_LABELS: Record<string, string> = {
  alkaline_dominant: "Alkaline-Dominant (anti-inflammatory focus)",
  balanced: "Balanced (50/50 acid-alkaline)",
  performance: "Performance (higher protein, managed acidity)",
};

// ─── Synthesis Engine ────────────────────────────────────────────

function synthesizeProtocol(inputs: SynthesizerInputs): SynthesizedProtocol {
  const preset = CHRONOTYPE_PRESETS[inputs.chronotype];
  const phaseMap = generatePhaseMap(preset);
  const protocol = fastingProtocols.find((p) => p.slug === inputs.fasting_protocol);

  const events: ProtocolEvent[] = [];

  // Parse key circadian times
  const wakeHour = parseTime(phaseMap.events.find((e) => e.label.includes("wake") || e.label.includes("Wake"))?.time ?? preset.work_wake_time);
  const sleepHour = parseTime(phaseMap.melatonin_onset);
  const eatStart = parseTime(phaseMap.optimal_eating_window_start);
  const eatEnd = parseTime(phaseMap.optimal_eating_window_end);
  const fastStart = parseTime(phaseMap.optimal_fasting_start);

  // ── Circadian Events ──
  events.push({
    time: formatHour(wakeHour),
    hour: wakeHour,
    pillar: "circadian",
    action: "Wake with light exposure",
    detail: `Your ${CHRONOTYPE_LABELS[inputs.chronotype]} chronotype peaks cortisol at ${phaseMap.cortisol_peak}. Get bright light within 30 min of waking.`,
    priority: "essential",
  });

  events.push({
    time: phaseMap.cortisol_peak,
    hour: parseTime(phaseMap.cortisol_peak),
    pillar: "circadian",
    action: "Cortisol peak — optimal alertness",
    detail: "Natural cortisol awakening response. Best time for focused cognitive work.",
    priority: "optimal",
  });

  events.push({
    time: phaseMap.optimal_exercise_peak,
    hour: parseTime(phaseMap.optimal_exercise_peak),
    pillar: "circadian",
    action: "Peak exercise window",
    detail: `Body temperature and coordination peak at ${phaseMap.body_temp_peak}. Strength and reaction time highest now.`,
    priority: "optimal",
  });

  events.push({
    time: phaseMap.melatonin_onset,
    hour: parseTime(phaseMap.melatonin_onset),
    pillar: "circadian",
    action: "Melatonin onset — dim lights",
    detail: "Reduce blue light exposure. Begin evening wind-down to support circadian rhythm.",
    priority: "essential",
  });

  // ── Water Events ──
  const waterPerDose = inputs.hydration_target_liters / 6;
  const waterTimes = distributeEvents(wakeHour, sleepHour - 1, 6);
  waterTimes.forEach((h, i) => {
    events.push({
      time: formatHour(h),
      hour: h,
      pillar: "water",
      action: i === 0 ? "Morning hydration (warm + lemon)" : `Hydration ${i + 1}`,
      detail: i === 0
        ? `${(waterPerDose * 1000).toFixed(0)}ml warm water with lemon. Rehydrate after overnight fast. Supports kidney flush and alkaline pH.`
        : `${(waterPerDose * 1000).toFixed(0)}ml water. ${h > eatStart && h < eatEnd ? "Drink 20 min before meals for optimal absorption." : "Sip between meals to maintain hydration without diluting digestive enzymes."}`,
      priority: i === 0 ? "essential" : "optimal",
    });
  });

  // ── Fasting Events ──
  events.push({
    time: formatHour(fastStart),
    hour: fastStart,
    pillar: "fasting",
    action: "Begin fasting window",
    detail: protocol
      ? `${protocol.name}: ${protocol.fast_hours ?? "variable"}h fast begins. Last food consumed before this time.`
      : "Begin overnight fast aligned with circadian rhythm.",
    priority: "essential",
  });

  events.push({
    time: formatHour(eatStart),
    hour: eatStart,
    pillar: "fasting",
    action: "Eating window opens",
    detail: `Break fast during peak insulin sensitivity (${phaseMap.insulin_sensitivity_peak}). Start with lighter foods.`,
    priority: "essential",
  });

  events.push({
    time: formatHour(eatEnd),
    hour: eatEnd,
    pillar: "fasting",
    action: "Eating window closes",
    detail: "Final meal complete. Allows 3+ hours of digestion before sleep onset.",
    priority: "essential",
  });

  // Fasting stage milestones
  if (protocol?.fast_hours && protocol.fast_hours >= 16) {
    const stage = getStageAtHour(protocol.fast_hours * 0.75);
    events.push({
      time: formatHour((fastStart + protocol.fast_hours * 0.75) % 24),
      hour: (fastStart + protocol.fast_hours * 0.75) % 24,
      pillar: "fasting",
      action: `Stage ${stage.stage}: ${stage.name}`,
      detail: stage.metabolic_signature,
      priority: "bonus",
    });
  }

  // ── pH Events ──
  if (inputs.ph_goal === "alkaline_dominant") {
    events.push({
      time: formatHour(eatStart),
      hour: eatStart + 0.1,
      pillar: "ph",
      action: "Alkaline-first meal opening",
      detail: "Start meals with alkaline foods: leafy greens, cucumber, avocado. Target PRAL < -5 mEq for first meal. Supports anti-inflammatory state.",
      priority: "essential",
    });
    events.push({
      time: formatHour(eatStart + 4),
      hour: eatStart + 4,
      pillar: "ph",
      action: "Balanced second meal",
      detail: "Include clean protein with alkaline vegetables. Target net meal PRAL near 0. Consider mineral-rich sides (spinach, sweet potato).",
      priority: "optimal",
    });
  } else if (inputs.ph_goal === "performance") {
    events.push({
      time: formatHour(eatStart + 1),
      hour: eatStart + 1,
      pillar: "ph",
      action: "Performance nutrition window",
      detail: "Higher protein meal acceptable (PRAL +5 to +10). Pair with alkaline vegetables to buffer acidity. Consider adding citrus or apple cider vinegar.",
      priority: "optimal",
    });
  } else {
    events.push({
      time: formatHour(eatStart + 2),
      hour: eatStart + 2,
      pillar: "ph",
      action: "pH-balanced meal",
      detail: "Aim for roughly equal portions of acid-forming protein and alkaline-forming produce. Target net PRAL near 0 mEq/day.",
      priority: "optimal",
    });
  }

  // Mineral check
  events.push({
    time: formatHour(eatEnd - 1),
    hour: eatEnd - 1,
    pillar: "ph",
    action: "Mineral balance check",
    detail: "Ensure adequate potassium (3500mg), magnesium (400mg), calcium (1000mg) from whole foods. Mineral-rich foods: spinach, almonds, sweet potato, banana.",
    priority: "bonus",
  });

  // ── Autophagy Events ──
  if (inputs.include_autophagy) {
    const fastHours = protocol?.fast_hours ?? 16;
    if (fastHours >= 16) {
      events.push({
        time: formatHour((fastStart + 16) % 24),
        hour: (fastStart + 16) % 24,
        pillar: "autophagy",
        action: "Autophagy induction window",
        detail: "~16h fasted: AMPK activated, mTOR suppressed. Cellular recycling machinery engaging. Avoid any caloric intake to maintain autophagic flux.",
        priority: "essential",
      });
    }

    events.push({
      time: formatHour(wakeHour + 0.5),
      hour: wakeHour + 0.5,
      pillar: "autophagy",
      action: "Autophagy support: black coffee or green tea",
      detail: "Polyphenols and caffeine activate AMPK pathway without breaking fast. Supports autophagic flux. No calories, no sweeteners.",
      priority: "optimal",
    });

    if (fastHours >= 24) {
      events.push({
        time: formatHour((fastStart + 24) % 24),
        hour: (fastStart + 24) % 24,
        pillar: "autophagy",
        action: "Deep autophagy checkpoint",
        detail: "24h+ fasted: robust autophagy with significant cellular debris clearance. IGF-1 declining. Growth hormone elevated.",
        priority: "bonus",
      });
    }
  }

  // Sort by hour
  events.sort((a, b) => a.hour - b.hour);

  // Coverage
  const pillarCoverage: Record<string, number> = {};
  for (const e of events) {
    pillarCoverage[e.pillar] = (pillarCoverage[e.pillar] ?? 0) + 1;
  }

  return {
    title: `${CHRONOTYPE_LABELS[inputs.chronotype]} × ${protocol?.name ?? "Custom"} Protocol`,
    summary: `Personalized 24-hour protocol integrating ${Object.keys(pillarCoverage).length} vitality pillars for your ${CHRONOTYPE_LABELS[inputs.chronotype].toLowerCase()} chronotype with ${
      protocol?.name ?? "custom"
    } fasting pattern and ${PH_GOAL_LABELS[inputs.ph_goal].split("(")[0].trim().toLowerCase()} pH strategy.`,
    events,
    phaseMap,
    fasting_window: { start: formatHour(fastStart), end: formatHour(eatStart) },
    eating_window: { start: formatHour(eatStart), end: formatHour(eatEnd) },
    pillar_coverage: pillarCoverage,
  };
}

// ─── Helpers ─────────────────────────────────────────────────────

function parseTime(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h + (m ?? 0) / 60;
}

function formatHour(h: number): string {
  const wrapped = ((h % 24) + 24) % 24;
  const hours = Math.floor(wrapped);
  const mins = Math.round((wrapped - hours) * 60);
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

function distributeEvents(start: number, end: number, count: number): number[] {
  const span = end > start ? end - start : (24 - start + end);
  const step = span / count;
  return Array.from({ length: count }, (_, i) => (start + step * i) % 24);
}

// ─── 24h Timeline Visualization ──────────────────────────────────

function TimelineView({ protocol }: { protocol: SynthesizedProtocol }) {
  return (
    <div className="relative">
      {/* Vertical timeline */}
      <div className="absolute left-[72px] top-0 bottom-0 w-px bg-slate-200" />

      <div className="space-y-0">
        {protocol.events.map((event, i) => {
          const colors = PILLAR_COLORS[event.pillar];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="relative flex gap-4 py-3 group"
            >
              {/* Time */}
              <div className="w-[60px] shrink-0 text-right">
                <span className="text-sm font-mono font-semibold text-slate-700">
                  {event.time}
                </span>
              </div>

              {/* Dot */}
              <div className="relative z-10 flex items-start pt-1">
                <div className={`h-3 w-3 rounded-full ${colors.dot} ring-2 ring-white shadow-sm`} />
              </div>

              {/* Content */}
              <div className={`flex-1 rounded-lg border px-4 py-3 ${colors.bg} ${colors.border} transition-shadow group-hover:shadow-md`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${colors.text}`}>
                    {PILLAR_LABELS[event.pillar]}
                  </span>
                  {event.priority === "essential" && (
                    <span className="text-[9px] font-semibold bg-slate-900 text-white px-1.5 py-0.5 rounded">
                      ESSENTIAL
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-slate-800">{event.action}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{event.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Coverage Chart ──────────────────────────────────────────────

function CoverageChart({ coverage }: { coverage: Record<string, number> }) {
  const total = Object.values(coverage).reduce((a, b) => a + b, 0);
  const pillars = ["water", "ph", "autophagy", "fasting", "circadian"];

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-700">Pillar Coverage</h3>
      <div className="space-y-1.5">
        {pillars.map((pillar) => {
          const count = coverage[pillar] ?? 0;
          const pct = total ? (count / total) * 100 : 0;
          const colors = PILLAR_COLORS[pillar];
          return (
            <div key={pillar} className="flex items-center gap-3 text-xs">
              <span className={`w-20 font-medium ${colors.text}`}>{PILLAR_LABELS[pillar]}</span>
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${colors.dot}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </div>
              <span className="w-8 text-right text-slate-500">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Protocol Summary ────────────────────────────────────────────

function ProtocolSummary({ protocol }: { protocol: SynthesizedProtocol }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-4">
        <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">Chronotype</div>
        <div className="text-lg font-bold text-indigo-900 mt-1">
          {protocol.phaseMap.chronotype.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        </div>
        <div className="text-xs text-indigo-600 mt-0.5">
          Social jetlag: {protocol.phaseMap.social_jetlag_hours.toFixed(1)}h
        </div>
      </div>
      <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
        <div className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Fasting Window</div>
        <div className="text-lg font-bold text-amber-900 mt-1">
          {protocol.fasting_window.start} – {protocol.eating_window.start}
        </div>
        <div className="text-xs text-amber-600 mt-0.5">
          Eating: {protocol.eating_window.start} – {protocol.eating_window.end}
        </div>
      </div>
      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
        <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Events</div>
        <div className="text-lg font-bold text-emerald-900 mt-1">
          {protocol.events.length} actions
        </div>
        <div className="text-xs text-emerald-600 mt-0.5">
          {protocol.events.filter((e) => e.priority === "essential").length} essential
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────

const CHRONOTYPES: Chronotype[] = ["early_bird", "intermediate", "night_owl", "extreme_night_owl"];

export default function SynthesizerPage() {
  const [inputs, setInputs] = useLocalStorage<SynthesizerInputs>("fnp:vitality-synth:inputs", {
    chronotype: "intermediate",
    fasting_protocol: "time-restricted-16-8",
    ph_goal: "balanced",
    hydration_target_liters: 3,
    include_autophagy: true,
  });

  const [generated, setGenerated] = useState(false);

  const protocol = useMemo(() => {
    if (!generated) return null;
    return synthesizeProtocol(inputs);
  }, [generated, inputs]);

  function handleGenerate() {
    setGenerated(true);
  }

  function handleReset() {
    setGenerated(false);
  }

  const railContent = !generated ? (
    <nav className="space-y-5">
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Steps
        </h3>
        <ul className="space-y-2">
          {["1. Chronotype", "2. Fasting Protocol", "3. pH Strategy", "4. Hydration & Autophagy"].map(
            (step) => (
              <li key={step} className="text-sm text-muted-foreground">{step}</li>
            ),
          )}
        </ul>
      </div>
      <div className="border-t pt-4 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Current Selections
        </h3>
        <dl className="space-y-2 text-xs">
          <div>
            <dt className="text-muted-foreground">Chronotype</dt>
            <dd className="font-medium text-foreground">{CHRONOTYPE_LABELS[inputs.chronotype]}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Fasting</dt>
            <dd className="font-medium text-foreground">
              {fastingProtocols.find((p) => p.slug === inputs.fasting_protocol)?.name ?? inputs.fasting_protocol}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">pH Goal</dt>
            <dd className="font-medium text-foreground">
              {PH_GOAL_LABELS[inputs.ph_goal].split("(")[0].trim()}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Hydration</dt>
            <dd className="font-medium text-foreground">{inputs.hydration_target_liters}L / day</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Autophagy</dt>
            <dd className="font-medium text-foreground">{inputs.include_autophagy ? "Enabled" : "Disabled"}</dd>
          </div>
        </dl>
      </div>
    </nav>
  ) : protocol ? (
    <nav className="space-y-5">
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Protocol Summary
        </h3>
        <dl className="space-y-2 text-xs">
          <div>
            <dt className="text-muted-foreground">Chronotype</dt>
            <dd className="font-medium text-foreground">
              {protocol.phaseMap.chronotype.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Fasting Window</dt>
            <dd className="font-medium text-foreground">
              {protocol.fasting_window.start} – {protocol.eating_window.start}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Eating Window</dt>
            <dd className="font-medium text-foreground">
              {protocol.eating_window.start} – {protocol.eating_window.end}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Events</dt>
            <dd className="font-medium text-foreground">
              {protocol.events.length} actions ({protocol.events.filter((e) => e.priority === "essential").length} essential)
            </dd>
          </div>
        </dl>
      </div>
      <div className="border-t pt-4">
        <CoverageChart coverage={protocol.pillar_coverage} />
      </div>
      <div className="border-t pt-4">
        <button
          onClick={handleReset}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
        >
          ← Modify Inputs
        </button>
      </div>
    </nav>
  ) : null;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Integration Synthesizer
          </h1>
          <p className="mt-2 text-slate-600 leading-relaxed max-w-2xl">
            Generate a personalized 24-hour protocol integrating all five vitality pillars —
            circadian rhythm, fasting, water, pH balance, and autophagy — tuned to your biology.
          </p>
        </div>

        <ContentRailLayout
          rail={railContent}
          railTitle={!generated ? "Configuration" : "Protocol Overview"}
          railDescription={!generated ? "Your current parameter selections." : "Summary and coverage of your generated protocol."}
          mobileTabLabel={!generated ? "Config" : "Overview"}
          railAriaLabel="Synthesizer navigation rail"
          railInnerClassName="md:top-20"
          contentClassName="space-y-6"
        >
          <AnimatePresence mode="wait">
            {!generated ? (
              <motion.div
                key="inputs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Chronotype */}
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-semibold text-slate-800 mb-1">1. Chronotype</h2>
                  <p className="text-sm text-slate-500 mb-4">
                    Select your circadian type. This determines your optimal sleep, eating, and activity windows.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                    {CHRONOTYPES.map((type) => (
                      <button
                        key={type}
                        onClick={() => setInputs((p) => ({ ...p, chronotype: type }))}
                        className={`rounded-lg border p-3 text-center text-xs transition ${
                          inputs.chronotype === type
                            ? "border-indigo-400 bg-indigo-50 text-indigo-800 font-semibold"
                            : "border-slate-200 hover:border-slate-300 text-slate-600"
                        }`}
                      >
                        {CHRONOTYPE_LABELS[type]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fasting Protocol */}
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-semibold text-slate-800 mb-1">2. Fasting Protocol</h2>
                  <p className="text-sm text-slate-500 mb-4">
                    Choose your fasting pattern. The synthesizer will align it with your circadian windows.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {fastingProtocols.map((p) => (
                      <button
                        key={p.slug}
                        onClick={() => setInputs((prev) => ({ ...prev, fasting_protocol: p.slug }))}
                        className={`rounded-lg border p-3 text-left text-xs transition ${
                          inputs.fasting_protocol === p.slug
                            ? "border-amber-400 bg-amber-50 text-amber-800 font-semibold"
                            : "border-slate-200 hover:border-slate-300 text-slate-600"
                        }`}
                      >
                        <div className="font-semibold">{p.name}</div>
                        <div className="mt-0.5 opacity-70">
                          {p.fast_hours ? `${p.fast_hours}h fast` : "Variable"}{" "}
                          {p.eating_window_hours ? `/ ${p.eating_window_hours}h eat` : ""}
                        </div>
                        <div className="mt-1 text-[10px] uppercase tracking-wide opacity-50">{p.experience_level}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* pH Goal */}
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-semibold text-slate-800 mb-1">3. pH Strategy</h2>
                  <p className="text-sm text-slate-500 mb-4">
                    Dietary acid-alkaline balance approach, based on the PRAL (Potential Renal Acid Load) model.
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {(Object.keys(PH_GOAL_LABELS) as Array<keyof typeof PH_GOAL_LABELS>).map((key) => (
                      <button
                        key={key}
                        onClick={() => setInputs((p) => ({ ...p, ph_goal: key as SynthesizerInputs["ph_goal"] }))}
                        className={`rounded-lg border p-3 text-left text-xs transition ${
                          inputs.ph_goal === key
                            ? "border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold"
                            : "border-slate-200 hover:border-slate-300 text-slate-600"
                        }`}
                      >
                        {PH_GOAL_LABELS[key]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hydration + Autophagy */}
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-semibold text-slate-800 mb-1">4. Hydration & Autophagy</h2>
                  <div className="grid gap-6 sm:grid-cols-2 mt-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 block mb-2">
                        Daily water target
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={1.5}
                          max={5}
                          step={0.5}
                          value={inputs.hydration_target_liters}
                          onChange={(e) =>
                            setInputs((p) => ({ ...p, hydration_target_liters: parseFloat(e.target.value) }))
                          }
                          className="flex-1 accent-sky-500"
                        />
                        <span className="text-sm font-semibold text-sky-700 w-12">{inputs.hydration_target_liters}L</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 block mb-2">
                        Include autophagy events
                      </label>
                      <button
                        onClick={() => setInputs((p) => ({ ...p, include_autophagy: !p.include_autophagy }))}
                        className={`rounded-lg border px-4 py-2 text-sm transition ${
                          inputs.include_autophagy
                            ? "border-purple-400 bg-purple-50 text-purple-800 font-semibold"
                            : "border-slate-200 text-slate-500"
                        }`}
                      >
                        {inputs.include_autophagy ? "✓ Autophagy Tracking On" : "Autophagy Tracking Off"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Generate */}
                <div className="flex justify-center">
                  <button
                    onClick={handleGenerate}
                    className="rounded-lg bg-navy-600 px-10 py-4 text-sm font-semibold text-white shadow-md hover:bg-navy-700 transition-colors"
                  >
                    Generate 24-Hour Protocol
                  </button>
                </div>
              </motion.div>
            ) : protocol ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Title */}
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{protocol.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{protocol.summary}</p>
                </div>

                {/* Summary Cards */}
                <ProtocolSummary protocol={protocol} />

                {/* Timeline */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Your 24-Hour Timeline</h3>
                  <TimelineView protocol={protocol} />
                </div>

                {/* Actions */}
                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleReset}
                    className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    ← Modify Inputs
                  </button>
                  <Link
                    href="/fasting-protocol"
                    className="rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-amber-600 transition"
                  >
                    Open Fasting Timer →
                  </Link>
                </div>

                {/* Disclaimer */}
                <p className="text-xs text-slate-400 text-center leading-relaxed max-w-lg mx-auto">
                  This synthesized protocol is for educational exploration only. Individual responses
                  vary. Consult a healthcare professional before making significant dietary or fasting changes.{" "}
                  <Link href="/disclaimer" className="underline hover:text-slate-600">Disclaimer →</Link>
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </ContentRailLayout>
      </div>
    </main>
  );
}
