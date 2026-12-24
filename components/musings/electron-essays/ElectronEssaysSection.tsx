"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Feather } from "lucide-react"
import { EssayArticle, type EssayCopy } from "./EssayArticle"
import { IntroFigure } from "./IntroEssayVisuals"
import { NestedNexusDiagram } from "./NestedNexusDiagram"
import { FeedbackDemo, ReplanDemo } from "./PlaneEssayVisuals"
import { PIECES, SeriesNav } from "../SeriesNav"

/**
 * Child page content for /professional/musings/electrons-connecting-mental-models.
 *
 * Three essays, one per tab: the series intro (the rereading that frames all
 * the field notes), then Essay One (the meta-mental model and the nested
 * worlds), then Essay Two (the machine, hidden forces, and humility), which
 * hands off to the Terrestrial Nexuses page. Interactive illustrations are
 * labeled as such.
 */

const ESSAY_INTRO: EssayCopy = {
  id: "the-unfinished-future",
  kicker: "Series Intro · about a 15-minute read",
  title: "The Unfinished Future",
  subtitle: "On systems, relationships, and the questions that stay with us",
  accent: "green",
  blocks: [
    { kind: "h", text: "What surprised me was how little had changed", kicker: "Rereading" },
    { kind: "p", text: "Reading something written twenty years ago is usually an exercise in embarrassment. The arguments tend to feel unfinished, the confidence occasionally exceeds the available evidence, and entire passages reveal the unmistakable fingerprints of a younger mind still discovering both the world and its own place within it. What surprised me while revisiting these essays was not how much had changed, but how little. Certainly the world itself looks very different from the one in which these thoughts were first written. Climate change has moved from a future concern to a lived reality. Entire industries have emerged around technologies that once occupied only the margins of serious discussion. Artificial intelligence has altered our relationship with information, and geopolitical competition increasingly manifests through energy systems, critical resources, manufacturing, and control of digital infrastructure. Yet beneath those changes I found many of the same questions, often in surprisingly recognizable form. They appeared less refined, less informed by experience, and occasionally more impatient than I would write them today, but their underlying concerns remain unchanged. Most of the major decisions I have made throughout my life can ultimately be traced back to those early attempts to understand the relationship between human systems and the outcomes they produce." },
    { kind: "visual", node: <IntroFigure fig="stats" /> },
    { kind: "h", text: "Not many interests, but one question", kicker: "One inquiry" },
    { kind: "p", text: "For a long time, I believed my primary interest was renewable energy. Later, I thought it was distributed energy systems, microgrids, optimization, forecasting, and the architecture of the future grid. Later still, my attention expanded toward resilience, resource equity, community infrastructure, ecological design, and the relationships between energy, water, food, waste, housing, transportation, and human well-being. Looking back, however, these no longer appear to be separate interests. They appear to be different approaches to the same inquiry. Why do human societies so often produce outcomes that are inconsistent with their own aspirations? We possess extraordinary capacities for innovation, cooperation, empathy, and adaptation. We repeatedly demonstrate an ability to solve problems that previous generations would have considered insurmountable. Yet we also seem remarkably adept at constructing systems that reward short-term behavior while undermining long-term well-being, concentrating benefits while distributing costs, and generating forms of fragility that become visible only after they have become deeply embedded. The contradiction has fascinated me for as long as I can remember, and the more I studied it the less convinced I became that any single discipline possessed an adequate explanation." },
    { kind: "p", text: "Engineering could describe technical constraints but not always human behavior. Economics could describe incentives but often struggled to account for values that resist quantification. Ecology provided profound insight into interconnected systems yet could not fully explain the institutions human beings create. Politics, policy, and governance offered partial explanations while frequently overlooking deeper cultural assumptions. The challenge seemed to exist somewhere in the spaces between these disciplines. Increasingly, it appeared that many of the defining problems of our time were not failures of individual systems, but failures to understand the relationships between them." },
    { kind: "quote", quote: "Why do human societies so often produce outcomes that are inconsistent with their own aspirations?", context: "One inquiry" },
    { kind: "h", text: "The world is uninterested in our categories", kicker: "Systems" },
    { kind: "p", text: "One of the defining characteristics of modern civilization is its tendency to partition reality into discrete categories. Energy becomes separate from transportation. Transportation becomes separate from housing. Housing becomes separate from public health. Public health becomes separate from ecology. Such boundaries are useful for administration, research, and expertise, yet they often obscure a more important truth: the world itself remains uninterested in our categories. Energy influences water. Water influences food. Food influences land use. Land use influences ecosystems. Ecosystems influence climate. Climate, in turn, influences nearly everything else. Energy runs through every one of those links. It is the primary connecting point in the nexus, the enabler and driver of water, food, land, and climate outcomes alike, which is why every trade in this chain is finally settled in electrons. Buckminster Fuller reached the same place from the other direction: energy is the common denominator of all design, and a truthful accounting would price the world in kilowatt hours. When viewed from this perspective, many of the challenges that dominate contemporary discourse cease to appear as independent problems competing for attention. They reveal themselves instead as symptoms of a civilization still learning how to operate within increasingly interconnected systems." },
    { kind: "visual", node: <IntroFigure fig="nexus" /> },
    { kind: "h", text: "Sustainability is a question of relationships", kicker: "Sustainability" },
    { kind: "p", text: "This realization has profoundly shaped the way I think about sustainability. Sustainability is often discussed as though it were an environmental objective, primarily concerned with emissions, efficiency, or resource consumption. While these concerns are unquestionably important, I have gradually come to view sustainability as something broader. At its core, sustainability is a question of relationships. It asks whether the systems upon which we depend can continue functioning without undermining the conditions necessary for their own existence. Viewed in this way, sustainability is no longer merely about energy, carbon, ecosystems, or technology. It becomes a question about whether human systems are capable of recognizing their dependence upon larger systems and behaving accordingly." },
    { kind: "h", text: "What natural systems teach about resilience", kicker: "Nature" },
    { kind: "p", text: "The more I pursued this inquiry, the more frequently I found myself returning to natural systems. Not because nature should be romanticized, nor because ecological systems provide direct templates for human institutions, but because nature offers perhaps the longest-running experiment in managing complexity ever conducted. Forests, coral reefs, watersheds, and mycelial networks all confront challenges involving resource allocation, information exchange, resilience, adaptation, and long-term survival. What repeatedly struck me was not their efficiency, but their capacity for resilience. They achieve stability without central control. They adapt without requiring comprehensive oversight. They distribute intelligence throughout the system rather than concentrating it at any single point. Local actors retain agency while simultaneously contributing to larger patterns of behavior. Diversity strengthens resilience. Redundancy becomes a source of strength rather than inefficiency. Relationships become as important as components." },
    { kind: "p", text: "The lesson I drew from these observations was not that human societies should imitate nature literally. Rather, it was that resilience appears to emerge through participation. Systems become more adaptive when meaningful agency remains distributed among their participants. This principle resurfaced with surprising consistency in fields that initially appeared unrelated. Communities become more resilient when responsibility is broadly shared rather than narrowly concentrated. Organizations become more adaptive when information flows across boundaries rather than through rigid hierarchies. Infrastructure becomes more robust when local actors retain the capacity to respond to changing conditions without waiting for centralized direction. The pattern appeared so consistently that it eventually became impossible for me to ignore." },
    { kind: "visual", node: <IntroFigure fig="network" /> },
    { kind: "h", text: "From consumers to participants", kicker: "Participation" },
    { kind: "p", text: "This realization ultimately led me toward distributed energy systems. What fascinated me was never the hardware itself. Solar panels, batteries, microgrids, and distributed control systems are undeniably important, but they were never the central idea. They represented something larger. They embodied a shift in the relationship between individuals and the systems that serve them. For much of modern history, people have interacted with essential systems primarily as consumers. Energy is consumed. Information is consumed. Resources are consumed. Participation in the operation of those systems is often minimal or entirely absent. Distributed energy resources suggested an alternative possibility. They transformed individuals, buildings, and communities from passive recipients into active participants. The significance of that transformation extends well beyond energy. It alters the distribution of agency itself." },
    { kind: "visual", node: <IntroFigure fig="participant" /> },
    { kind: "h", text: "Equity is a systems requirement", kicker: "Equity" },
    { kind: "p", text: "This perspective has also shaped my understanding of equity. Sustainability and equity are frequently discussed as separate concerns, as though one can be achieved independently of the other. My own experience has led me to the opposite conclusion. Systems that concentrate benefits while distributing risks rarely remain stable over extended periods of time. Likewise, systems that expand prosperity by degrading the ecological conditions upon which future prosperity depends ultimately undermine themselves. Equity is not simply a moral aspiration layered on top of technical progress. It is a systems requirement. The distribution of resources influences the distribution of opportunity, and the distribution of opportunity influences who is able to participate meaningfully in shaping the future. Resilience accessible only to the privileged is not resilience. Sustainability available only to affluent communities is not sustainability. A transition that leaves large portions of humanity behind cannot reasonably be described as successful." },
    { kind: "p", text: "This is why I have never been particularly persuaded by attempts to separate environmental questions from social ones. The distinction often appears more administrative than real. Environmental degradation disproportionately affects those with the fewest resources to adapt. Access to energy influences access to economic opportunity. Infrastructure influences health outcomes. Educational opportunity shapes participation in civic and economic life. Again and again, seemingly separate challenges reveal themselves to be intertwined manifestations of larger patterns. The question is not merely how to optimize individual systems. The question is how to design systems whose success becomes inseparable from broader human flourishing." },
    { kind: "visual", node: <IntroFigure fig="equity" /> },
    { kind: "h", text: "Idealism is not naivety", kicker: "Idealism" },
    { kind: "p", text: "The older I become, the more frequently I encounter the accusation that such aspirations are idealistic. The observation is usually intended as both compliment and criticism. I have never found it particularly troubling because the distinction between idealism and naivety has always seemed important. Naivety assumes that problems will somehow resolve themselves. Idealism begins from the recognition that current conditions are insufficient and asks whether alternatives might be possible. Throughout history, many of the ideas we now consider self-evident once appeared impractical or unrealistic. Universal education, environmental protection, scientific inquiry, democratic participation, and renewable energy all spent considerable periods of time being dismissed as unattainable, economically irrational, or incompatible with prevailing assumptions. The more interesting question is not whether an idea is idealistic. The more important question is whether it remains attentive to evidence, willing to adapt, and capable of confronting reality without surrendering its aspirations." },
    { kind: "quote", quote: "Naivety assumes that problems will somehow resolve themselves. Idealism begins from the recognition that current conditions are insufficient and asks whether alternatives might be possible.", context: "Idealism is not naivety" },
    { kind: "h", text: "The alibi of human nature", kicker: "Human nature" },
    { kind: "p", text: "One argument I have never found persuasive is the tendency to invoke human nature as an explanation for human failure. The reasoning appears circular. If human beings are capable of imagining systems that are more just, resilient, compassionate, and sustainable than those presently in existence, then the capacity to imagine such possibilities must itself be part of human nature. We possess an unusual ability to evaluate ourselves against standards we have not yet achieved. We can imagine futures that differ from the present, recognize shortcomings in existing arrangements, and modify our behavior accordingly. This recursive capacity for self-assessment may be one of the defining characteristics of our species. It is also the foundation upon which every meaningful form of progress rests. Humanity's greatest achievements have rarely emerged from contentment with existing circumstances. They have emerged from dissatisfaction paired with imagination." },
    { kind: "h", text: "The future remains unfinished", kicker: "Two north stars" },
    { kind: "p", text: "For this reason, I remain optimistic despite many of the challenges confronting our world. Not optimistic in the sense that positive outcomes are inevitable. History offers little support for such complacency. Rather, optimistic because the future remains unfinished. The systems we inhabit today are not permanent features of reality. They are expressions of human choices, accumulated over time and embedded within institutions, technologies, infrastructures, and cultural norms. As products of human choice, they remain subject to revision. Whether they will be revised wisely remains uncertain. Yet the capacity exists." },
    { kind: "p", text: "I can trace that capacity back to a fork in the road. I began on this planet a starry eyed, idealistic kid with an insatiable curiosity and a thirst for knowledge, and arrived at that fork as a cheeky Socratic upstart, always challenging the norms of what was acceptable. In my pre-adolescent years I started to learn about the horrific damage we were doing to the planet with our waste and pollution and the haphazard stripping of finite resources, while simultaneously finding myself exposed to resource inequity and global poverty: the irony of the resource curse. Worldwide, people were starving and did not have enough to live on, while we stripped the planet and wasted more than half of what we plundered. That realization, of what we were doing to the planet and simultaneously to our own species, set my course and my life's mission from that point inward: to address how humanity could exist sustainably and in harmony on the planet while equitably living on and distributing renewable resources. I pursued it doggedly through my entire academic career and professional career." },
    { kind: "p", text: "Looking back, that mission resolves into two north stars. The first is a livable planet: a truly sustainable grid that integrates the nexus of water, waste, food, and energy into one circular ecosystem that benefits all humans equally, built by technology and algorithms that empower, coordinate, and orchestrate cooperative and distributed resources, batteries, solar panels, and controllable loads, into market based networks, so that more intermittent renewable electrons can integrate into the grid while the grid itself becomes more distributed and democratized. The second north star sits alongside it, never as an afterthought: empowering the disenfranchised and under resourced, the women and minorities where the imbalance is severe in so many parts of the world. Not feminism per se, but equality, and the recognition of diversity and empathy as a virtue." },
    { kind: "quote", quote: "The whole purpose of renewables is not just sustainability but democratization of resources and social equality and equity.", context: "Two north stars" },
  ],
}

