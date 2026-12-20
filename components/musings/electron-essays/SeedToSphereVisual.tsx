"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Sprout, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

/**
 * Interactive network-growth visual for the Terrestrial Nexuses page.
 * Each node starts as a single idea, grows outward with support, discovers
 * overlaps between goals, closes the nexus, and widens into a sphere.
 */

interface Node {
  id: number
  x: number
  y: number
  ring: number
}

const NODES: Node[] = [
  { id: 0, x: 50, y: 50, ring: 0 },
  // Ring 1: first supported seeds
  { id: 1, x: 50, y: 26, ring: 1 },
  { id: 2, x: 71, y: 38, ring: 1 },
  { id: 3, x: 63, y: 66, ring: 1 },
  { id: 4, x: 37, y: 66, ring: 1 },
  { id: 5, x: 29, y: 38, ring: 1 },
  // Ring 2: overlaps interconnecting communities
  { id: 6, x: 50, y: 8, ring: 2 },
  { id: 7, x: 82, y: 18, ring: 2 },
  { id: 8, x: 92, y: 50, ring: 2 },
  { id: 9, x: 82, y: 82, ring: 2 },
  { id: 10, x: 50, y: 92, ring: 2 },
  { id: 11, x: 18, y: 82, ring: 2 },
  { id: 12, x: 8, y: 50, ring: 2 },
  { id: 13, x: 18, y: 18, ring: 2 },
  // Ring 3: the sphere, global network
  { id: 14, x: 66, y: 14, ring: 3 },
  { id: 15, x: 90, y: 32, ring: 3 },
  { id: 16, x: 90, y: 68, ring: 3 },
  { id: 17, x: 66, y: 86, ring: 3 },
  { id: 18, x: 34, y: 86, ring: 3 },
  { id: 19, x: 10, y: 68, ring: 3 },
  { id: 20, x: 10, y: 32, ring: 3 },
  { id: 21, x: 34, y: 14, ring: 3 },
]

interface Link {
  a: number
  b: number
  /** Earliest stage at which this link appears */
  stage: number
}

const LINKS: Link[] = [
  // Stage 1: seed pushed outward by mentorship, technology and financial resources
  { a: 0, b: 1, stage: 1 },
  { a: 0, b: 2, stage: 1 },
  { a: 0, b: 3, stage: 1 },
  { a: 0, b: 4, stage: 1 },
  { a: 0, b: 5, stage: 1 },
  // Stage 2: overlaps between goals interconnect the communities
  { a: 1, b: 6, stage: 2 },
  { a: 2, b: 7, stage: 2 },
  { a: 3, b: 9, stage: 2 },
  { a: 4, b: 11, stage: 2 },
  { a: 5, b: 13, stage: 2 },
  { a: 2, b: 8, stage: 2 },
  { a: 3, b: 10, stage: 2 },
  { a: 4, b: 10, stage: 2 },
  { a: 5, b: 12, stage: 2 },
  { a: 1, b: 12, stage: 2 },
  // Stage 3: the nexus closes, ring to ring and neighbour to neighbour
  { a: 6, b: 7, stage: 3 },
  { a: 7, b: 8, stage: 3 },
  { a: 8, b: 9, stage: 3 },
  { a: 9, b: 10, stage: 3 },
  { a: 10, b: 11, stage: 3 },
  { a: 11, b: 12, stage: 3 },
  { a: 12, b: 13, stage: 3 },
  { a: 13, b: 6, stage: 3 },
  { a: 1, b: 3, stage: 3 },
  { a: 3, b: 5, stage: 3 },
  { a: 5, b: 2, stage: 3 },
  { a: 2, b: 4, stage: 3 },
  { a: 4, b: 1, stage: 3 },
  // Stage 4: the sphere, the outermost ring ties the whole planet in
  { a: 6, b: 14, stage: 4 },
  { a: 7, b: 14, stage: 4 },
  { a: 7, b: 15, stage: 4 },
  { a: 8, b: 15, stage: 4 },
  { a: 8, b: 16, stage: 4 },
  { a: 9, b: 16, stage: 4 },
  { a: 9, b: 17, stage: 4 },
  { a: 10, b: 17, stage: 4 },
  { a: 10, b: 18, stage: 4 },
  { a: 11, b: 18, stage: 4 },
  { a: 11, b: 19, stage: 4 },
  { a: 12, b: 19, stage: 4 },
  { a: 12, b: 20, stage: 4 },
  { a: 13, b: 20, stage: 4 },
  { a: 13, b: 21, stage: 4 },
  { a: 6, b: 21, stage: 4 },
  { a: 14, b: 15, stage: 4 },
  { a: 15, b: 16, stage: 4 },
  { a: 16, b: 17, stage: 4 },
  { a: 17, b: 18, stage: 4 },
  { a: 18, b: 19, stage: 4 },
  { a: 19, b: 20, stage: 4 },
  { a: 20, b: 21, stage: 4 },
  { a: 21, b: 14, stage: 4 },
]

