"use client"

import Link from "next/link"
import { ArrowRight, Compass, Feather, Zap } from "lucide-react"
import { EssayArticle, type EssayCopy } from "./EssayArticle"
import { NestedNexusDiagram } from "./NestedNexusDiagram"

/**
 * Child page content for /professional/musings/electrons-connecting-mental-models.
 *
 * Essay A carries thoughts 1, 2, 4 and 5 (ontology and epistemics).
 * Essay B carries thought 3 (the machine) and hands off to the
 * Terrestrial Nexuses page for the untapped-energy thought.
 * Voice rule: first person, lightly tightened, no em dashes anywhere.
 */

const ESSAY_A: EssayCopy = {
  id: "nature-already-proved-it",
  kicker: "Essay One",
  title: "Nature Already Proved It",
  subtitle: "A meta-mental model of nested networks that run on electrons",
  accent: "emerald",
  blocks: [
    {
      kind: "p",
      text: "Strip the disciplinary vocabulary off biology, electrical engineering, computer science and economics, and the same structure falls out every time. The world is a stack of intertwined nexuses of cooperative and competitive agents participating in decentralized, distributed, transactive electron markets. That is not a metaphor I am reaching for. Every transaction in physical reality is an energy transaction, and every energy transaction is bounded by exergy and the Second Law of Thermodynamics.",
    },
    {
      kind: "p",
      text: "Run those markets inside equilibrium and they stay circular, resource equitable and energetically sustainable, because the sun keeps paying the bill from outside our boundary. Run them outside equilibrium and they become chaotic and self destructive to every stakeholder in the system, including the ones doing the extracting. There is no third configuration, and there is no pricing your way around the arithmetic.",
    },
    {
      kind: "p",
      text: "Humanity as a social species is an experiment in whether conscious agents can hold that equilibrium voluntarily. Nature already proved the architecture hundreds of millions of years ago, on forest floors and across cell membranes. We were simply too egotistical to notice.",
    },
    {
      kind: "quote",
      quote:
        "Mycelium networks, the electric grid, the internet of data and neuronal networks are not analogies for one another. They are one distributed grammar running on four different substrates.",
      context: "The same grammar, four substrates",
    },
    {
      kind: "p",
      text: "Underneath every one of those systems sits the same set of moves: discover, route, arbitrate, settle, repair. And none of it is passive. A mycelial network is a coopetitive marketplace. Hyphae auction nutrients, route around damage, punish freeloaders and bargain with trees over sugar and phosphorus. Plumbing does not invoice, and it does not walk away from a bad deal. Fungi do.",
    },
    {
      kind: "p",
      text: "Between those layers we trade through symbiotic proxies: money, social contagion, chemical gradients, biological signals, physical potentials. Every one of them is a claim check on energy and trust. The moment a proxy detaches from the electrons and the living system underneath it, the debt does not vanish. It gets externalized onto frontline communities, future generations and the biosphere itself, and we have the nerve to call that invoice growth. If the model is not understood, the model externalizes climate justice and robs the planet.",
    },
    {
      kind: "p",
      text: "Reality is also nested. Multi-worlds at wildly different scales mirror, complement and resonate with one another: mitochondria, microglia, neurons, synapses, nerves, neurochemicals and hormones form a decentralized signaling commons that looks exactly like a mycelial network in topology. Information, energy, vascular, lymphatic, immune and inflammatory systems braid through it, and it meets the external ecosystem at sensory and biome interfaces that are symbiotic, parasitic or toxic.",
    },
    {
      kind: "p",
      text: "Health at any of those scales is never static perfection. It is hormesis: bounded stress inside thermodynamic equilibrium, showing up as dynamic variability, with heart rate variability as the cleanest example we can measure. Communication at these scales is photonic and electromagnetic, waves and coupling and quantum effects, the same medium and the same arithmetic. Technology can either bridge these biological multi-worlds or break them, and the venn diagram of where they mirror, diverge and complement each other is drawn by our mental models. Symbiosis in dynamic equilibrium, hormesis and cooperative competition is the healthy reading. Inflammation, dysbiosis, parasitic toxicity, destruction and combustion are what it looks like when the feedback breaks. The circular economy already ships inside every cell: autophagy and mitophagy dismantle what is broken and feed it straight back into the energy pathway, a full circle with no externalized cost.",
    },
    {
      kind: "quote",
      quote:
        "We broke it by politicking on our worst traits. Money became a myth that replaced faith and gold, and fear drove out curiosity.",
      context: "Hidden forces",
    },
    {
      kind: "p",
      text: "The forces that actually steer things stay mostly invisible. In physics: dark matter, dark energy, string theory, Heisenberg's quantum fuzz. In religion and power: gods and god particles, tech titans and kings. In the natural world: carbon cycles, climate change and weather tipping points. In biology: symbiosis and mitochondria, phages and biomes. In the social layer: consciousness, oxytocin, love, empathy, compassion and altruism. In the economic layer: alphas and betas divorced from behaviour, traded against interconnected decentralized agents that no model actually contains.",
    },
    {
      kind: "p",
      text: "Cults, ideologues, fear, hatred, tribalism and bigotry drove out curiosity, critical thinking, scientific debate, love of knowledge and social connection. That is the whole story of how we broke it, and no spreadsheet of GDP is going to unbreak it.",
    },
    {
      kind: "p",
      text: "All models are wrong, and world experts are experts of the world of the past. The hubristic nature of humanity, with experts across the spectrum waxing and walking about how much they understand and can explain, would be laughable if it did not hold such dire circumstances as an undercurrent. A handful of figureheads believe they are powerful operators when they are really a symptom of the beautiful system we have broken, by refusing to see the emergent, interconnected nature of our planet and all the networks, social and technological, that we have built on top of it.",
    },
    {
      kind: "p",
      text: "If you are an expert in one of these fields and you are still reading: I am absolutely not purporting to know more than you, or anyone else, on the foundations we have built. Every theorem, every instrument, every institution earned its place. What I am asking for is humility. Insert a little bit of it, and build uncertainty into the models on purpose, so we can anticipate the stochastic and, at points, chaotic nature of emergence. Resulting and the other intrinsic behavioral and cognitive biases will be our death knells if they are not.",
    },
    {
      kind: "quote",
      quote:
        "Insert humility and build uncertainty in on purpose. All models are wrong, and the ones that forget it fail first at the tipping point.",
      context: "Epistemic humility",
    },
  ],
}