const ESSAY_A: EssayCopy = {
  id: "nature-already-proved-it",
  kicker: "Essay One",
  title: "Nature Already Proved It",
  subtitle: "A mental model of nested networks that run on electrons",
  accent: "emerald",
  blocks: [
    { kind: "h", text: "One pattern, four substrates" },
    { kind: "p", text: "Strip the vocabulary off biology, electrical engineering, computer science, and economics, and the same structure appears each time. The world is a stack of intertwined nexuses of agents that both cooperate and compete, trading in decentralized, distributed, transactive markets whose underlying currency is energy. Every transaction in physical reality is an energy transaction, and the second law of thermodynamics bounds every one of them: energy can be spent, but never fully recovered." },
    { kind: "p", text: "Practiced within equilibrium, these markets stay circular, equitable in their use of resources, and energetically sustainable, because the sun pays the bill from outside our boundary. Practiced outside equilibrium, with costs pushed onto someone else, they turn chaotic and self-destructive for every stakeholder, including the ones doing the pushing." },
    { kind: "p", text: "Humanity, as a social species, is an experiment in whether conscious agents can sustain that equilibrium voluntarily. Nature has run the experiment for hundreds of millions of years, on forest floors and across cell membranes. We were too egotistical to notice." },
    { kind: "quote", quote: "Mycelium, power grids, the internet, and neural networks solve one problem on four different substrates: routing scarce resources and information among many agents without a single point of control.", context: "The same pattern, four substrates" },
    { kind: "p", text: "Underneath each of these systems sits the same set of moves: discover, route, arbitrate, settle, and repair. None of it is passive. Fungal networks are active partners. They forage for nutrients and water, protect roots, and trade what they find for carbon from their host trees, an exchange researchers describe as a biological market, a useful metaphor that scientists continue to debate. Plumbing does not bargain. Fungi do." },
    { kind: "visual", node: <NestedNexusDiagram /> },
    { kind: "p", text: "Between these layers we trade through symbiotic proxies: money, social contagion, chemical gradients, biological signals, and physical potentials. Each is a claim on energy and trust. When a proxy detaches from the electrons and living systems beneath it, the debt does not vanish. It is externalized onto frontline communities, future generations, and the biosphere. If we do not understand the model, it externalizes climate justice and robs the planet." },
    { kind: "h", text: "Worlds inside worlds" },
    { kind: "p", text: "Reality is also nested. Worlds at very different scales mirror and complement one another. In the body, mitochondria, microglia, neurons, synapses, nerves, neurochemicals, and hormones form a decentralized signaling network that resembles a mycelial network in its topology. Information, energy, vascular, lymphatic, immune, and inflammatory systems braid through it, and it meets the outer ecosystem at sensory and microbiome interfaces that can be symbiotic, parasitic, or toxic." },
    { kind: "p", text: "Health at any of these scales is never static perfection. It is dynamic equilibrium: hormesis, in which bounded stress strengthens a system, and variability, with heart rate variability as one of the cleanest examples we can measure. These worlds communicate in part through electrical and electromagnetic signals. Technology can bridge them or break them, and our mental models decide which, by drawing the Venn diagram of where they mirror, complement, and diverge." },
    { kind: "quote", quote: "Autophagy and mitophagy are a circular economy with no externalized cost.", context: "Circularity at the smallest scale" },
    { kind: "p", text: "Symbiosis in dynamic equilibrium, hormesis, and cooperative competition is the healthy reading. Inflammation, dysbiosis, parasitic toxicity, and combustion are what it looks like when the feedback breaks. The circular economy already operates inside every cell: autophagy and mitophagy dismantle what is damaged and return its parts to the energy pathway, a full circle with no externalized cost. Our institutions can learn to do the same." },
  ],
}

