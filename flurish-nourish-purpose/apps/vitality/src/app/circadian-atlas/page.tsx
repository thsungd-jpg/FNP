"use client";

import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Button, Breadcrumbs, Card, CardContent, Input, circadianIcons } from "@fnp/ui";
import { Zap, TrendingUp, Utensils, Microscope, Heart, Flame, Ban, Sunrise, Moon as MoonIcon, BarChart3, type LucideIcon } from "lucide-react";
import {
  generatePhaseMap,
  CHRONOTYPE_PRESETS,
  CHRONOTYPE_LABELS,
  type MCTQInput,
  type CircadianPhaseMap,
  type CircadianEvent,
} from "../../lib/circadian-engine";
import type { Chronotype } from "@fnp/types";

// ─── D3 Clock Component ─────────────────────────────────────────
function CircadianClock({ phaseMap }: { phaseMap: CircadianPhaseMap }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredEvent, setHoveredEvent] = useState<CircadianEvent | null>(null);
  const size = 480;
  const center = size / 2;
  const outerR = size / 2 - 30;
  const innerR = outerR - 80;

  const categoryColors: Record<string, string> = {
    hormonal: "#f59e0b",
    metabolic: "#10b981",
    neural: "#6366f1",
    digestive: "#f97316",
    behavioral: "#3b82f6",
  };

  function hourToAngle(hour: number): number {
    return ((hour / 24) * 360 - 90) * (Math.PI / 180);
  }

  function polarToCartesian(angle: number, r: number) {
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  }

  function describeArc(startHour: number, endHour: number, r: number, width: number): string {
    const startAngle = hourToAngle(startHour);
    let endAngle = hourToAngle(endHour);
    if (endHour < startHour) endAngle += 2 * Math.PI;

    const innerRad = r - width / 2;
    const outerRad = r + width / 2;
    const largeArc = (endAngle - startAngle) > Math.PI ? 1 : 0;

    const s1 = polarToCartesian(startAngle, outerRad);
    const e1 = polarToCartesian(endAngle, outerRad);
    const s2 = polarToCartesian(endAngle, innerRad);
    const e2 = polarToCartesian(startAngle, innerRad);

    return `M ${s1.x} ${s1.y} A ${outerRad} ${outerRad} 0 ${largeArc} 1 ${e1.x} ${e1.y} L ${s2.x} ${s2.y} A ${innerRad} ${innerRad} 0 ${largeArc} 0 ${e2.x} ${e2.y} Z`;
  }

  // Parse eating window hours
  const eatStart = parseFloat(phaseMap.optimal_eating_window_start.split(":")[0]) + parseFloat(phaseMap.optimal_eating_window_start.split(":")[1]) / 60;
  const eatEnd = parseFloat(phaseMap.optimal_eating_window_end.split(":")[0]) + parseFloat(phaseMap.optimal_eating_window_end.split(":")[1]) / 60;
  const sleepStart = parseFloat(phaseMap.deep_sleep_window_start.split(":")[0]) + parseFloat(phaseMap.deep_sleep_window_start.split(":")[1]) / 60;
  const sleepEnd = parseFloat(phaseMap.deep_sleep_window_end.split(":")[0]) + parseFloat(phaseMap.deep_sleep_window_end.split(":")[1]) / 60;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[480px] mx-auto"
      >
        {/* Background rings */}
        <circle cx={center} cy={center} r={outerR} fill="none" stroke="currentColor" strokeWidth={1} className="text-border" />
        <circle cx={center} cy={center} r={innerR} fill="none" stroke="currentColor" strokeWidth={1} className="text-border" />

        {/* Sleep arc */}
        <path
          d={describeArc(sleepStart, sleepEnd, (outerR + innerR) / 2, outerR - innerR - 4)}
          fill="#1e1b4b"
          opacity={0.15}
        />

        {/* Eating window arc */}
        <path
          d={describeArc(eatStart, eatEnd, (outerR + innerR) / 2, outerR - innerR - 4)}
          fill="#10b981"
          opacity={0.12}
        />

        {/* Fasting arc */}
        <path
          d={describeArc(eatEnd, eatStart, (outerR + innerR) / 2, outerR - innerR - 4)}
          fill="#f59e0b"
          opacity={0.08}
        />

        {/* Hour marks */}
        {Array.from({ length: 24 }, (_, i) => {
          const angle = hourToAngle(i);
          const outerP = polarToCartesian(angle, outerR + 4);
          const innerP = polarToCartesian(angle, outerR - (i % 6 === 0 ? 12 : 6));
          const labelP = polarToCartesian(angle, outerR + 18);
          return (
            <g key={i}>
              <line
                x1={innerP.x} y1={innerP.y}
                x2={outerP.x} y2={outerP.y}
                stroke="currentColor"
                strokeWidth={i % 6 === 0 ? 2 : 1}
                className="text-muted-foreground"
              />
              {i % 3 === 0 && (
                <text
                  x={labelP.x} y={labelP.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-muted-foreground text-[11px] font-medium"
                >
                  {`${String(i).padStart(2, "0")}:00`}
                </text>
              )}
            </g>
          );
        })}

        {/* Event markers */}
        {phaseMap.events.map((event, i) => {
          const angle = hourToAngle(event.hour_decimal);
          const markerR = (outerR + innerR) / 2;
          const p = polarToCartesian(angle, markerR);
          const isHovered = hoveredEvent?.label === event.label;

          return (
            <g
              key={i}
              onMouseEnter={() => setHoveredEvent(event)}
              onMouseLeave={() => setHoveredEvent(null)}
              className="cursor-pointer"
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={isHovered ? 10 : 7}
                fill={categoryColors[event.category] ?? "#6b7280"}
                stroke="white"
                strokeWidth={2}
                style={{ transition: "r 0.15s" }}
              />
              <text
                x={p.x}
                y={p.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[7px] fill-foreground pointer-events-none select-none font-mono"
              >
                {event.label.split(" ")[0]?.substring(0, 3)}
              </text>
            </g>
          );
        })}

        {/* Center label */}
        <text x={center} y={center - 10} textAnchor="middle" className="fill-foreground text-sm font-heading font-bold">
          {CHRONOTYPE_LABELS[phaseMap.chronotype]}
        </text>
        <text x={center} y={center + 10} textAnchor="middle" className="fill-muted-foreground text-[11px]">
          Social Jetlag: {phaseMap.social_jetlag_hours}h
        </text>

        {/* Legend */}
        <g transform={`translate(${size - 120}, ${size - 80})`}>
          <rect x={0} y={0} width={10} height={10} rx={2} fill="#10b981" opacity={0.4} />
          <text x={14} y={9} className="fill-muted-foreground text-[9px]">Eating</text>
          <rect x={0} y={14} width={10} height={10} rx={2} fill="#f59e0b" opacity={0.3} />
          <text x={14} y={23} className="fill-muted-foreground text-[9px]">Fasting</text>
          <rect x={0} y={28} width={10} height={10} rx={2} fill="#1e1b4b" opacity={0.4} />
          <text x={14} y={37} className="fill-muted-foreground text-[9px]">Sleep</text>
        </g>
      </svg>

      {/* Tooltip */}
      {hoveredEvent && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-card border rounded-lg shadow-lg p-3 text-sm max-w-xs z-10">
          <div className="flex items-center gap-2 mb-1">
            {(() => { const I = circadianIcons[hoveredEvent.icon] ?? Zap; return <I className="size-4" />; })()}
            <span className="font-medium">{hoveredEvent.label}</span>
            <span className="text-xs text-muted-foreground">{hoveredEvent.time}</span>
          </div>
          <p className="text-xs text-muted-foreground">{hoveredEvent.description}</p>
        </div>
      )}
    </div>
  );
}