const ESSAY_B: EssayCopy = {
  id: "same-electrons",
  kicker: "Essay Two",
  title: "We Are All Trading the Same Electrons",
  subtitle: "Building the plane as it flies, and the springs wound through the fuselage",
  accent: "amber",
  blocks: [
    {
      kind: "p",
      text: "There is a machine called the economy. It converts potential energy into kinetic energy, it has to keep moving for us to survive, and we are building it while it flies. That only works two ways: radical transparency, and incentive alignment around a common goal that we all agree we are steering toward.",
    },
    {
      kind: "p",
      text: "Instead of helping build it, people place bets on its inefficiency, forgetting that they are part of the machine. The observer principle is not a physics curiosity here, it is intrinsic to our planet. There is no outside seat. Every person placing a bet is a market maker inside the cabin, shifting the centre of gravity with each hedge, each synthetic abstraction, each leveraged bet, forcing a titanic collision by externalizing real physical costs onto everyone who never got a ticket.",
    },
    {
      kind: "p",
      text: "We are all trading the same electrons. This is a zero sum resource planet, and the only way it stops being one is if we cooperate to tap the one infinite source of electrons that is genuinely external to our planetary boundaries: the sun.",
    },
    {
      kind: "quote",
      quote:
        "Every bet placed on the machine's inefficiency is placed by a market maker inside the machine.",
      context: "Observer principle, planetary edition",
    },
    {
      kind: "p",
      text: "Across modern finance we have wound an intricate lattice of tensioned springs: futures, swaps, trends, carry, options, derivatives, CDOs, CLOs, delta, beta, alpha, factors, calls, puts, vol and VIX, bonds and equity, private and public, commodities and real estate, pods. Each one is a claim on future motion, and together they are cross correlated and interdependent in a nonlinear, chaotic way that nobody holds in a single model.",
    },
    {
      kind: "p",
      text: "Meanwhile legacy institutions and governments pour fuel on the fire, demanding thrust that the real assets underneath cannot output. The assets are people, planet and resources, and they have a physical ceiling. When the captain demands more power than the airframe can produce, stabilizing negative feedback flips into an uncontrollable feedforward loop, and everything snaps. The whole arrangement is a Rube Goldberg machine whose safety brake is close to breaking from misuse, inefficiently discovering efficiency right before it fails.",
    },
    {
      kind: "quote",
      quote:
        "The largest untapped potential energy source inside our planetary boundary is each other.",
      context: "Input side",
    },
    {
      kind: "p",
      text: "Which puts the question back where it belongs: on the input side. The machine's largest untapped potential energy is not buried in the ground. It is in half a species that has never been allowed to convert its own. That thought has its own page, because it deserves one.",
    },
  ],
}

function ContinueCard() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/professional/musings/terrestrial-nexuses"
        className="group flex items-center justify-between gap-4 rounded-2xl border border-cyan-300/70 bg-gradient-to-r from-cyan-50/80 to-emerald-50/60 p-5 transition-all hover:shadow-lg dark:border-cyan-800/70 dark:from-cyan-950/50 dark:to-emerald-950/40"
      >
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            Next field note
          </p>
          <h4 className="mt-1 font-serif text-lg font-bold text-slate-900 dark:text-white">
            Terrestrial Nexuses
          </h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Half a species as untapped potential energy, and what the network looks like when it starts converting it.
          </p>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-cyan-700 transition-transform group-hover:translate-x-1 dark:text-cyan-300" />
      </Link>
    </div>
  )
}

export function ElectronEssaysSection() {
  return (
    <div className="space-y-14">
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white/95 via-slate-50/70 to-white/95 p-5 shadow-xl backdrop-blur-xl sm:p-8 dark:border-slate-800/90 dark:from-slate-900/90 dark:via-slate-950/75 dark:to-slate-900/90">
        <div className="space-y-5 border-b border-slate-200/70 pb-6 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              Field Notes &bull; 2 Essays
            </span>
            <span className="rounded-full border border-cyan-300 bg-cyan-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300">
              Thermodynamics &bull; Biology &bull; Markets
            </span>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-700 dark:border-emerald-600/40 dark:text-emerald-300">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
                Electrons Connecting Mental Models
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Two long form thoughts on the same underlying claim: that living, technical and economic systems
                are one distributed grammar running on electrons, and that the failure mode is always the same,
                costs externalized until the loop turns feedforward.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-14">
          <EssayArticle essay={ESSAY_A} />

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
            <Zap className="h-4 w-4 text-amber-500/60" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          </div>

          <EssayArticle essay={ESSAY_B} />

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
            <Compass className="h-4 w-4 text-amber-500/60" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          </div>

          <NestedNexusDiagram />

          <ContinueCard />
        </div>
      </div>
    </div>
  )
}