const ESSAY_B: EssayCopy = {
  id: "same-electrons",
  kicker: "Essay Two",
  title: "We Are All Trading the Same Electrons",
  subtitle: "Building the plane as it flies, on humility, hidden forces, and the machine we are all inside",
  accent: "amber",
  blocks: [
    { kind: "h", text: "The machine we are all inside" },
    { kind: "p", text: "We have built a machine called the economy, and our survival depends on keeping it moving in the right direction. It runs on an astonishing array of mechanisms that convert potential energy into kinetic energy: capital becomes factories, savings become homes, knowledge becomes medicine, and sunlight becomes food. When it works, it feeds billions of people. When it fails, it fails everyone." },
    { kind: "p", text: "What strikes me is how many of us treat this machine as something we watch rather than something we operate from within. A great deal of ingenuity now goes into betting on its inefficiencies: futures and swaps, options and derivatives, structured credit, factors and alphas and betas, volatility products, private and public markets, commodities and real estate. Much of this is genuinely useful. Markets discover prices, and hedging spreads risk. But it is easy to forget that the people placing the bets are part of the machine they are betting on. There is no seat outside it. The observer is inside the system, every observer is a participant, and every participant is, in some measure, a market maker." },
    { kind: "p", text: "When enough of us profit from the machine's weaknesses without asking whether it still moves in the direction we need, it will drift. We are not passengers on this plane. Collectively, we are building it while it flies." },
    { kind: "quote", quote: "Every bet placed on the machine's inefficiency is placed by a market maker inside the machine.", context: "Observer principle, planetary edition" },
    { kind: "h", text: "One planet, one inexhaustible source" },
    { kind: "p", text: "In the end, we are all trading the same electrons. Every economic activity, whether growing, building, moving, or computing, is paid for in energy, and the second law of thermodynamics governs every transaction: energy can be spent but never fully recovered, and some of its useful work is always lost to heat. On a planet with finite materials and finite room, much of what we do plays out as a zero-sum game. What you consume, I cannot." },
    { kind: "p", text: "But there is one exception, and it lies entirely outside our planetary boundaries. The sun delivers more energy to Earth in a single hour than humanity uses in a year. It is the one truly abundant input to the system, and we have barely begun to harness it. Whether our local and global systems operate in circles, with no cost pushed onto someone else, determines whether that abundance is shared or squandered. Circular systems are resource-equitable and energetically sustainable. Linear systems that externalize their costs grow chaotic and self-destructive for every stakeholder in them." },
    { kind: "p", text: "The game stops being zero-sum the moment we stop fighting over what we have already extracted and start cooperating to harness what arrives for free. That is not a slogan about solar panels. It is a statement about where cooperation pays." },
    { kind: "h", text: "The cost we pushed outside the ledger" },
    { kind: "p", text: "Every ledger has a boundary, and whatever falls outside it is treated as free: a stable climate, healthy soil, clean water, social trust, the long-term health of a community. These are called externalities, a polite word for costs that someone else, or a later generation, will pay." },
    { kind: "p", text: "Pushing a cost outside the ledger does not erase it. It relocates the cost, and the cost often compounds. Worse, it mutes the very signals that would have told the system to correct itself. A stabilizing feedback loop, one that pushes back when we go too far, can quietly become an amplifying one, where each step accelerates the next. Climate scientists call the thresholds where this happens tipping points." },
    { kind: "visual", node: <FeedbackDemo /> },
    { kind: "p", text: "Picture a Rube Goldberg machine of planetary size, in which every component depends on every other in nonlinear ways and efficiency emerges only through trial and error, while the safety brake wears thin from misuse. Whoever is steering, whether institutions, markets, or governments, demands more of its assets than they can deliver. People, ecosystems, and resources have limits. When demand exceeds supply, the machine does not slow gracefully. It fails abruptly, and it fails together." },
    { kind: "h", text: "Hidden forces" },
    { kind: "p", text: "Much of what governs a system cannot be seen from inside it. Physicists inferred dark matter and dark energy not by seeing them, but by observing effects that visible matter alone could not explain. Climate scientists track carbon cycles and tipping points whose thresholds we often recognize only after crossing them. Biologists discovered that mitochondria, once independent organisms, are now inseparable from our cells, and that phages and microbiomes shape our health in ways we are only beginning to map." },
    { kind: "p", text: "The social world works the same way. Consciousness, empathy, compassion, and altruism, along with the chemistry that supports them, bind communities together, yet almost none of it appears on any dashboard. In economics, we have built elaborate abstractions, such as alphas, betas, and factors, that often detach from the behavior of the interconnected, decentralized agents who generate them. Money itself is a shared story that replaced faith and gold as the thing we trust. Like every story, it holds only as long as we keep it honest." },
    { kind: "p", text: "What lives in these hidden places has a name: emergence. The whole behaves in ways no one can predict from the parts, and no single part, however powerful, can control it." },
    { kind: "p", text: "I believe we have damaged these systems by politicking on our worst traits. Tribalism, fear, and certainty, from every direction, crowd out curiosity, critical thinking, scientific debate, and the love of knowledge. Social connection, the very thing that lets us notice hidden forces together, is among the first casualties." },
    { kind: "h", text: "All models are wrong" },
    { kind: "p", text: "The statistician George Box put it plainly: all models are wrong, but some are useful. I would add a corollary: world experts are experts of the world that was. Their models are fitted to the past, and the world they describe has since changed, in part because of those very models." },
    { kind: "p", text: "Our age suffers from hubris, in nearly every field, about how much we claim to understand and explain. It would be laughable if the stakes were not so high. We are drawn to the story of the powerful operator at the controls, the handful of figureheads we credit or blame for the course of history. Yet they are better understood as symptoms of the system than as its masters. They, too, are products of networks we have layered on top of other networks, social and technological, and refused to see as one interconnected whole." },
    { kind: "p", text: "I am sure I have offended experts in almost every field with these words. If you are still reading, I owe you clarity. I do not claim to know more than you, or anyone else, about the foundations we have built. I am asking only for a little humility, and for uncertainty to be built in, so that we anticipate the stochastic and sometimes chaotic nature of emergence. Overconfidence, anchoring, and the stories we tell to protect our certainty are intrinsic to how human minds work. If our systems fail to account for them, they will be our undoing." },
    { kind: "p", text: "My own field offers a humble template. In model predictive control, which I spent years applying to energy systems, you assume from the start that your model is wrong and your forecasts are imperfect. You plan over a horizon, execute only the first step, observe what actually happens, and plan again. Accurate predictions are not required. Correction is. A system does not need to be all-knowing. It needs to be self-correcting." },
    { kind: "visual", node: <ReplanDemo /> },
    { kind: "quote", quote: "A system does not need to be all-knowing. It needs to be self-correcting.", context: "Humility by design" },
    { kind: "h", text: "Building the plane as it flies" },
    { kind: "p", text: "We cannot land the plane, redesign it, and take off again. We are building it in flight, and everyone is a passenger. Certain principles therefore stop being optional." },
    { kind: "list", items: [
      { title: "Transparency", body: "Everyone aboard should be able to read the instruments. People cannot correct systems that hide their costs and risks." },
      { title: "Aligned incentives", body: "Those who steer should share the consequences of where the machine goes. When benefits stay private and costs become public, the loop amplifies instead of correcting." },
      { title: "Short feedback loops", body: "The closer a decision is to the consequences it produces, the faster the system learns. This is the deepest argument for distributed, participatory design." },
      { title: "Redundancy and diversity", body: "What looks inefficient in calm weather is what keeps the aircraft flying in a storm." },
      { title: "Humility by design", body: "Build in uncertainty, stress-test for tail events, and assume some part of every model is wrong." },
      { title: "Cooperation", body: "The one inexhaustible source we have is shared by all of us. Tapping it is a collective act." },
    ] },
    { kind: "p", text: "Accountability is the difference between a system that earns trust and one that merely appears trustworthy. The machine will keep moving whether or not we choose a direction. The question is whether we will choose one together, with our eyes open and enough humility to keep correcting course." },
  ],
}