// ─── Time Schedule Table ─────────────────────────────────────────
function ScheduleTable({ phaseMap }: { phaseMap: CircadianPhaseMap }) {
  const rows: { label: string; time: string; icon: LucideIcon; note: string }[] = [
    { label: "Cortisol Peak", time: phaseMap.cortisol_peak, icon: Zap, note: "Wait 60–90 min for caffeine" },
    { label: "Insulin Sensitivity Peak", time: phaseMap.insulin_sensitivity_peak, icon: TrendingUp, note: "Best time for carbohydrates" },
    { label: "Eating Window Opens", time: phaseMap.optimal_eating_window_start, icon: Utensils, note: "Front-load calories" },
    { label: "Digestive Enzyme Peak", time: phaseMap.digestive_enzyme_peak, icon: Microscope, note: "Largest meal ideal here" },
    { label: "Exercise Performance Peak", time: phaseMap.optimal_exercise_peak, icon: Heart, note: "Strength & coordination peak" },
    { label: "Body Temperature Peak", time: phaseMap.body_temp_peak, icon: Flame, note: "Maximum physical performance" },
    { label: "Eating Window Closes", time: phaseMap.optimal_eating_window_end, icon: Ban, note: "Begin fasting window" },
    { label: "Melatonin Onset (DLMO)", time: phaseMap.melatonin_onset, icon: Sunrise, note: "Reduce blue light exposure" },
    { label: "Sleep Window", time: phaseMap.deep_sleep_window_start, icon: MoonIcon, note: "Circadian sleep gate opens" },
    { label: "Growth Hormone Peak", time: phaseMap.growth_hormone_peak, icon: BarChart3, note: "First cycle of slow-wave sleep" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left">
            <th className="py-2 pr-4 font-medium text-muted-foreground">Event</th>
            <th className="py-2 pr-4 font-medium text-muted-foreground">Time</th>
            <th className="py-2 font-medium text-muted-foreground">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-border/50">
              <td className="py-2.5 pr-4">
                <span className="mr-2 inline-flex"><row.icon className="size-4" /></span>
                <span className="font-medium text-foreground">{row.label}</span>
              </td>
              <td className="py-2.5 pr-4 font-mono text-foreground">{row.time}</td>
              <td className="py-2.5 text-muted-foreground">{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────
export default function CircadianAtlasPage() {
  const [mode, setMode] = useState<"preset" | "custom">("preset");
  const [selectedChronotype, setSelectedChronotype] = useState<Chronotype>("intermediate");
  const [customInput, setCustomInput] = useState<MCTQInput>({
    work_sleep_onset: "23:00",
    work_wake_time: "07:00",
    free_sleep_onset: "23:30",
    free_wake_time: "08:00",
  });

  const input = mode === "preset" ? CHRONOTYPE_PRESETS[selectedChronotype] : customInput;
  const phaseMap = useMemo(() => generatePhaseMap(input), [input]);

  return (
    <main className="flex-1 pb-24">
      {/* Hero */}
      <section className="relative px-6 pt-12 pb-8">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Circadian Atlas" }]} className="mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Circadian Atlas
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A personalized 24-hour map of your physiological windows — from cortisol
            awakening peak to melatonin onset. Built from your chronotype using the
            Munich Chronotype Questionnaire methodology.
          </p>
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_480px] gap-12">
          {/* Left: Controls */}
          <div className="space-y-8">
            {/* Mode toggle */}
            <div className="flex gap-2">
              <Button
                variant={mode === "preset" ? "default" : "outline"}
                size="sm"
                onClick={() => setMode("preset")}
              >
                Preset Chronotype
              </Button>
              <Button
                variant={mode === "custom" ? "default" : "outline"}
                size="sm"
                onClick={() => setMode("custom")}
              >
                Custom Times
              </Button>
            </div>

            {/* Preset selector */}
            {mode === "preset" && (
              <Card>
                <CardContent className="p-5 space-y-4">
                  <h3 className="font-heading font-semibold">Select Your Chronotype</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(CHRONOTYPE_PRESETS) as Chronotype[]).map((ct) => (
                      <button
                        key={ct}
                        onClick={() => setSelectedChronotype(ct)}
                        className={`rounded-lg border p-3 text-left text-sm transition-colors ${
                          selectedChronotype === ct
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <span className="font-medium">{CHRONOTYPE_LABELS[ct]}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Sleep: {CHRONOTYPE_PRESETS[ct].free_sleep_onset} → {CHRONOTYPE_PRESETS[ct].free_wake_time}
                        </p>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Custom input */}
            {mode === "custom" && (
              <Card>
                <CardContent className="p-5 space-y-4">
                  <h3 className="font-heading font-semibold">Your Sleep Schedule</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Work — Sleep onset</label>
                      <Input
                        type="time"
                        value={customInput.work_sleep_onset}
                        onChange={(e) => setCustomInput({ ...customInput, work_sleep_onset: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Work — Wake time</label>
                      <Input
                        type="time"
                        value={customInput.work_wake_time}
                        onChange={(e) => setCustomInput({ ...customInput, work_wake_time: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Free — Sleep onset</label>
                      <Input
                        type="time"
                        value={customInput.free_sleep_onset}
                        onChange={(e) => setCustomInput({ ...customInput, free_sleep_onset: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Free — Wake time</label>
                      <Input
                        type="time"
                        value={customInput.free_wake_time}
                        onChange={(e) => setCustomInput({ ...customInput, free_wake_time: e.target.value })}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Result summary */}
            <motion.div
              key={phaseMap.chronotype + phaseMap.mid_sleep_free}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌅</span>
                    <div>
                      <h3 className="font-heading font-semibold">
                        {CHRONOTYPE_LABELS[phaseMap.chronotype]}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Mid-sleep (free days): {phaseMap.mid_sleep_free} · Social jetlag: {phaseMap.social_jetlag_hours}h
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-3">
                      <p className="text-xs text-emerald-600 font-medium mb-1">Eating Window</p>
                      <p className="font-mono font-medium text-foreground">
                        {phaseMap.optimal_eating_window_start} — {phaseMap.optimal_eating_window_end}
                      </p>
                    </div>
                    <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-3">
                      <p className="text-xs text-amber-600 font-medium mb-1">Fasting Window</p>
                      <p className="font-mono font-medium text-foreground">
                        {phaseMap.optimal_fasting_start} — {phaseMap.optimal_eating_window_start}
                      </p>
                    </div>
                    <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/30 p-3">
                      <p className="text-xs text-indigo-600 font-medium mb-1">Sleep Window</p>
                      <p className="font-mono font-medium text-foreground">
                        {phaseMap.deep_sleep_window_start} — {phaseMap.deep_sleep_window_end}
                      </p>
                    </div>
                    <div className="rounded-lg bg-rose-50 dark:bg-rose-950/30 p-3">
                      <p className="text-xs text-rose-600 font-medium mb-1">Exercise Peak</p>
                      <p className="font-mono font-medium text-foreground">
                        {phaseMap.optimal_exercise_peak}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Schedule table */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-heading font-semibold mb-4">Your 24-Hour Schedule</h3>
                <ScheduleTable phaseMap={phaseMap} />
              </CardContent>
            </Card>
          </div>

          {/* Right: D3 Clock */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <CircadianClock phaseMap={phaseMap} />

            {/* Category legend */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs">
              {[
                { cat: "hormonal", color: "#f59e0b", label: "Hormonal" },
                { cat: "metabolic", color: "#10b981", label: "Metabolic" },
                { cat: "neural", color: "#6366f1", label: "Neural" },
                { cat: "digestive", color: "#f97316", label: "Digestive" },
                { cat: "behavioral", color: "#3b82f6", label: "Behavioral" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