const STAGES = [
  { title: "Seed", caption: "Every network begins with a single idea, tied to a measurable environmental or social goal." },
  { title: "Supported", caption: "Mentorship, knowledge, and resources help the idea take root and branch outward, and leadership grows with it." },
  { title: "Overlaps", caption: "Shared goals reveal overlaps, and those overlaps link neighboring communities." },
  { title: "Nexus closes", caption: "Water, waste, food, and energy systems begin to reinforce one another, and the circular economy stops being a slogan." },
  { title: "Sphere", caption: "The web widens into a global community, invested in the planet as one interconnected whole." },
]

const THEMES = [
  { name: "Water", bg: "bg-sky-500" },
  { name: "Food", bg: "bg-amber-500" },
  { name: "Waste", bg: "bg-violet-500" },
  { name: "Energy", bg: "bg-emerald-500" },
]
const NODE_SIZE = ["h-5 w-5", "h-3.5 w-3.5", "h-3 w-3", "h-2.5 w-2.5"]

export function SeedToSphereVisual() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 3200)
    return () => clearInterval(id)
  }, [playing])

  // The outer ring only appears at the final stage, so it never floats unconnected.
  const ringVisible = (ring: number) => (ring === 3 ? stage >= 4 : stage >= ring)
  const visibleNodes = NODES.filter((n) => ringVisible(n.ring))
  const visibleLinks = LINKS.filter((l) => l.stage <= stage)
  const nodeById = (id: number) => NODES.find((n) => n.id === id)!
  const manual = (next: number) => {
    setPlaying(false)
    setStage(next)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="space-y-2 text-center">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          <Sprout className="h-3.5 w-3.5" />
          Interactive &bull; Seed to Sphere
        </span>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Step the network forward one stage at a time, or press play and watch it widen on its own.
        </p>
      </div>

      <div
        role="img"
        aria-label={`Network growth, stage ${stage + 1} of ${STAGES.length}: ${STAGES[stage].title}`}
        className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/60 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/40"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {visibleLinks.map((link, i) => {
            const a = nodeById(link.a)
            const b = nodeById(link.b)
            return (
              <motion.line
                key={`${link.a}-${link.b}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.55 }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.015 }}
                stroke="currentColor"
                strokeWidth={0.4}
                className="text-cyan-500 dark:text-cyan-400"
              />
            )
          })}
        </svg>

        {visibleNodes.map((n) => (
          <motion.div
            key={n.id}
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white dark:ring-slate-950 ${NODE_SIZE[n.ring]} ${
              n.ring === 0 ? "bg-emerald-500 shadow-lg shadow-emerald-500/40" : THEMES[n.id % 4].bg
            }`}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            title={n.ring === 0 ? "Seed idea" : THEMES[n.id % 4].name}
          />
        ))}

        {stage === 4 ? (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.6 }}
            className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-cyan-400/50"
          />
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => manual(Math.max(0, stage - 1))}
          disabled={stage === 0}
          aria-label="Previous stage"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-1 flex-wrap justify-center gap-1.5">
          {STAGES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => manual(i)}
              aria-pressed={i === stage}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
                i === stage
                  ? "bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950"
                  : i < stage
                    ? "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300"
                    : "bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => manual(Math.min(STAGES.length - 1, stage + 1))}
          disabled={stage === STAGES.length - 1}
          aria-label="Next stage"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white/70 p-4 text-center dark:border-slate-800 dark:bg-slate-950/50" aria-live="polite">
        <p className="font-serif text-sm font-bold text-slate-900 dark:text-white">
          {STAGES[stage].title}
          <span className="ml-2 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Stage {stage + 1} of {STAGES.length}
          </span>
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{STAGES[stage].caption}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {THEMES.map((t) => (
            <span key={t.name} className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${t.bg}`} />
              <span className="font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