const ESSAYS: EssayCopy[] = [ESSAY_INTRO, ESSAY_A, ESSAY_B]

function KeepReading({ tab, onPick }: { tab: number; onPick: (i: number) => void }) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-semibold">
        {tab > 0 && (
          <button
            type="button"
            onClick={() => onPick(tab - 1)}
            className="text-emerald-700 hover:underline dark:text-emerald-400"
          >
            &larr; {PIECES[tab - 1].label}
          </button>
        )}
        {tab < ESSAYS.length - 1 && (
          <button
            type="button"
            onClick={() => onPick(tab + 1)}
            className="text-emerald-700 hover:underline dark:text-emerald-400"
          >
            {PIECES[tab + 1].label} &rarr;
          </button>
        )}
      </div>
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
            What the forest knows about women, partnership, and the networks that hold living systems together.
          </p>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-cyan-700 transition-transform group-hover:translate-x-1 dark:text-cyan-300" />
      </Link>
    </div>
  )
}

const HASH_TO_TAB: Record<string, number> = {
  "#unfinished": 0,
  "#nature": 1,
  "#electrons": 2,
  "#plane": 2, // legacy anchor from the two-essay layout
}

export function ElectronEssaysSection() {
  const [tab, setTab] = useState(0)

  useEffect(() => {
    const t = HASH_TO_TAB[window.location.hash]
    if (t !== undefined) setTab(t)
  }, [])

  const pick = (i: number) => {
    setTab(i)
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      window.history.replaceState(null, "", `#${PIECES[i].id}`)
    }
  }

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white/95 via-slate-50/70 to-white/95 p-5 shadow-xl backdrop-blur-xl sm:p-8 dark:border-slate-800/90 dark:from-slate-900/90 dark:via-slate-950/75 dark:to-slate-900/90">
        <div className="space-y-5 border-b border-slate-200/70 pb-6 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              Field Notes &bull; Intro + 2 Essays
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
                A series intro and two long form thoughts on one underlying claim: living, technical and economic systems share a distributed pattern, and the failure mode is always the same, costs pushed outside the ledger until the feedback loop runs away.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <SeriesNav active={tab} onSelect={pick} />
        </div>

        <div className="mt-8" role="tabpanel" id={`essay-panel-${tab}`} aria-labelledby={`essay-tab-${tab}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={ESSAYS[tab].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <EssayArticle essay={ESSAYS[tab]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <KeepReading tab={tab} onPick={pick} />
    </div>
  )
}
