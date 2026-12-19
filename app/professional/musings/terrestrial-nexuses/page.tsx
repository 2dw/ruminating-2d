// FILE: app/professional/musings/terrestrial-nexuses/page.tsx  ->  NEW file (create this route)
"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, TreePine } from "lucide-react"
import { SectionGate } from "@/components/section-gate"

/* ---------- helpers ---------- */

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
      <p className="font-mono text-xs uppercase tracking-wider text-cyan-700/80 dark:text-cyan-400/70">{kicker}</p>
      <h2 className="mt-1 text-2xl font-serif font-bold text-slate-900 dark:text-white sm:text-3xl">{children}</h2>
    </div>
  )
}

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>
)

function Figure({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-cyan-200 bg-white/80 p-5 dark:border-cyan-800/50 dark:bg-slate-950/60">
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
          ? "border-cyan-700 bg-cyan-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-900"
          : "border-cyan-700 text-cyan-800 hover:bg-cyan-50 dark:border-cyan-400 dark:text-cyan-300 dark:hover:bg-cyan-950/40"
      }`}
    >
      {children}
    </button>
  )
}

/* ---------- figure 1: popular story vs. what the evidence supports ---------- */

function ForestToggle() {
  const [evidence, setEvidence] = useState(false)
  return (
    <Figure>
      <svg viewBox="0 0 300 150" className="h-auto w-full" role="img" aria-label="Popular hub-tree story versus what the evidence supports">
        <g className="fill-green-600 dark:fill-green-400">
          <rect x={46} y={44} width={8} height={36} rx={2} />
          <circle cx={50} cy={38} r={24} opacity={0.85} />
          <rect x={246} y={54} width={8} height={24} rx={2} />
          <circle cx={250} cy={48} r={15} opacity={0.85} />
        </g>
        {!evidence ? (
          <>
            <line x1={92} y1={70} x2={208} y2={70} strokeWidth={3} className="stroke-amber-500" />
            <text x={150} y={60} textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">carbon and warnings →</text>
          </>
        ) : (
          <>
            <ellipse cx={150} cy={112} rx={42} ry={16} className="fill-amber-500" opacity={0.9} />
            <text x={150} y={116} textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">fungal partner</text>
            <path d="M62 80 Q100 118 112 110" fill="none" strokeWidth={2.5} className="stroke-green-600 dark:stroke-green-400" />
            <path d="M112 100 Q95 88 76 82" fill="none" strokeWidth={2.5} className="stroke-amber-500" />
            <path d="M238 84 Q200 118 188 110" fill="none" strokeWidth={2.5} className="stroke-green-600 dark:stroke-green-400" />
            <path d="M188 100 Q205 88 224 84" fill="none" strokeWidth={2.5} className="stroke-amber-500" />
            <text x={150} y={143} textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">carbon ↔ nutrients and water</text>
          </>
        )}
      </svg>
      <div className="mt-3 flex justify-center gap-3">
        <Pill active={!evidence} onClick={() => setEvidence(false)}>The popular story</Pill>
        <Pill active={evidence} onClick={() => setEvidence(true)}>What the evidence supports</Pill>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {evidence
          ? "Each tree trades carbon for nutrients and water with its fungal partners. Apparent sharing may come from these exchanges."
          : "The popular story: an old tree sends resources and warnings directly to its seedlings through the fungal network."}
      </p>
    </Figure>
  )
}

/* ---------- figure 2: a network that grows from single ideas ---------- */

const COLORS = ["#3b9ae1", "#e0a030", "#a06cd5", "#2fbf8f"]
const THEMES = ["Water", "Food", "Waste", "Energy"]
const W = 680
const H = 400
const COUNTS = [5, 12, 20, 28]
const CAPTIONS = [
  "Each woman begins with an idea to help the world, tied to a measurable environmental or social goal.",
  "Mentorship, knowledge, and resources help each idea take root and branch outward.",
  "Shared goals reveal overlaps. Communities link up across water, food, waste, and energy.",
  "The web widens into a global community, investing in the planet as one interconnected whole.",
]

type GNode = { x: number; y: number; t: number; c: number; p: number }
type GEdge = { a: number; b: number; s: number }

function buildNetwork(): { nodes: GNode[]; edges: GEdge[] } {
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const centers: [number, number][] = [[120, 110], [330, 80], [560, 120], [170, 290], [470, 300], [340, 190]]
  const nodes: GNode[] = Array.from({ length: 28 }, (_, i) => {
    const [cx, cy] = centers[i % 6]
    const spread = i < 6 ? [20, 20] : [150, 120]
    return { x: cx + (rnd() - 0.5) * spread[0], y: cy + (rnd() - 0.5) * spread[1], t: i % 4, c: i % 6, p: rnd() * 6 }
  })
  const dist = (a: number, b: number) => Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y)
  const edges: GEdge[] = []
  for (let i = 5; i < 28; i++) {
    let best = 0
    let bd = Infinity
    for (let j = 0; j < i; j++) {
      const d = dist(i, j)
      if (d < bd) {
        bd = d
        best = j
      }
    }
    edges.push({ a: i, b: best, s: 1 })
  }
  let cross = 0
  for (let i = 0; i < 28; i++)
    for (let j = i + 1; j < 28; j++)
      if (nodes[i].c !== nodes[j].c && nodes[i].t === nodes[j].t && dist(i, j) < 260 && cross < 40) {
        edges.push({ a: i, b: j, s: 2 })
        cross++
      }
  let far = 0
  for (let i = 0; i < 28; i++)
    for (let j = i + 1; j < 28; j++)
      if (dist(i, j) > 300 && (i * 7 + j * 3) % 5 === 0 && far < 30) {
        edges.push({ a: i, b: j, s: 3 })
        far++
      }
  return { nodes, edges }
}

function NetworkGrowth() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef(0)
  const reduce = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    stageRef.current = stage
  }, [stage])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setStage((s) => (s + 1) % 4), 3200)
    return () => clearInterval(id)
  }, [playing])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const { nodes, edges } = buildNetwork()
    const na = nodes.map(() => 0)
    const ea = edges.map(() => 0)
    let raf = 0

    const frame = (time: number) => {
      const S = stageRef.current
      const muted = getComputedStyle(canvas).color
      ctx.clearRect(0, 0, W, H)
      nodes.forEach((_, i) => {
        na[i] += ((i < COUNTS[S] ? 1 : 0) - na[i]) * 0.06
      })
      edges.forEach((e, i) => {
        const on = S >= e.s && na[e.a] > 0.5 && na[e.b] > 0.5 ? 1 : 0
        ea[i] += (on - ea[i]) * 0.05
        if (ea[i] < 0.02) return
        const A = nodes[e.a]
        const B = nodes[e.b]
        ctx.globalAlpha = ea[i] * (e.s === 3 ? 0.35 : 0.55)
        ctx.strokeStyle = e.s === 1 ? "#2fbf8f" : muted
        ctx.lineWidth = e.s === 1 ? 1.8 : 1.2
        ctx.beginPath()
        ctx.moveTo(A.x, A.y)
        if (e.s === 3) ctx.quadraticCurveTo((A.x + B.x) / 2, (A.y + B.y) / 2 - 50, B.x, B.y)
        else ctx.lineTo(B.x, B.y)
        ctx.stroke()
      })
      nodes.forEach((n, i) => {
        if (na[i] < 0.02) return
        const float = reduce ? 0 : Math.sin(time / 900 + n.p) * 2
        const r = (i < 6 ? 7 : 5) * na[i]
        const halo = (S >= 1 && i < 12 ? 16 : S === 0 && i < 5 ? 10 : 0) * na[i]
        const haloR = halo + (reduce ? 0 : Math.sin(time / 700 + n.p) * 2)
        if (haloR > 0.5) {
          ctx.globalAlpha = 0.18 * na[i]
          ctx.fillStyle = COLORS[n.t]
          ctx.beginPath()
          ctx.arc(n.x, n.y + float, haloR, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = na[i]
        ctx.fillStyle = COLORS[n.t]
        ctx.beginPath()
        ctx.arc(n.x, n.y + float, r, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const labels = ["1 · Seeds", "2 · Growth", "3 · Overlap", "4 · A global web"]
  return (
    <Figure>
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="h-auto w-full text-slate-500 dark:text-slate-400"
        role="img"
        aria-label="A network growing from single ideas into a global web"
      />
      <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
        {THEMES.map((t, i) => (
          <span key={t} className="inline-flex items-center gap-1.5">
            <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} />
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {labels.map((l, i) => (
          <Pill
            key={l}
            active={stage === i}
            onClick={() => {
              setPlaying(false)
              setStage(i)
            }}
          >
            {l}
          </Pill>
        ))}
        <Pill active={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? "❚❚ Pause" : "▶ Play"}
        </Pill>
      </div>
      <p className="mt-3 min-h-[3rem] text-center text-sm text-slate-500 dark:text-slate-400">{CAPTIONS[stage]}</p>
    </Figure>
  )
}

/* ---------- content ---------- */

type Fig = "toggle" | "growth"
type Section = { kicker: string; title: string; paras: string[]; quote?: string; fig?: Fig }

const SECTIONS: Section[] = [
  {
    kicker: "Role models",
    title: "People who measured success differently",
    quote: "Why does so much of the world still overlook the people most capable of changing it?",
    paras: [
      "My role models span every age group, culture, and continent: Wangari Maathai, Greta Thunberg, Malala Yousafzai, Melinda French Gates. What they share is the ability to imagine a world whose goal is not only GDP, but harmony with one another and with the environment.",
      "Maathai embodied that vision most completely for me. She used her education to return to Kenya and launch the Green Belt Movement, which reforested degraded land while empowering generations of women to confront inequality and the impacts of climate injustice across Africa. In 2004 she became the first African woman to receive the Nobel Peace Prize. She did not wait for institutions to act. She planted trees, trained women, and built something that outlasted her.",
      "The question that her work leaves me with is simple. Why does so much of the world still overlook the people most capable of changing it?",
    ],
  },
  {
    kicker: "The evidence",
    title: "It points in one direction",
    paras: [
      "The research is broad. Project Drawdown ranked educating girls sixth among the hundred most effective climate solutions in its 2017 edition, ahead of rooftop solar, with roughly 60 gigatons of avoided emissions by 2050. (Drawdown splits the combined impact of girls' education and family planning evenly between the two.) The United Nations has documented the effect of educating girls across nearly every Sustainable Development Goal, from health and economic growth to governance. World Bank analysis has estimated that limiting girls' education costs the global economy trillions of dollars in lost lifetime earnings. And a large body of research on organizations suggests that diverse teams, including those with more women, tend to perform better, though researchers continue to debate how large that effect is.",
      "The pattern is consistent. When a woman is educated and has access to markets, the return to her family, her community, and the planet exceeds what any individual could achieve alone. She reinvests locally, and local reinvestment compounds into regional resilience. This is not charity. It is one of the highest-return investments any society can make.",
    ],
  },
  {
    kicker: "The gap",
    title: "The distance between knowing and doing",
    paras: [
      "Despite that evidence, women in developing countries still face institutional and cultural barriers that keep them from reaching their potential. The efforts that exist to open doors are either nearly unreachable for them or depend on a fragile flow of donations through bootstrapped grassroots organizations.",
      "Those organizations do remarkable work. Many were pushed by institutional failure and bureaucracy to become fundraisers first and educators second, and a donation-based model is far from self-sustaining. Yet the women they serve gain capabilities from a culturally grounded, bottom-up starting point that avoids imposing a Western template and lets them lead solutions that fit their own environment and culture. That is the part worth protecting and amplifying.",
    ],
  },
  {
    kicker: "The forest",
    title: "What the forest actually teaches",
    fig: "toggle",
    paras: [
      "In the popular story, the great hub trees of a forest hold it together through vast root systems linked by fungal networks that move resources and messages among hundreds of neighbors. It is a beautiful image, and I have leaned on it for years.",
      "The science has since grown more careful, and the careful version is more instructive. Several recent reviews find that the strongest claims, that old trees preferentially pass carbon and warning signals to their offspring through fungal networks, are not well supported by field evidence. What the evidence does support is that mycorrhizal fungi are active partners, not passive plumbing. They forage the soil for nutrients and water, protect roots from pathogens, and trade what they find for carbon that the tree fixes through photosynthesis. Much of the apparent sharing among trees may come from each tree trading with its fungal partners, not from gifts passed from tree to tree. Researchers have described this exchange as a biological market, a useful metaphor that scientists continue to debate and refine.",
      "I find the revised picture more compelling, not less. A forest does not thrive because one tree is generous. It thrives because many species, in partnership with their fungi, exchange what each does best, and because diversity and redundancy keep the whole system standing when conditions change. Resilience comes from mutual benefit, not from a hero at the center.",
    ],
  },
  {
    kicker: "Leadership",
    title: "Leadership as partnership",
    fig: "growth",
    paras: [
      "That lesson changes how I think about leadership. The most durable leaders are not isolated trunks. They are nodes in networks of exchange who strengthen the people around them and gain strength in return. A woman who is educated, trusted, and connected does more than succeed. She becomes a keystone: she holds a community together, carries knowledge across generations, and links ideas that would otherwise never meet.",
      "When those leaders connect to one another, something larger emerges. Local ideas find overlapping goals, and those overlaps weave communities into a larger web. The water, waste, food, and energy systems that so often compete begin to reinforce one another. The same logic applies to a circular economy, in which one community's waste becomes another's resource.",
      "None of that is an altruistic handout, and none of it is charity. It is market creation. Connect the people doing the work with the entrepreneurs, the institutions carrying responsibility mandates, the financial institutions and the education providers who are looking for long term vested partners, and knowledge and tool transfer starts flowing in both directions. Align social and environmental incentives with market incentives, and you get a mutual win for the planet instead of another externalized cost.",
    ],
  },
  {
    kicker: "The canopy",
    title: "Nurturing the whole canopy",
    paras: [
      "The goal is not to rescue half the sky. It is to recognize that half the sky already holds up the other half, and to build a world that stops overlooking that fact. When women are educated and empowered at scale, local needs get met and local solutions cascade into global impact for the environment, for society, and for the survival of our species.",
      "This is the same argument as the other field notes, wearing different clothes. The sun is the only electron source outside our planetary boundary. Each other is the largest one inside it. Every network in this essay is a transactive electron market under a different name, and the one we have spent the longest refusing to price in is sitting in plain sight.",
      "The forest has known this for hundreds of millions of years. The question is whether we will learn it in time.",
    ],
  },
]

const QUOTE = "border-l-4 border-cyan-600 pl-5 text-xl leading-snug text-slate-800 dark:text-slate-100"

export default function TerrestrialNexusesPage() {
  return (
    <SectionGate path="/professional/musings">
      <div className="min-h-screen bg-[#f8fcff] pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white">
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="space-y-14">
            <div className="flex items-start gap-4">
              <Link
                href="/professional/musings#deep-dives"
                className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-cyan-700 hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-950/40"
                aria-label="Back to Seeding Networks"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-cyan-100 text-cyan-700 dark:bg-cyan-900/60 dark:text-cyan-200">
                <TreePine className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-cyan-300 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:border-cyan-700/60 dark:bg-cyan-950/40 dark:text-cyan-300">Deep dives</span>
                  <span className="rounded-md border border-slate-300 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">Interactive essay · 7 min</span>
                </div>
                <h1 className="mt-2 text-3xl font-serif font-bold text-slate-900 dark:text-white sm:text-4xl">Terrestrial Nexuses</h1>
                <p className="mt-2 text-base italic text-slate-600 dark:text-slate-300">
                  What the forest knows about women, partnership, and the networks that hold living systems together.
                </p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Trudie Wang</p>
              </div>
            </div>

            {SECTIONS.map((s) => (
              <Reveal key={s.title} className="space-y-5">
                <SectionTitle kicker={s.kicker}>{s.title}</SectionTitle>
                {s.paras.map((t, i) => (
                  <P key={i}>{t}</P>
                ))}
                {s.quote && <blockquote className={QUOTE}>{s.quote}</blockquote>}
                {s.fig === "toggle" && <ForestToggle />}
                {s.fig === "growth" && <NetworkGrowth />}
              </Reveal>
            ))}

            <Reveal className="rounded-2xl border border-cyan-200 bg-white/80 p-6 text-center dark:border-cyan-800/50 dark:bg-slate-950/60">
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-700/80 dark:text-cyan-400/70">Keep reading</p>
              <Link
                href="/professional/musings/electrons-connecting-mental-models"
                className="mt-3 inline-flex text-sm font-semibold text-cyan-800 hover:underline dark:text-cyan-300"
              >
                Electrons Connecting Mental Models →
              </Link>
            </Reveal>
          </div>
        </main>
      </div>
    </SectionGate>
  )
}
