"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Network } from "lucide-react"

/**
 * Interactive substrate switcher for essay one's core claim:
 * mycelium, grid, internet and neurons run the same five moves.
 * Click a substrate to see who the agents are, what they trade with,
 * and how settlement happens on that layer.
 */

interface Substrate {
  id: string
  name: string
  tagline: string
  color: string
  activeBg: string
  activeBorder: string
  activeText: string
  agents: string
  proxies: string
  settlement: string
}

const SUBSTRATES: Substrate[] = [
  {
    id: "mycelium",
    name: "Mycelium",
    tagline: "Forest floor exchange",
    color: "bg-emerald-500",
    activeBg: "bg-emerald-50 dark:bg-emerald-950/60",
    activeBorder: "border-emerald-400 dark:border-emerald-600",
    activeText: "text-emerald-700 dark:text-emerald-300",
    agents: "Hyphae, fungi, host trees, bacteria in the rhizosphere",
    proxies: "Sugars, phosphorus, nitrogen, water, chemical warning signals",
    settlement: "Nutrient transferred at the hyphal interface, debt settled in the bargain with the tree",
  },
  {
    id: "grid",
    name: "Electric Grid",
    tagline: "Watt-hour clearing",
    color: "bg-amber-500",
    activeBg: "bg-amber-50 dark:bg-amber-950/60",
    activeBorder: "border-amber-400 dark:border-amber-600",
    activeText: "text-amber-700 dark:text-amber-300",
    agents: "Generators, transformers, storage, flexible loads, grid operators",
    proxies: "Kilowatt hours, frequency response, capacity commitments, ancillary services",
    settlement: "Physical power flows at 60 cycles, cleared in the market a heartbeat later",
  },
  {
    id: "internet",
    name: "Data Internet",
    tagline: "Packet routing",
    color: "bg-cyan-500",
    activeBg: "bg-cyan-50 dark:bg-cyan-950/60",
    activeBorder: "border-cyan-400 dark:border-cyan-600",
    activeText: "text-cyan-700 dark:text-cyan-300",
    agents: "Routers, peers, caches, autonomous systems, end hosts",
    proxies: "Packets, tokens, reputation, attention, bandwidth",
    settlement: "Acknowledgement returned on the reverse path, or the sender retries",
  },
  {
    id: "neurons",
    name: "Neurons",
    tagline: "Signal commons",
    color: "bg-violet-500",
    activeBg: "bg-violet-50 dark:bg-violet-950/60",
    activeBorder: "border-violet-400 dark:border-violet-600",
    activeText: "text-violet-700 dark:text-violet-300",
    agents: "Somas, synapses, glia, microglia, neurochemical messengers",
    proxies: "Action potentials, neurotransmitter gradients, hormonal broadcasts, photon coupling",
    settlement: "Firing threshold crossed or not, potentiated or pruned over time",
  },
]

const MOVES = ["Discover", "Route", "Arbitrate", "Settle", "Repair"]

export function NestedNexusDiagram() {
  const [activeId, setActiveId] = useState(SUBSTRATES[0].id)
  const active = SUBSTRATES.find((s) => s.id === activeId) ?? SUBSTRATES[0]

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="space-y-2 text-center">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          <Network className="h-3.5 w-3.5" />
          Interactive &bull; One Grammar, Four Substrates
        </span>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pick a substrate. The five moves never change, only who is making them and what they are paid in.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SUBSTRATES.map((s) => {
          const isActive = s.id === activeId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              aria-pressed={isActive}
              className={`rounded-xl border px-3 py-3 text-left transition-all ${
                isActive
                  ? `${s.activeBg} ${s.activeBorder} shadow-md`
                  : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700"
              }`}
            >
              <span className={`mb-1.5 block h-1.5 w-6 rounded-full ${s.color}`} />
              <span
                className={`block text-sm font-bold ${
                  isActive ? s.activeText : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {s.name}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {s.tagline}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {MOVES.map((move, i) => (
          <span
            key={move}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400"
          >
            {i + 1}. {move}
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={`rounded-2xl border p-5 ${active.activeBorder} ${active.activeBg}`}
        >
          <h4 className={`font-serif text-lg font-bold ${active.activeText}`}>{active.name}</h4>
          <dl className="mt-3 space-y-3">
            <div>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Agents
              </dt>
              <dd className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{active.agents}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Symbiotic proxies traded
              </dt>
              <dd className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{active.proxies}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                How settlement closes
              </dt>
              <dd className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{active.settlement}</dd>
            </div>
          </dl>
        </motion.div>
      </AnimatePresence>

      <p className="text-center font-serif text-sm italic text-slate-500 dark:text-slate-400">
        Detach any proxy from the electrons underneath it and the debt does not vanish, it externalizes.
      </p>
    </div>
  )
}
