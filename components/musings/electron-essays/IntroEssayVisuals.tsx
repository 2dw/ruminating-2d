"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"

/**
 * Interactive figures for the series intro (The Unfinished Future).
 * Each one is a small illustration of a claim made in the prose:
 * countup stats with sources, the chain of influence, centralized versus
 * distributed routing, consumer versus participant, and shared benefits.
 */

type IntroFig = "stats" | "nexus" | "network" | "participant" | "equity"

function Figure({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-green-200 bg-white/80 p-5 dark:border-green-800/60 dark:bg-slate-950/60">
      {children}
    </div>
  )
}

function Pill({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? "border-green-600 bg-green-600 text-white dark:border-green-400 dark:bg-green-400 dark:text-slate-900"
          : "border-green-600 text-green-700 hover:bg-green-50 dark:border-green-400 dark:text-green-300 dark:hover:bg-green-950/40"
      }`}
    >
      {children}
    </button>
  )
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    const start = performance.now()
    const duration = 1200
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, to])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

/* ---------- figure: the world, twenty years on ---------- */

const STATS: { n?: number; suffix?: string; display?: string; label: string }[] = [
  { n: 655, suffix: "M", label: "people still live without electricity, more than 560 million of them in Sub-Saharan Africa" },
  { n: 75, suffix: "%", label: "odds that the 2026–2030 average temperature exceeds 1.5°C (WMO)" },
  { display: "$2.2T", label: "of this year's $3.4T in energy investment is going to low-emission energy: renewables, grids, storage, nuclear, efficiency (IEA)" },
]

function StatsFigure() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">The world, twenty years on</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-green-200 bg-white/80 p-4 dark:border-green-800/60 dark:bg-slate-950/60"
          >
            <p className="text-3xl font-bold text-green-700 dark:text-green-400">
              {s.n !== undefined ? <CountUp to={s.n} suffix={s.suffix} /> : s.display}
            </p>
            <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500">
        Sources: WMO Global Annual-to-Decadal Climate Update (May 2026); IEA World Energy Investment 2026; Tracking SDG 7 (2026).
      </p>
    </div>
  )
}

/* ---------- figure: centralized versus distributed ---------- */

const N = 8
const C = N // id of the center node
const point = (i: number): [number, number] =>
  i === C ? [110, 110] : [110 + 80 * Math.cos((i * 2 * Math.PI) / N), 110 + 80 * Math.sin((i * 2 * Math.PI) / N)]

const centralEdges: [number, number][] = Array.from({ length: N }, (_, i) => [C, i])
const distributedEdges: [number, number][] = [
  ...Array.from({ length: N }, (_, i): [number, number] => [i, (i + 1) % N]),
  ...[0, 2, 4, 6].map((i): [number, number] => [i, (i + 3) % N]),
  [C, 0],
  [C, 4],
]

function NetworkFigure({ edges, knocked, label }: { edges: [number, number][]; knocked: boolean; label: string }) {
  const { live, lit } = useMemo(() => {
    const live = edges.filter(([a, b]) => !(knocked && (a === C || b === C)))
    const deg = new Map<number, number>()
    live.forEach(([a, b]) => {
      deg.set(a, (deg.get(a) ?? 0) + 1)
      deg.set(b, (deg.get(b) ?? 0) + 1)
    })
    const lit = (id: number) => !(knocked && id === C) && (deg.get(id) ?? 0) > 0
    return { live, lit }
  }, [edges, knocked])

  return (
    <div>
      <svg viewBox="0 0 220 220" className="h-auto w-full" role="img" aria-label={label}>
        {edges.map(([a, b], i) => {
          const [x1, y1] = point(a)
          const [x2, y2] = point(b)
          const on = live.includes(edges[i])
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={1.6}
              className="stroke-green-600 transition-opacity duration-500 dark:stroke-green-400"
              opacity={on ? 0.55 : 0}
            />
          )
        })}
        {Array.from({ length: N + 1 }, (_, id) => {
          const [cx, cy] = point(id)
          return (
            <circle
              key={id}
              cx={cx}
              cy={cy}
              r={id === C ? 14 : 9}
              className={`transition-all duration-500 ${
                lit(id) ? "fill-green-600 dark:fill-green-400" : "fill-slate-400 dark:fill-slate-600"
              }`}
              opacity={lit(id) ? 1 : 0.2}
            />
          )
        })}
      </svg>
      <p className="mt-1 text-center text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
    </div>
  )
}

function NetworkDemo() {
  const [knocked, setKnocked] = useState(false)
  return (
    <Figure>
      <div className="grid gap-4 sm:grid-cols-2">
        <NetworkFigure edges={centralEdges} knocked={knocked} label="Centralized" />
        <NetworkFigure edges={distributedEdges} knocked={knocked} label="Distributed" />
      </div>
      <div className="mt-4 flex justify-center">
        <Pill active={knocked} onClick={() => setKnocked((k) => !k)}>
          {knocked ? "Restore the center" : "Knock out the center"}
        </Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        One failure takes down a hub-and-spoke system. A web that coordinates locally routes around it.
      </p>
    </Figure>
  )
}

/* ---------- figure: consumer versus participant ---------- */

function ParticipantDemo() {
  const [participant, setParticipant] = useState(false)
  return (
    <Figure>
      <svg viewBox="0 0 300 130" className="h-auto w-full" role="img" aria-label="Consumer versus participant">
        <rect x={20} y={45} width={60} height={50} rx={6} className="fill-green-600 dark:fill-green-400" />
        <text x={50} y={115} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">Grid</text>
        <rect x={220} y={45} width={60} height={50} rx={6} className="fill-amber-500" />
        <text x={250} y={115} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">Home</text>
        <line x1={85} y1={60} x2={215} y2={60} strokeWidth={3} className="stroke-green-600 dark:stroke-green-400" />
        <text x={150} y={50} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">power &rarr;</text>
        {participant && (
          <>
            <line x1={215} y1={82} x2={85} y2={82} strokeWidth={3} className="stroke-green-600 dark:stroke-green-400" />
            <text x={150} y={100} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">&larr; power, flexibility, data</text>
            <circle cx={250} cy={22} r={11} className="fill-amber-500" />
          </>
        )}
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!participant} onClick={() => setParticipant(false)}>Consumer</Pill>
        <Pill active={participant} onClick={() => setParticipant(true)}>Participant</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {participant
          ? "Power, flexibility, and information flow both ways. The household helps run the system."
          : "Power flows one way. The household can only pay the bill."}
      </p>
    </Figure>
  )
}

/* ---------- figure: the chain of influence ---------- */

const CHAIN = ["Energy", "Water", "Food", "Land use", "Ecosystems", "Climate"]
const CHAIN_TEXT: Record<string, string> = {
  Energy: "Energy influences water.",
  Water: "Water influences food.",
  Food: "Food influences land use.",
  "Land use": "Land use influences ecosystems.",
  Ecosystems: "Ecosystems influence climate.",
  Climate: "Climate, in turn, influences nearly everything else.",
}
const ringPos = (i: number, r: number): [number, number] => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / CHAIN.length
  return [150 + r * Math.cos(a), 110 + r * Math.sin(a)]
}

function NexusDemo() {
  const [active, setActive] = useState(0)
  return (
    <Figure>
      <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="A chain of influence from energy to climate">
        {CHAIN.map((_, i) => {
          const [x1, y1] = ringPos(i, 70)
          const [x2, y2] = ringPos((i + 1) % CHAIN.length, 70)
          const on = active === i
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={on ? 4 : 1.6}
              opacity={on ? 0.95 : 0.4}
              className="stroke-green-600 transition-all duration-300 dark:stroke-green-400"
            />
          )
        })}
        {CHAIN.map((k, i) => {
          const [x, y] = ringPos(i, 70)
          const [lx, ly] = ringPos(i, 94)
          const c = Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / CHAIN.length)
          return (
            <g
              key={k}
              role="button"
              tabIndex={0}
              aria-label={k}
              className="cursor-pointer outline-none"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActive(i)
              }}
            >
              <circle
                cx={x}
                cy={y}
                r={16}
                className={`transition-opacity duration-300 ${
                  active === i ? "fill-green-600 dark:fill-green-400" : "fill-green-600/40 dark:fill-green-400/40"
                }`}
              />
              <text
                x={lx}
                y={ly + 4}
                textAnchor={c > 0.3 ? "start" : c < -0.3 ? "end" : "middle"}
                className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100"
              >
                {k}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        <b className="text-green-700 dark:text-green-400">{CHAIN[active]}.</b> {CHAIN_TEXT[CHAIN[active]]} Tap any node to follow the chain.
      </p>
    </Figure>
  )
}

/* ---------- figure: who shares in the benefits ---------- */

function EquityDemo() {
  const [shared, setShared] = useState(false)
  return (
    <Figure>
      <svg viewBox="0 0 300 90" className="h-auto w-full" role="img" aria-label="Households that share in a system's benefits">
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={i}
            cx={30 + (i % 6) * 48}
            cy={25 + Math.floor(i / 6) * 40}
            r={13}
            className={`transition-all duration-500 ${
              shared || i < 2 ? "fill-green-600 dark:fill-green-400" : "fill-slate-400 dark:fill-slate-600"
            }`}
            opacity={shared || i < 2 ? 1 : 0.25}
          />
        ))}
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!shared} onClick={() => setShared(false)}>Benefits concentrated</Pill>
        <Pill active={shared} onClick={() => setShared(true)}>Benefits shared</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {shared
          ? "Shared benefit is what keeps a system standing. Equity is a systems requirement."
          : "Systems that concentrate benefits while distributing risks rarely remain stable."}{" "}
        <span className="text-xs">(Illustration)</span>
      </p>
    </Figure>
  )
}

export function IntroFigure({ fig }: { fig: IntroFig }) {
  switch (fig) {
    case "stats":
      return <StatsFigure />
    case "nexus":
      return <NexusDemo />
    case "network":
      return <NetworkDemo />
    case "participant":
      return <ParticipantDemo />
    case "equity":
      return <EquityDemo />
  }
}
