"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

/**
 * Interactive figures for the series intro (The Unfinished Future).
 * Each one is a small illustration of a claim made in the prose:
 * countup stats with sources, the chain of influence with energy at its
 * center, centralized versus distributed routing, many heterogeneous
 * proactive stakeholders, and a sharing economy in circulation.
 */

type IntroFig = "stats" | "nexus" | "network" | "participant" | "equity"

function Figure({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-2xl border border-green-200 bg-white/80 p-5 dark:border-green-800/60 dark:bg-slate-950/60"
    >
      {children}
    </motion.div>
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
  { display: "$2.2T", label: "of this year's $3.4T in energy investment is going to low-emission energy. That includes renewables, grids, storage, nuclear, and efficiency (IEA)" },
]

function StatsFigure() {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">The world, twenty years on</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
            className="rounded-2xl border border-green-200 bg-white/80 p-4 dark:border-green-800/60 dark:bg-slate-950/60"
          >
            <p className="text-3xl font-bold text-green-700 dark:text-green-400">
              {s.n !== undefined ? <CountUp to={s.n} suffix={s.suffix} /> : s.display}
            </p>
            <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500">
        Source material from the WMO Global Annual-to-Decadal Climate Update (May 2026), IEA World Energy Investment 2026, and Tracking SDG 7 (2026).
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
              strokeDasharray="6 6"
              className={`transition-opacity duration-500 stroke-green-600 dark:stroke-green-400 ${
                on ? "animate-[flow-dash_1.6s_linear_infinite] opacity-[0.55]" : "opacity-0"
              }`}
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

/* ---------- figure: many heterogeneous proactive stakeholders ---------- */

interface Stakeholder {
  x: number
  y: number
  r: number
  label: string
  fill: string
}

const STAKEHOLDERS: Stakeholder[] = [
  { x: 48, y: 36, r: 12, label: "Solar farm", fill: "#f59e0b" },
  { x: 272, y: 36, r: 13, label: "Factory", fill: "#06b6d4" },
  { x: 48, y: 128, r: 11, label: "EV fleet", fill: "#8b5cf6" },
  { x: 272, y: 128, r: 12, label: "Water utility", fill: "#0ea5e9" },
  { x: 160, y: 148, r: 12, label: "Community", fill: "#f43f5e" },
]
const GRID = { x: 160, y: 82, r: 20 }
// peer to peer edges that only exist once every stakeholder is proactive
const P2P: [number, number][] = [
  [0, 1],
  [2, 4],
  [4, 3],
]

function ParticipantDemo() {
  const [proactive, setProactive] = useState(false)
  const reduce = useReducedMotion()
  const hubEdge = (s: Stakeholder) => {
    const dx = s.x - GRID.x
    const dy = s.y - GRID.y
    const len = Math.hypot(dx, dy)
    return {
      x1: GRID.x + (dx / len) * GRID.r,
      y1: GRID.y + (dy / len) * GRID.r,
      x2: s.x - (dx / len) * (s.r + 4),
      y2: s.y - (dy / len) * (s.r + 4),
    }
  }
  return (
    <Figure>
      <svg viewBox="0 0 320 180" className="h-auto w-full" role="img" aria-label="Consumer versus many heterogeneous proactive stakeholders">
        <defs>
          <marker id="arrow-em" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="#059669" />
          </marker>
          <marker id="arrow-am" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="#d97706" />
          </marker>
        </defs>

        {/* hub edges: one way from the grid, or flowing both ways */}
        {STAKEHOLDERS.map((s, i) => {
          const e = hubEdge(s)
          return (
            <line
              key={`hub-${i}`}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              strokeWidth={2.2}
              strokeDasharray="7 6"
              markerEnd="url(#arrow-em)"
              markerStart={proactive ? "url(#arrow-em)" : undefined}
              className={`stroke-emerald-600 transition-opacity duration-500 dark:stroke-emerald-400 ${
                proactive ? "animate-[flow-dash_1.3s_linear_infinite] opacity-90" : "opacity-[0.55]"
              }`}
            />
          )
        })}

        {/* peer to peer edges appear only in the proactive world */}
        {P2P.map(([a, b], i) => {
          const s1 = STAKEHOLDERS[a]
          const s2 = STAKEHOLDERS[b]
          return (
            <motion.line
              key={`p2p-${i}`}
              x1={s1.x}
              y1={s1.y}
              x2={s2.x}
              y2={s2.y}
              strokeWidth={2}
              strokeDasharray="4 5"
              markerStart="url(#arrow-am)"
              markerEnd="url(#arrow-am)"
              initial={false}
              animate={{ opacity: proactive ? 0.95 : 0 }}
              transition={{ duration: reduce ? 0 : 0.4, delay: proactive && !reduce ? 0.15 : 0 }}
              className="stroke-amber-600 dark:stroke-amber-400"
            />
          )
        })}

        {/* the grid */}
        <circle cx={GRID.x} cy={GRID.y} r={GRID.r} className="fill-emerald-600 dark:fill-emerald-500" />
        <text x={GRID.x} y={GRID.y + 3} textAnchor="middle" className="fill-white text-[9px] font-bold tracking-wide">
          GRID
        </text>

        {/* heterogeneous stakeholders: each a different shape of actor */}
        {STAKEHOLDERS.map((s, i) => (
          <motion.g
            key={s.label}
            initial={false}
            animate={{ opacity: proactive ? 1 : 0.45 }}
            transition={{ duration: reduce ? 0 : 0.4, delay: proactive && !reduce ? i * 0.07 : 0 }}
          >
            <circle
              cx={s.x}
              cy={s.y}
              r={s.r}
              className="transition-all duration-500"
              fill={proactive ? s.fill : "#94a3b8"}
            />
            <text
              x={s.x}
              y={s.y + s.r + 12}
              textAnchor="middle"
              className={`text-[9px] font-semibold transition-colors duration-500 ${
                proactive ? "fill-slate-700 dark:fill-slate-200" : "fill-slate-400 dark:fill-slate-500"
              }`}
            >
              {s.label}
            </text>
          </motion.g>
        ))}

        <text x={160} y={18} textAnchor="middle" className="fill-slate-500 text-[9px] dark:fill-slate-400">
          {proactive ? "power · flexibility · data, in every direction" : "power flows one way"}
        </text>
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!proactive} onClick={() => setProactive(false)}>Consumer</Pill>
        <Pill active={proactive} onClick={() => setProactive(true)}>Proactive stakeholders</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {proactive
          ? "Many heterogeneous proactive stakeholders trade power, flexibility, and data in every direction, peer to peer and with the grid. Each one helps run the system."
          : "Power flows one way. The stakeholders receive it and pay the bill."}
      </p>
    </Figure>
  )
}

/* ---------- figure: energy, the primary connecting point ---------- */

const NEXUSES: { name: string; label: string }[] = [
  { name: "Water", label: "Water" },
  { name: "Food", label: "Food" },
  { name: "Land use", label: "Land use" },
  { name: "Ecosystems", label: "Ecosystems" },
  { name: "Climate", label: "Climate" },
]
const RIPPLE: Record<string, string> = {
  Water: "Energy influences water.",
  Food: "Water influences food.",
  "Land use": "Food influences land use.",
  Ecosystems: "Land use influences ecosystems.",
  Climate: "Ecosystems influence climate, and climate influences nearly everything else.",
}
const HUB = { x: 150, y: 115 }
const outerPos = (i: number, r: number): [number, number] => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / NEXUSES.length
  return [HUB.x + r * Math.cos(a), HUB.y + r * Math.sin(a)]
}

