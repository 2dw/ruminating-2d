// FILE: app/professional/musings/electrons-connecting-mental-models/page.tsx  ->  NEW file (create this route)
"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ArrowLeft, Network } from "lucide-react"
import { SectionGate } from "@/components/section-gate"
import { NestedNexusDiagram } from "@/components/musings/electron-essays/NestedNexusDiagram"

/* ---------- small helpers ---------- */

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

function SectionTitle({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <p className="font-mono text-xs uppercase tracking-wider text-green-600/80 dark:text-green-400/70">{kicker}</p>
      <h2 className="mt-1 text-2xl font-serif font-bold text-slate-900 dark:text-white sm:text-3xl">{children}</h2>
    </div>
  )
}

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>
)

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

/* ---------- figure 1: centralized vs distributed ---------- */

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

/* ---------- figure 3: consumer vs participant ---------- */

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
        <text x={150} y={50} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">power →</text>
        {participant && (
          <>
            <line x1={215} y1={82} x2={85} y2={82} strokeWidth={3} className="stroke-green-600 dark:stroke-green-400" />
            <text x={150} y={100} textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">← power, flexibility, data</text>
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

/* ---------- figure 2: the chain of influence ---------- */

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

/* ---------- figure 4: who shares in the benefits ---------- */

function EquityDemo() {
  const [shared, setShared] = useState(false)
  return (
    <Figure>
      <svg viewBox="0 0 300 90" className="h-auto w-full" role="img" aria-label="Households that share in a system’s benefits">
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

/* ---------- the essay ---------- */

const STATS: { n?: number; suffix?: string; display?: string; label: string }[] = [
  { n: 655, suffix: "M", label: "people still live without electricity, more than 560 million of them in Sub-Saharan Africa" },
  { n: 75, suffix: "%", label: "odds that the 2026–2030 average temperature exceeds 1.5°C (WMO)" },
  { display: "$2.2T", label: "of this year’s $3.4T in energy investment is going to low-emission energy: renewables, grids, storage, nuclear, efficiency (IEA)" },
]

type Fig = "stats" | "nexus" | "network" | "participant" | "equity" | "grammar"
type Section = { kicker: string; title: string; paras: string[]; quote?: string; fig?: Fig | Fig[] }

const SECTIONS: Section[] = [
  {
    kicker: "Rereading",
    title: "What surprised me was how little had changed",
    fig: "stats",
    paras: [
      "Reading something written twenty years ago is usually an exercise in embarrassment. The arguments tend to feel unfinished, the confidence occasionally exceeds the available evidence, and entire passages reveal the unmistakable fingerprints of a younger mind still discovering both the world and its own place within it. What surprised me while revisiting these essays was not how much had changed, but how little. Certainly the world itself looks very different from the one in which these thoughts were first written. Climate change has moved from a future concern to a lived reality. Entire industries have emerged around technologies that once occupied only the margins of serious discussion. Artificial intelligence has altered our relationship with information, and geopolitical competition increasingly manifests through energy systems, critical resources, manufacturing, and control of digital infrastructure. Yet beneath those changes I found many of the same questions, often in surprisingly recognizable form. They appeared less refined, less informed by experience, and occasionally more impatient than I would write them today, but their underlying concerns remain unchanged. Most of the major decisions I have made throughout my life can ultimately be traced back to those early attempts to understand the relationship between human systems and the outcomes they produce.",
    ],
  },
  {
    kicker: "One inquiry",
    title: "Not many interests, but one question",
    quote: "Why do human societies so often produce outcomes that are inconsistent with their own aspirations?",
    paras: [
      "For a long time, I believed my primary interest was renewable energy. Later, I thought it was distributed energy systems, microgrids, optimization, forecasting, and the architecture of the future grid. Later still, my attention expanded toward resilience, resource equity, community infrastructure, ecological design, and the relationships between energy, water, food, waste, housing, transportation, and human well-being. Looking back, however, these no longer appear to be separate interests. They appear to be different approaches to the same inquiry. Why do human societies so often produce outcomes that are inconsistent with their own aspirations? We possess extraordinary capacities for innovation, cooperation, empathy, and adaptation. We repeatedly demonstrate an ability to solve problems that previous generations would have considered insurmountable. Yet we also seem remarkably adept at constructing systems that reward short-term behavior while undermining long-term well-being, concentrating benefits while distributing costs, and generating forms of fragility that become visible only after they have become deeply embedded. The contradiction has fascinated me for as long as I can remember, and the more I studied it the less convinced I became that any single discipline possessed an adequate explanation.",
      "Engineering could describe technical constraints but not always human behavior. Economics could describe incentives but often struggled to account for values that resist quantification. Ecology provided profound insight into interconnected systems yet could not fully explain the institutions human beings create. Politics, policy, and governance offered partial explanations while frequently overlooking deeper cultural assumptions. The challenge seemed to exist somewhere in the spaces between these disciplines. Increasingly, it appeared that many of the defining problems of our time were not failures of individual systems, but failures to understand the relationships between them.",
    ],
  },
  {
    kicker: "Systems",
    title: "The world is uninterested in our categories",
    fig: "nexus",
    paras: [
      "One of the defining characteristics of modern civilization is its tendency to partition reality into discrete categories. Energy becomes separate from transportation. Transportation becomes separate from housing. Housing becomes separate from public health. Public health becomes separate from ecology. Such boundaries are useful for administration, research, and expertise, yet they often obscure a more important truth: the world itself remains uninterested in our categories. Energy influences water. Water influences food. Food influences land use. Land use influences ecosystems. Ecosystems influence climate. Climate, in turn, influences nearly everything else. When viewed from this perspective, many of the challenges that dominate contemporary discourse cease to appear as independent problems competing for attention. They reveal themselves instead as symptoms of a civilization still learning how to operate within increasingly interconnected systems.",
    ],
  },
  {
    kicker: "Sustainability",
    title: "Sustainability is a question of relationships",
    paras: [
      "This realization has profoundly shaped the way I think about sustainability. Sustainability is often discussed as though it were an environmental objective, primarily concerned with emissions, efficiency, or resource consumption. While these concerns are unquestionably important, I have gradually come to view sustainability as something broader. At its core, sustainability is a question of relationships. It asks whether the systems upon which we depend can continue functioning without undermining the conditions necessary for their own existence. Viewed in this way, sustainability is no longer merely about energy, carbon, ecosystems, or technology. It becomes a question about whether human systems are capable of recognizing their dependence upon larger systems and behaving accordingly.",
    ],
  },
  {
    kicker: "Nature",
    title: "What natural systems teach about resilience",
    fig: ["network", "grammar"],
    paras: [
      "The more I pursued this inquiry, the more frequently I found myself returning to natural systems. Not because nature should be romanticized, nor because ecological systems provide direct templates for human institutions, but because nature offers perhaps the longest-running experiment in managing complexity ever conducted. Forests, coral reefs, watersheds, and mycelial networks all confront challenges involving resource allocation, information exchange, resilience, adaptation, and long-term survival. What repeatedly struck me was not their efficiency, but their capacity for resilience. They achieve stability without central control. They adapt without requiring comprehensive oversight. They distribute intelligence throughout the system rather than concentrating it at any single point. Local actors retain agency while simultaneously contributing to larger patterns of behavior. Diversity strengthens resilience. Redundancy becomes a source of strength rather than inefficiency. Relationships become as important as components.",
      "The lesson I drew from these observations was not that human societies should imitate nature literally. Rather, it was that resilience appears to emerge through participation. Systems become more adaptive when meaningful agency remains distributed among their participants. This principle resurfaced with surprising consistency in fields that initially appeared unrelated. Communities become more resilient when responsibility is broadly shared rather than narrowly concentrated. Organizations become more adaptive when information flows across boundaries rather than through rigid hierarchies. Infrastructure becomes more robust when local actors retain the capacity to respond to changing conditions without waiting for centralized direction. The pattern appeared so consistently that it eventually became impossible for me to ignore.",
      "Nature already proved this architecture hundreds of millions of years ago, on forest floors and across cell membranes. We were simply too egotistical to notice.",
      "Reality is also nested. Multi-worlds at wildly different scales mirror, complement and resonate with one another: mitochondria, microglia, neurons, synapses, nerves, neurochemicals and hormones form a decentralized signaling commons that runs on exactly the same topology as a mycelial network. Information, energy, vascular, lymphatic, immune and inflammatory systems braid through it, and it meets the outside world at sensory and biome interfaces that can be symbiotic, parasitic or toxic.",
      "Health at any of those scales is never static perfection. It is hormesis: bounded stress inside thermodynamic equilibrium, showing up as dynamic variability, with heart rate variability as the cleanest example we can measure. Communication at these scales is photonic and electromagnetic, waves and coupling and quantum effects, the same medium and the same arithmetic. Technology can either bridge these biological multi-worlds or break them, and the venn diagram of where they mirror, diverge and complement one another is drawn by our mental models. The circular economy already ships inside every cell: autophagy and mitophagy dismantle what is broken and feed it straight back into the energy pathway, a full circle with no externalized cost.",
    ],
  },
  {
    kicker: "Participation",
    title: "From consumers to participants",
    fig: "participant",
    paras: [
      "This realization ultimately led me toward distributed energy systems. What fascinated me was never the hardware itself. Solar panels, batteries, microgrids, and distributed control systems are undeniably important, but they were never the central idea. They represented something larger. They embodied a shift in the relationship between individuals and the systems that serve them. For much of modern history, people have interacted with essential systems primarily as consumers. Energy is consumed. Information is consumed. Resources are consumed. Participation in the operation of those systems is often minimal or entirely absent. Distributed energy resources suggested an alternative possibility. They transformed individuals, buildings, and communities from passive recipients into active participants. The significance of that transformation extends well beyond energy. It alters the distribution of agency itself.",
    ],
  },
  {
    kicker: "Equity",
    title: "Equity is a systems requirement",
    fig: "equity",
    paras: [
      "This perspective has also shaped my understanding of equity. Sustainability and equity are frequently discussed as separate concerns, as though one can be achieved independently of the other. My own experience has led me to the opposite conclusion. Systems that concentrate benefits while distributing risks rarely remain stable over extended periods of time. Likewise, systems that expand prosperity by degrading the ecological conditions upon which future prosperity depends ultimately undermine themselves. Equity is not simply a moral aspiration layered on top of technical progress. It is a systems requirement. The distribution of resources influences the distribution of opportunity, and the distribution of opportunity influences who is able to participate meaningfully in shaping the future. Resilience accessible only to the privileged is not resilience. Sustainability available only to affluent communities is not sustainability. A transition that leaves large portions of humanity behind cannot reasonably be described as successful.",
      "This is why I have never been particularly persuaded by attempts to separate environmental questions from social ones. The distinction often appears more administrative than real. Environmental degradation disproportionately affects those with the fewest resources to adapt. Access to energy influences access to economic opportunity. Infrastructure influences health outcomes. Educational opportunity shapes participation in civic and economic life. Again and again, seemingly separate challenges reveal themselves to be intertwined manifestations of larger patterns. The question is not merely how to optimize individual systems. The question is how to design systems whose success becomes inseparable from broader human flourishing.",
    ],
  },
  {
    kicker: "Idealism",
    title: "Idealism is not naivety",
    quote: "Naivety assumes that problems will somehow resolve themselves. Idealism begins from the recognition that current conditions are insufficient and asks whether alternatives might be possible.",
    paras: [
      "The older I become, the more frequently I encounter the accusation that such aspirations are idealistic. The observation is usually intended as both compliment and criticism. I have never found it particularly troubling because the distinction between idealism and naivety has always seemed important. Naivety assumes that problems will somehow resolve themselves. Idealism begins from the recognition that current conditions are insufficient and asks whether alternatives might be possible. Throughout history, many of the ideas we now consider self-evident once appeared impractical or unrealistic. Universal education, environmental protection, scientific inquiry, democratic participation, and renewable energy all spent considerable periods of time being dismissed as unattainable, economically irrational, or incompatible with prevailing assumptions. The more interesting question is not whether an idea is idealistic. The more important question is whether it remains attentive to evidence, willing to adapt, and capable of confronting reality without surrendering its aspirations.",
    ],
  },
  {
    kicker: "Human nature",
    title: "The alibi of human nature",
    paras: [
      "One argument I have never found persuasive is the tendency to invoke human nature as an explanation for human failure. The reasoning appears circular. If human beings are capable of imagining systems that are more just, resilient, compassionate, and sustainable than those presently in existence, then the capacity to imagine such possibilities must itself be part of human nature. We possess an unusual ability to evaluate ourselves against standards we have not yet achieved. We can imagine futures that differ from the present, recognize shortcomings in existing arrangements, and modify our behavior accordingly. This recursive capacity for self-assessment may be one of the defining characteristics of our species. It is also the foundation upon which every meaningful form of progress rests. Humanity's greatest achievements have rarely emerged from contentment with existing circumstances. They have emerged from dissatisfaction paired with imagination.",
    ],
  },
  {
    kicker: "North star",
    title: "The future remains unfinished",
    quote: "The destination has always been a civilization capable of stewarding its resources, technologies, ecosystems, and communities with sufficient wisdom to leave the world better than it was found.",
    paras: [
      "For this reason, I remain optimistic despite many of the challenges confronting our world. Not optimistic in the sense that positive outcomes are inevitable. History offers little support for such complacency. Rather, optimistic because the future remains unfinished. The systems we inhabit today are not permanent features of reality. They are expressions of human choices, accumulated over time and embedded within institutions, technologies, infrastructures, and cultural norms. As products of human choice, they remain subject to revision. Whether they will be revised wisely remains uncertain. Yet the capacity exists.",
      "That possibility has always been my north star. The destination was never renewable energy itself. It was never any particular technology, institution, or policy framework. The destination has always been a civilization capable of stewarding its resources, technologies, ecosystems, and communities with sufficient wisdom to leave the world better than it was found. I continue to believe such a future is possible, not because progress is guaranteed, but because human beings retain the capacity to participate consciously in its creation. The question, as it has always been, is whether we choose to exercise that capacity.",
    ],
  },
]

const QUOTE = "border-l-4 border-amber-500 pl-5 text-xl leading-snug text-slate-800 dark:text-slate-100"

function Figures({ fig }: { fig: Fig }) {
  switch (fig) {
    case "stats":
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
    case "nexus":
      return <NexusDemo />
    case "network":
      return <NetworkDemo />
    case "participant":
      return <ParticipantDemo />
    case "equity":
      return <EquityDemo />
    case "grammar":
      return (
        <Figure>
          <NestedNexusDiagram />
        </Figure>
      )
  }
}

/* ======================================================================
   Essay II: Building the Plane as It Flies
   ====================================================================== */

type PlaneSection = { kicker: string; title: string; paras: string[]; quote?: string; fig?: "feedback" | "replan" | "principles" }

const PRINCIPLES: { t: string; b: string }[] = [
  { t: "Transparency", b: "Everyone aboard should be able to read the instruments. People cannot correct systems that hide their costs and risks." },
  { t: "Aligned incentives", b: "Those who steer should share the consequences of where the machine goes. When benefits stay private and costs become public, the loop amplifies instead of correcting." },
  { t: "Short feedback loops", b: "The closer a decision is to the consequences it produces, the faster the system learns. This is the deepest argument for distributed, participatory design." },
  { t: "Redundancy and diversity", b: "What looks inefficient in calm weather is what keeps the aircraft flying in a storm." },
  { t: "Humility by design", b: "Build in uncertainty, stress-test for tail events, and assume some part of every model is wrong." },
  { t: "Cooperation", b: "The one inexhaustible source we have is shared by all of us. Tapping it is a collective act." },
]

const PLANE: PlaneSection[] = [
  {
    kicker: "The economy",
    title: "The machine we are all inside",
    quote:
      "Strip the vocabulary off biology, electrical engineering, computer science and economics and the same structure falls out: intertwined nexuses of cooperative and competitive agents in decentralized, distributed, transactive electron markets.",
    paras: [
      "We have built a machine called the economy, and our survival depends on keeping it moving in the right direction. It runs on an astonishing array of mechanisms that convert potential energy into kinetic energy: capital becomes factories, savings become homes, knowledge becomes medicine, and sunlight becomes food. When it works, it feeds billions of people. When it fails, it fails everyone.",
      "What strikes me is how many of us treat this machine as something we watch rather than something we operate from within. A great deal of ingenuity now goes into betting on its inefficiencies: futures, swaps, trends, carry, options, derivatives, CDOs and CLOs, delta, beta, alpha, factors, calls, puts, vol and VIX, bonds and equity, private and public credit, commodities and real estate, and multi-manager pods. Much of this is genuinely useful. Markets discover prices, and hedging spreads risk. But it is easy to forget that the people placing the bets are part of the machine they are betting on. There is no seat outside it. The observer is inside the system, every observer is a participant, and every participant is, in some measure, a market maker.",
      "When enough of us profit from the machine's weaknesses without asking whether it still moves in the direction we need, it will drift. We are not passengers on this plane. Collectively, we are building it while it flies.",
    ],
  },
  {
    kicker: "Energy",
    title: "One planet, one inexhaustible source",
    paras: [
      "In the end, we are all trading the same electrons. Every economic activity, whether growing, building, moving, or computing, is paid for in energy, and the second law of thermodynamics governs every transaction: energy can be spent but never fully recovered, and some of its useful work is always lost to heat. On a planet with finite materials and finite room, much of what we do plays out as a zero-sum game. What you consume, I cannot.",
      "But there is one exception, and it lies entirely outside our planetary boundaries. The sun delivers more energy to Earth in a single hour than humanity uses in a year. It is the one truly abundant input to the system, and we have barely begun to harness it. Whether our local and global systems operate in circles, with no cost pushed onto someone else, determines whether that abundance is shared or squandered. Circular systems are resource-equitable and energetically sustainable. Linear systems that externalize their costs grow chaotic and self-destructive for every stakeholder in them.",
      "The game stops being zero-sum the moment we stop fighting over what we have already extracted and start cooperating to harness what arrives for free. That is not a slogan about solar panels. It is a statement about where cooperation pays.",
    ],
  },
  {
    kicker: "Externalities",
    title: "The cost we pushed outside the ledger",
    quote: "If the model is not understood, the model externalizes climate justice and robs the planet.",
    fig: "feedback",
    paras: [
      "Every ledger has a boundary, and whatever falls outside it is treated as free: a stable climate, healthy soil, clean water, social trust, the long-term health of a community. These are called externalities, a polite word for costs that someone else, or a later generation, will pay.",
      "Between the layers we trade through symbiotic proxies: money, social contagion, chemical gradients, biological signals, physical potentials. Every one of them is a claim check on energy and trust. The moment a proxy detaches from the electrons and the living system underneath it, the debt does not vanish. It gets externalized onto frontline communities, future generations and the biosphere itself, and we have the nerve to call that invoice growth.",
      "Pushing a cost outside the ledger does not erase it. It relocates the cost, and the cost often compounds. Worse, it mutes the very signals that would have told the system to correct itself. A stabilizing feedback loop, one that pushes back when we go too far, can quietly become an amplifying one, where each step accelerates the next. Climate scientists call the thresholds where this happens tipping points.",
      "Picture a Rube Goldberg machine of planetary size, in which every component depends on every other in nonlinear ways and efficiency emerges only through trial and error, while the safety brake wears thin from misuse. Whoever is steering, whether institutions, markets, or governments, demands more of its assets than they can deliver. People, ecosystems, and resources have limits. When demand exceeds supply, the machine does not slow gracefully. It fails abruptly, and it fails together.",
    ],
  },
  {
    kicker: "Emergence",
    title: "Hidden forces",
    paras: [
      "Much of what governs a system cannot be seen from inside it. Physicists inferred dark matter and dark energy not by seeing them, but by observing effects that visible matter alone could not explain. Climate scientists track carbon cycles and tipping points whose thresholds we often recognize only after crossing them. Biologists discovered that mitochondria, once independent organisms, are now inseparable from our cells, and that phages and microbiomes shape our health in ways we are only beginning to map.",
      "The social world works the same way. Consciousness, empathy, compassion, and altruism, along with the chemistry that supports them, bind communities together, yet almost none of it appears on any dashboard. In economics, we have built elaborate abstractions, such as alphas, betas, and factors, that often detach from the behavior of the interconnected, decentralized agents who generate them. Money itself is a shared story that replaced faith and gold as the thing we trust. Like every story, it holds only as long as we keep it honest.",
      "What lives in these hidden places has a name: emergence. The whole behaves in ways no one can predict from the parts, and no single part, however powerful, can control it.",
      "I believe we have damaged these systems by politicking on our worst traits. Tribalism, fear, and certainty, from every direction, crowd out curiosity, critical thinking, scientific debate, and the love of knowledge. Social connection, the very thing that lets us notice hidden forces together, is among the first casualties.",
    ],
  },
  {
    kicker: "Humility",
    title: "All models are wrong",
    fig: "replan",
    paras: [
      "The statistician George Box put it plainly: all models are wrong, but some are useful. I would add a corollary: world experts are experts of the world that was. Their models are fitted to the past, and the world they describe has since changed, in part because of those very models.",
      "Our age suffers from hubris, in nearly every field, about how much we claim to understand and explain. It would be laughable if the stakes were not so high. We are drawn to the story of the powerful operator at the controls, the handful of figureheads we credit or blame for the course of history. Yet they are better understood as symptoms of the system than as its masters. They, too, are products of networks we have layered on top of other networks, social and technological, and refused to see as one interconnected whole.",
      "I am sure I have offended experts in almost every field with these words. If you are still reading, I owe you clarity. I do not claim to know more than you, or anyone else, about the foundations we have built. I am asking only for a little humility, and for uncertainty to be built in, so that we anticipate the stochastic and sometimes chaotic nature of emergence. Overconfidence, anchoring, and the stories we tell to protect our certainty are intrinsic to how human minds work. If our systems fail to account for them, they will be our undoing.",
      "My own field offers a humble template. In model predictive control, which I spent years applying to energy systems, you assume from the start that your model is wrong and your forecasts are imperfect. You plan over a horizon, execute only the first step, observe what actually happens, and plan again. Accurate predictions are not required. Correction is. A system does not need to be all-knowing. It needs to be self-correcting.",
    ],
  },
  {
    kicker: "In flight",
    title: "Building the plane as it flies",
    fig: "principles",
    paras: [
      "We cannot land the plane, redesign it, and take off again. We are building it in flight, and everyone is a passenger. Certain principles therefore stop being optional.",
    ],
  },
]

/* ---------- figure: hidden costs turn feedback into amplification ---------- */

function FeedbackDemo() {
  const [h, setH] = useState(25)
  const g = 0.55 + 0.75 * (h / 100)
  const vals = Array.from({ length: 25 }, (_, t) => Math.min(Math.pow(g, t), 5))
  const pts = vals.map((v, t) => `${10 + t * (280 / 24)},${110 - (v / 5) * 100}`).join(" ")
  const runaway = g > 1
  return (
    <Figure>
      <svg viewBox="0 0 300 120" className="h-auto w-full" role="img" aria-label="Error over time under stabilizing or amplifying feedback">
        <line x1={10} y1={90} x2={290} y2={90} strokeDasharray="4 4" className="stroke-slate-400 dark:stroke-slate-600" />
        <polyline
          points={pts}
          fill="none"
          strokeWidth={3}
          className={runaway ? "stroke-amber-500" : "stroke-green-600 dark:stroke-green-400"}
        />
        <text x={14} y={86} className="fill-slate-500 text-[9px] dark:fill-slate-400">starting error</text>
      </svg>
      <label className="mt-3 block text-sm text-slate-600 dark:text-slate-300">
        Share of costs pushed outside the ledger: <b>{h}%</b>
        <input
          type="range"
          min={0}
          max={100}
          value={h}
          onChange={(e) => setH(Number(e.target.value))}
          className="mt-2 w-full accent-green-600"
        />
      </label>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {runaway
          ? "Past the tipping point, each correction arrives too weak and too late. Errors compound."
          : "While costs stay visible, the system pushes back and the error shrinks. Illustration of a simple feedback loop."}
      </p>
    </Figure>
  )
}

/* ---------- figure: forecast once vs. re-plan every step ---------- */

function ReplanDemo() {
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
    <Figure>
      <svg viewBox="0 0 300 120" className="h-auto w-full" role="img" aria-label="Fixed forecast versus re-planning each step">
        <polyline points={y.map((v, t) => `${X(t)},${Y(v)}`).join(" ")} fill="none" strokeWidth={2.5} className="stroke-green-600 dark:stroke-green-400" />
        {!replan && (
          <polyline points={fixed.map((v, t) => `${X(t)},${Y(v)}`).join(" ")} fill="none" strokeWidth={2} strokeDasharray="5 4" className="stroke-amber-500" />
        )}
        {replan &&
          step.map((v, t) => (t === 0 ? null : <circle key={t} cx={X(t)} cy={Y(v)} r={2.6} className="fill-amber-500" />))}
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!replan} onClick={() => setReplan(false)}>Forecast once</Pill>
        <Pill active={replan} onClick={() => setReplan(true)}>Re-plan every step</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        Average error, forecast once: <b>{eFixed.toFixed(2)}</b> · re-planning each step: <b>{eStep.toFixed(2)}</b>. Green is what actually happened. Illustration of the idea behind model predictive control.
      </p>
    </Figure>
  )
}

function PlaneFigure({ fig }: { fig: NonNullable<PlaneSection["fig"]> }) {
  if (fig === "feedback") return <FeedbackDemo />
  if (fig === "replan") return <ReplanDemo />
  return (
    <div className="space-y-3">
      {PRINCIPLES.map((p, i) => (
        <details
          key={p.t}
          open={i === 0}
          className="rounded-xl border border-green-200 bg-white/80 px-4 py-3 dark:border-green-800/60 dark:bg-slate-950/60"
        >
          <summary className="cursor-pointer font-semibold text-green-700 dark:text-green-400">{p.t}</summary>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.b}</p>
        </details>
      ))}
      <p className="pt-2 text-lg leading-relaxed text-slate-700 dark:text-slate-200">
        Accountability is the difference between a system that earns trust and one that merely appears trustworthy. The machine will keep moving whether or not we choose a direction. The question is whether we will choose one together, with our eyes open and enough humility to keep correcting course.
      </p>
    </div>
  )
}

function PlaneEssay() {
  return (
    <div className="space-y-14">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-green-600/80 dark:text-green-400/70">Essay II · about a 10-minute read</p>
        <h2 className="mt-1 text-3xl font-serif font-bold text-slate-900 dark:text-white sm:text-4xl">Building the Plane as It Flies</h2>
        <p className="mt-2 text-lg italic text-slate-600 dark:text-slate-300">On humility, hidden forces, and the machine we are all inside</p>
      </div>
      {PLANE.map((s) => (
        <Reveal key={s.title} className="space-y-5">
          <SectionTitle kicker={s.kicker}>{s.title}</SectionTitle>
          {s.paras.map((t, i) => (
            <P key={i}>{t}</P>
          ))}
          {s.quote && <blockquote className={QUOTE}>{s.quote}</blockquote>}
          {s.fig && <PlaneFigure fig={s.fig} />}
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Essay I wrapper (existing content) ---------- */

function UnfinishedFutureEssay() {
  return (
    <div className="space-y-14">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-green-600/80 dark:text-green-400/70">Essay I · about a 15-minute read</p>
        <h2 className="mt-1 text-3xl font-serif font-bold text-slate-900 dark:text-white sm:text-4xl">The Unfinished Future</h2>
        <p className="mt-2 text-lg italic text-slate-600 dark:text-slate-300">On systems, relationships, and the questions that stay with us</p>
      </div>
      {SECTIONS.map((s) => (
        <Reveal key={s.title} className="space-y-5">
          <SectionTitle kicker={s.kicker}>{s.title}</SectionTitle>
          {s.paras.map((t, i) => (
            <P key={i}>{t}</P>
          ))}
          {s.quote && <blockquote className={QUOTE}>{s.quote}</blockquote>}
          {s.fig &&
            (Array.isArray(s.fig) ? (
              s.fig.map((f) => <Figures key={f} fig={f} />)
            ) : (
              <Figures fig={s.fig} />
            ))}
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- child page 1 ---------- */

export default function ElectronsConnectingMentalModelsPage() {
  const [essay, setEssay] = useState<"future" | "plane">("future")

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#plane") setEssay("plane")
  }, [])

  const pick = (e: "future" | "plane") => {
    setEssay(e)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <SectionGate path="/professional/musings">
      <div className="min-h-screen bg-[#f8fcff] pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white">
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="space-y-12">
            <div className="flex items-start gap-4">
              <Link
                href="/professional/musings#deep-dives"
                className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-green-700 hover:bg-green-50 dark:text-green-300 dark:hover:bg-green-950/40"
                aria-label="Back to Seeding Networks"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200">
                <Network className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-green-300 bg-green-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-green-700 dark:border-green-700/60 dark:bg-green-950/40 dark:text-green-300">Deep dives</span>
                  <span className="rounded-md border border-slate-300 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">Interactive essays</span>
                </div>
                <h1 className="mt-2 text-3xl font-serif font-bold text-slate-900 dark:text-white sm:text-4xl">
                  Electrons Connecting Mental Models
                </h1>
                <p className="mt-2 text-base italic text-slate-600 dark:text-slate-300">
                  Two essays on systems, hidden forces, and the humility to keep correcting course.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Choose an essay">
              <Pill active={essay === "future"} onClick={() => pick("future")}>I · The Unfinished Future</Pill>
              <Pill active={essay === "plane"} onClick={() => pick("plane")}>II · Building the Plane as It Flies</Pill>
            </div>

            {essay === "future" ? <UnfinishedFutureEssay /> : <PlaneEssay />}

            <div className="rounded-2xl border border-green-200 bg-white/80 p-6 text-center dark:border-green-800/60 dark:bg-slate-950/60">
              <p className="font-mono text-xs uppercase tracking-wider text-green-600/80 dark:text-green-400/70">Keep reading</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-sm font-semibold">
                {essay === "future" ? (
                  <button type="button" onClick={() => pick("plane")} className="text-green-700 hover:underline dark:text-green-400">
                    Next: Building the Plane as It Flies →
                  </button>
                ) : (
                  <button type="button" onClick={() => pick("future")} className="text-green-700 hover:underline dark:text-green-400">
                    ← Essay I: The Unfinished Future
                  </button>
                )}
                <Link href="/professional/musings/terrestrial-nexuses" className="text-green-700 hover:underline dark:text-green-400">
                  Terrestrial Nexuses →
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SectionGate>
  )
}
