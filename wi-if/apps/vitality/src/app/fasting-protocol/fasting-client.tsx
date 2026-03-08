"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { calculateFastingStatus, STAGE_COLORS, SAFETY_COLORS, type FastingStatus } from "../../lib/fasting-engine";
import { fastingProtocols, fastingStages } from "../../data/fasting-protocols";

// ─── Timer ring ──────────────────────────────────────────────────
function TimerRing({ status }: { status: FastingStatus | null }) {
  const progress = status ? status.progress_in_stage : 0;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;

  const stageColor = status
    ? status.safety_level === "green"
      ? "#10b981"
      : status.safety_level === "yellow"
      ? "#f59e0b"
      : status.safety_level === "orange"
      ? "#f97316"
      : "#ef4444"
    : "#94a3b8";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="280" height="280" className="-rotate-90">
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="12"
        />
        <motion.circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke={stageColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {status ? (
          <>
            <div className="text-4xl font-bold text-slate-900 tabular-nums">
              {status.elapsed_display}
            </div>
            <div className="text-sm text-slate-500 mt-1">
              Stage {status.current_stage.stage}
            </div>
            <div className="text-xs font-medium mt-0.5" style={{ color: stageColor }}>
              {status.current_stage.name}
            </div>
          </>
        ) : (
          <>
            <div className="text-4xl font-bold text-slate-300">0h 0m</div>
            <div className="text-sm text-slate-400 mt-1">Ready</div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── BHB Gauge ───────────────────────────────────────────────────
function BHBGauge({ value }: { value: number }) {
  const maxBHB = 7;
  const pct = Math.min(100, (value / maxBHB) * 100);
  const label =
    value < 0.5 ? "Baseline" : value < 1.5 ? "Mild Ketosis" : value < 3 ? "Nutritional Ketosis" : value < 5 ? "Deep Ketosis" : "Therapeutic";

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-500">
        <span>BHB (β-hydroxybutyrate)</span>
        <span className="font-semibold text-slate-700">{value.toFixed(2)} mmol/L — {label}</span>
      </div>
      <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-400 via-emerald-400 to-orange-500"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}

// ─── Stage Timeline ──────────────────────────────────────────────
function StageTimeline({ currentStage }: { currentStage: number }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-700">Stage Progression</h3>
      <div className="space-y-1.5">
        {fastingStages.map((stage) => {
          const isActive = stage.stage === currentStage;
          const isPast = stage.stage < currentStage;

          return (
            <div
              key={stage.stage}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs transition ${
                isActive
                  ? STAGE_COLORS[stage.stage]
                  : isPast
                  ? "bg-slate-50 text-slate-500"
                  : "text-slate-400"
              }`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                isActive ? "bg-white/80 shadow-sm" : isPast ? "bg-slate-200" : "bg-slate-100"
              }`}>
                {isPast ? "✓" : stage.stage}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-medium">{stage.name}</span>
                <span className="ml-1.5 opacity-60">
                  {stage.hours_start}–{stage.hours_end ?? "∞"}h
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Protocol Selector ───────────────────────────────────────────
function ProtocolSelector({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (slug: string) => void;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-700">Choose a Protocol</h3>
      <div className="grid grid-cols-2 gap-2">
        {fastingProtocols.map((p) => (
          <button
            key={p.slug}
            onClick={() => onSelect(p.slug)}
            className={`rounded-lg border p-3 text-left text-xs transition ${
              selected === p.slug
                ? "border-navy-400 bg-navy-50 text-navy-800"
                : "border-slate-200 hover:border-slate-300 text-slate-600"
            }`}
          >
            <div className="font-semibold">{p.name}</div>
            <div className="mt-0.5 opacity-70">{p.eating_window_hours ?? "—"}h eat / {p.fast_hours ?? "—"}h fast</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────
export default function FastingProtocolPage() {
  const [fastStart, setFastStart] = useState<Date | null>(null);
  const [status, setStatus] = useState<FastingStatus | null>(null);
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    if (!fastStart) return;
    setStatus(calculateFastingStatus(fastStart));
  }, [fastStart]);

  useEffect(() => {
    if (fastStart) {
      tick();
      intervalRef.current = setInterval(tick, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fastStart, tick]);

  function startFast() {
    setFastStart(new Date());
    setStatus(null);
  }

  function endFast() {
    setFastStart(null);
    setStatus(null);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  const activeProt = selectedProtocol
    ? fastingProtocols.find((p) => p.slug === selectedProtocol)
    : null;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm text-navy-600 hover:text-navy-800 transition-colors mb-4 inline-block"
          >
            ← Home
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Fasting Protocol Builder
          </h1>
          <p className="mt-2 text-slate-600 leading-relaxed max-w-2xl">
            Track your fast in real time. Monitor metabolic stage, BHB levels, and safety
            status — powered by the 7-stage fasting model.
          </p>
        </div>

        {/* Timer + Controls */}
        <div className="mb-8 flex flex-col items-center">
          <TimerRing status={status} />

          <div className="mt-6 flex gap-3">
            {!fastStart ? (
              <button
                onClick={startFast}
                className="rounded-lg bg-navy-600 px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-navy-700 transition-colors"
              >
                Start Fast
              </button>
            ) : (
              <button
                onClick={endFast}
                className="rounded-lg bg-red-500 px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-red-600 transition-colors"
              >
                End Fast
              </button>
            )}
          </div>

          {activeProt && !fastStart && (
            <p className="mt-3 text-xs text-slate-500 text-center">
              Selected: <strong>{activeProt.name}</strong> — {activeProt.fast_hours ?? "—"}h fast / {activeProt.eating_window_hours ?? "—"}h eating window
            </p>
          )}
        </div>

        {/* Safety Banner */}
        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-6 rounded-lg border px-4 py-3 text-sm ${SAFETY_COLORS[status.safety_level]}`}
            >
              <strong className="uppercase text-xs tracking-wide">
                Safety: {status.safety_level}
              </strong>
              <p className="mt-0.5">{status.safety_message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BHB + Active Effects */}
        {status && (
          <div className="mb-8 space-y-4">
            <BHBGauge value={status.bhb_estimate} />

            {status.next_stage && (
              <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-600">
                Next stage: <strong>{status.next_stage.name}</strong> in ~{status.hours_to_next_stage}h
              </div>
            )}
          </div>
        )}

        {/* Two-column: Protocol Selector + Stage Timeline */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ProtocolSelector selected={selectedProtocol} onSelect={setSelectedProtocol} />
          <StageTimeline currentStage={status?.current_stage.stage ?? 0} />
        </div>

        {/* Active Effects Log */}
        {status && status.active_effects.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Active Metabolic Events</h3>
            <div className="flex flex-wrap gap-2">
              {status.active_effects.map((effect, i) => (
                <span
                  key={i}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  {effect}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Electrolyte guidance */}
        {status && (
          <div className="mt-8 rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-800">
            <strong>Electrolyte guidance:</strong> {status.current_stage.electrolyte_guidance}
          </div>
        )}

        {/* Disclaimer */}
        <p className="mt-10 text-xs text-slate-400 text-center leading-relaxed max-w-lg mx-auto">
          This tool is for educational purposes only. Extended fasting (&gt;24h) should be done under
          medical supervision. Always consult a healthcare professional before undertaking any
          fasting protocol.{" "}
          <Link href="/disclaimer" className="underline hover:text-slate-600">Read our disclaimer →</Link>
        </p>
      </div>
    </main>
  );
}
