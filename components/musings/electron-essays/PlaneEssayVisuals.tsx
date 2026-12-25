"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

/**
 * Two small illustrations for the second field note. Both are labeled as
 * illustrations: the numbers are simple toy models, not measurements.
 */

const PANEL =
  "rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-950/50"

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
        active
          ? "border-amber-600 bg-amber-600 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950"
          : "border-amber-500/60 text-amber-800 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
      }`}
    >
      {children}
    </button>
  )
}

/** Hidden costs turn a self-correcting loop into a runaway one. */
export function FeedbackDemo() {
  const [hidden, setHidden] = useState(25)
  const gain = 0.55 + 0.75 * (hidden / 100)
  const vals = Array.from({ length: 25 }, (_, t) => Math.min(Math.pow(gain, t), 5))
  const pts = vals.map((v, t) => `${10 + t * (280 / 24)},${110 - (v / 5) * 100}`).join(" ")
  const runaway = gain > 1
  return (
    <div className={PANEL}>
      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
        Interactive &bull; Feedback loop
      </p>
      <svg viewBox="0 0 300 120" className="mt-2 h-auto w-full" role="img" aria-label="Error over time in a feedback loop">
        <line x1={10} y1={90} x2={290} y2={90} strokeDasharray="4 4" className="stroke-slate-400 dark:stroke-slate-600" />
        <polyline
          points={pts}
          fill="none"
          strokeWidth={3}
          strokeLinejoin="round"
          className={`transition-[stroke] duration-300 ${
            runaway ? "stroke-amber-500" : "stroke-emerald-600 dark:stroke-emerald-400"
          }`}
        />
        <text x={14} y={86} className="fill-slate-500 text-[9px] dark:fill-slate-400">
          starting error
        </text>
      </svg>
      <label className="mt-3 block text-sm text-slate-600 dark:text-slate-300">
        <span>Share of costs pushed outside the ledger</span> <b>{hidden}%</b>
        <input
          type="range"
          min={0}
          max={100}
          value={hidden}
          onChange={(e) => setHidden(Number(e.target.value))}
          className="mt-2 w-full accent-amber-600"
        />
      </label>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {runaway
          ? "Past the tipping point, each correction arrives too weak and too late, and errors compound."
          : "While costs stay visible, the system pushes back and the error shrinks."}{" "}
        <span className="text-xs">(Illustration of a simple feedback loop.)</span>
      </p>
    </div>
  )
}

/** Forecast once versus re-plan every step, the idea behind model predictive control. */
export function ReplanDemo() {
  const [replan, setReplan] = useState(false)
  const { y, fixed, step, eFixed, eStep } = useMemo(() => {
    let s = 11
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
    const y = [0]
    for (let t = 1; t <= 30; t++) y.push(y[t - 1] + 0.3 + (rnd() - 0.5) * 1.8)
    const fixed = y.map((_, t) => 0.3 * t)
    const step = y.map((_, t) => (t === 0 ? 0 : y[t - 1] + 0.3))
    const mae = (f: number[]) => f.slice(1).reduce((a, v, i) => a + Math.abs(v - y[i + 1]), 0) / 30
    return { y, fixed, step, eFixed: mae(fixed), eStep: mae(step) }
  }, [])
  const lo = Math.min(...y, ...fixed) - 0.5
  const hi = Math.max(...y, ...fixed) + 0.5
  const X = (t: number) => 10 + t * (280 / 30)
  const Y = (v: number) => 110 - ((v - lo) / (hi - lo)) * 100
  return (
    <div className={PANEL}>
      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
        Interactive &bull; Forecast versus correction
      </p>
      <svg viewBox="0 0 300 120" className="mt-2 h-auto w-full" role="img" aria-label="Fixed forecast versus re-planning each step">
        <polyline
          points={y.map((v, t) => `${X(t)},${Y(v)}`).join(" ")}
          fill="none"
          strokeWidth={2.5}
          className="stroke-emerald-600 dark:stroke-emerald-400"
        />
        <AnimatePresence>
          {!replan && (
            <motion.polyline
              key="forecast"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              points={fixed.map((v, t) => `${X(t)},${Y(v)}`).join(" ")}
              fill="none"
              strokeWidth={2}
              strokeDasharray="5 4"
              className="stroke-amber-500"
            />
          )}
        </AnimatePresence>
        {replan &&
          step.map((v, t) =>
            t === 0 ? null : (
              <motion.circle
                key={t}
                cx={X(t)}
                cy={Y(v)}
                r={2.6}
                className="fill-amber-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: t * 0.02 }}
              />
            )
          )}
      </svg>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <Pill active={!replan} onClick={() => setReplan(false)}>
          Forecast once
        </Pill>
        <Pill active={replan} onClick={() => setReplan(true)}>
          Re-plan every step
        </Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        Average error with a single forecast is <b>{eFixed.toFixed(2)}</b>. With re-planning at every step it is{" "}
        <b>{eStep.toFixed(2)}</b>. Green is what actually happened.
        <span className="text-xs"> (Illustration with simulated data.)</span>
      </p>
    </div>
  )
}