function NexusDemo() {
  const [active, setActive] = useState<number | null>(null)
  const reduce = useReducedMotion()
  return (
    <Figure>
      <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="Energy at the center of the water, food, land use, ecosystems and climate nexuses">
        {/* ripple ring between the outer nexuses */}
        {NEXUSES.map((_, i) => {
          const [x1, y1] = outerPos(i, 78)
          const [x2, y2] = outerPos((i + 1) % NEXUSES.length, 78)
          const on = active !== null && active === i
          return (
            <line
              key={`ring-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={on ? 3.5 : 1.2}
              className={`transition-all duration-300 stroke-emerald-600 dark:stroke-emerald-400 ${
                on ? "opacity-90" : "opacity-30"
              }`}
            />
          )
        })}

        {/* spokes: every nexus settles in electrons */}
        {NEXUSES.map((n, i) => {
          const [x, y] = outerPos(i, 78)
          const dx = x - HUB.x
          const dy = y - HUB.y
          const len = Math.hypot(dx, dy)
          const on = active !== null && active === i
          return (
            <line
              key={`spoke-${i}`}
              x1={HUB.x + (dx / len) * 24}
              y1={HUB.y + (dy / len) * 24}
              x2={x - (dx / len) * 16}
              y2={y - (dy / len) * 16}
              strokeWidth={on ? 4 : 2.5}
              strokeDasharray="7 6"
              className={`transition-all duration-300 stroke-emerald-600 dark:stroke-emerald-400 ${
                on ? "animate-[flow-dash_1s_linear_infinite] opacity-95" : "animate-[flow-dash_1.8s_linear_infinite] opacity-60"
              }`}
            />
          )
        })}

        {/* the energy hub, breathing */}
        <circle
          cx={HUB.x}
          cy={HUB.y}
          r={31}
          className="fill-emerald-500 animate-[nexus-pulse_2.6s_ease-in-out_infinite]"
          style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
        />
        <circle cx={HUB.x} cy={HUB.y} r={22} className="fill-emerald-600 dark:fill-emerald-500" />
        <text x={HUB.x} y={HUB.y + 3} textAnchor="middle" className="fill-white text-[9.5px] font-bold">
          ENERGY
        </text>

        {/* outer nexuses, tappable */}
        {NEXUSES.map((n, i) => {
          const [x, y] = outerPos(i, 78)
          const [lx, ly] = outerPos(i, 103)
          const isActive = active === i
          const anchor = lx > HUB.x + 12 ? "start" : lx < HUB.x - 12 ? "end" : "middle"
          return (
            <g
              key={n.name}
              role="button"
              tabIndex={0}
              aria-label={n.name}
              aria-pressed={isActive}
              className="cursor-pointer outline-none"
              onClick={() => setActive(isActive ? null : i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setActive(isActive ? null : i)
                }
              }}
            >
              <circle
                cx={x}
                cy={y}
                r={isActive ? 16 : 13}
                className={`transition-all duration-300 ${
                  isActive
                    ? "fill-emerald-600 dark:fill-emerald-400"
                    : "fill-emerald-600/45 dark:fill-emerald-400/45"
                }`}
              />
              <text
                x={lx}
                y={ly + 4}
                textAnchor={anchor}
                className={`text-[11px] font-semibold transition-colors ${
                  isActive ? "fill-emerald-700 dark:fill-emerald-300" : "fill-slate-700 dark:fill-slate-200"
                }`}
              >
                {n.label}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {active === null ? (
          <>
            <b className="text-emerald-700 dark:text-emerald-400">Energy is the primary connecting point.</b> It
            enables and drives every other nexus, so every link in this chain is finally settled in electrons. Tap any
            node to follow the ripple.
          </>
        ) : (
          <>
            <b className="text-emerald-700 dark:text-emerald-400">{NEXUSES[active].label}.</b> {RIPPLE[NEXUSES[active].name]}{" "}
            Every step runs on electrons. Tap another node to keep following the chain.
          </>
        )}
      </p>
      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        Framing adapted from the World Economic Forum's energy nexus work.
      </p>
    </Figure>
  )
}

/* ---------- figure: a sharing economy versus hoarding ---------- */

const EQUITY_NODES = Array.from({ length: 8 }, (_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 8
  return { x: 150 + 44 * Math.cos(a), y: 62 + 44 * Math.sin(a) }
})

function EquityDemo() {
  const [shared, setShared] = useState(false)
  const reduce = useReducedMotion()
  const hoard = EQUITY_NODES[0]
  return (
    <Figure>
      <svg viewBox="0 0 300 124" className="h-auto w-full" role="img" aria-label="Benefits concentrated in one place versus circulating through a sharing economy">
        {!shared ? (
          <>
            {/* everything drains toward one node */}
            {EQUITY_NODES.slice(1).map((n, i) => {
              const dx = hoard.x - n.x
              const dy = hoard.y - n.y
              const len = Math.hypot(dx, dy)
              return (
                <line
                  key={i}
                  x1={n.x + (dx / len) * 9}
                  y1={n.y + (dy / len) * 9}
                  x2={hoard.x - (dx / len) * 17}
                  y2={hoard.y - (dy / len) * 17}
                  strokeWidth={1.8}
                  strokeDasharray="5 5"
                  className="animate-[flow-dash_1.4s_linear_infinite] stroke-slate-400 dark:stroke-slate-500"
                />
              )
            })}
            {EQUITY_NODES.map((n, i) => (
              <circle
                key={i}
                cx={n.x}
                cy={n.y}
                r={i === 0 ? 15 : 7}
                className={`transition-all duration-500 ${
                  i === 0 ? "fill-amber-500" : "fill-slate-400 dark:fill-slate-600"
                }`}
                opacity={i === 0 ? 1 : 0.35}
              />
            ))}
            {/* the pile, pulsing */}
            {[
              { dx: -6, dy: -3 },
              { dx: 5, dy: -4 },
              { dx: 0, dy: 5 },
            ].map((t, i) => (
              <circle
                key={`pile-${i}`}
                cx={hoard.x + t.dx}
                cy={hoard.y + t.dy}
                r={3.4}
                className="fill-white animate-[nexus-pulse_2.2s_ease-in-out_infinite]"
                style={{ transformOrigin: `${hoard.x + t.dx}px ${hoard.y + t.dy}px`, animationDelay: `${i * 0.4}s` }}
              />
            ))}
          </>
        ) : (
          <>
            {/* the ring of exchange */}
            {EQUITY_NODES.map((n, i) => {
              const next = EQUITY_NODES[(i + 1) % EQUITY_NODES.length]
              return (
                <line
                  key={i}
                  x1={n.x}
                  y1={n.y}
                  x2={next.x}
                  y2={next.y}
                  strokeWidth={2}
                  className="stroke-emerald-600/60 dark:stroke-emerald-400/60"
                />
              )
            })}
            {/* everyone lit, equal */}
            {EQUITY_NODES.map((n, i) => (
              <circle key={i} cx={n.x} cy={n.y} r={9} className="fill-emerald-600 dark:fill-emerald-400" />
            ))}
            {/* value in circulation */}
            <motion.g
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "150px 62px" }}
            >
              {[0, 1, 2, 3].map((k) => {
                const a = -Math.PI / 2 + (k * Math.PI) / 2
                return (
                  <circle
                    key={k}
                    cx={150 + 44 * Math.cos(a)}
                    cy={62 + 44 * Math.sin(a)}
                    r={4}
                    className="fill-amber-500"
                  />
                )
              })}
            </motion.g>
          </>
        )}
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!shared} onClick={() => setShared(false)}>Benefits concentrated</Pill>
        <Pill active={shared} onClick={() => setShared(true)}>Benefits shared</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {shared
          ? "A sharing economy keeps value in circulation. Everyone contributes and everyone draws, and nothing pools at the edge. Shared benefit is what keeps a system standing."
          : "Benefits pool in one place while the risks stay shared. Systems that concentrate benefits while distributing risks rarely remain stable."}{" "}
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
