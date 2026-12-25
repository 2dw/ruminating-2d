import { Feather } from "lucide-react"
import Link from "next/link"
import { EssayArticle, type EssayCopy } from "@/components/musings/electron-essays/EssayArticle"
import { SeedToSphereVisual } from "@/components/musings/electron-essays/SeedToSphereVisual"
import { ForestToggle } from "@/components/musings/terrestrial-nexuses/ForestToggle"
import { SeriesNav } from "@/components/musings/SeriesNav"

/**
 * Child page content for /professional/musings/terrestrial-nexuses.
 *
 * A thought piece on equity, leadership, and what forest ecology does and does
 * not support. The seed-to-sphere visual shows how a network of exchange grows.
 */

const ESSAY_C: EssayCopy = {
  id: "what-the-forest-knows",
  kicker: "Field Note Three",
  title: "Terrestrial Nexuses",
  subtitle: "What the forest knows about women, partnership, and the networks that hold living systems together",
  accent: "cyan",
  blocks: [
    { kind: "h", text: "People who measured success differently" },
    { kind: "p", text: "My role models span every age group, culture, and continent. They include Wangari Maathai, Greta Thunberg, Malala Yousafzai, and Melinda French Gates. What they share is the ability to imagine a world whose goal is not only GDP but harmony with one another and with the environment." },
    { kind: "p", text: "Maathai embodied that vision most completely for me. She used her education to return to Kenya and launch the Green Belt Movement. The movement reforested degraded land while empowering generations of women to confront inequality and the effects of climate injustice across Africa. In 2004 she became the first African woman to receive the Nobel Peace Prize. She did not wait for institutions to act. She planted trees, trained women, and built something that outlasted her." },
    { kind: "p", text: "Her work leaves me with a simple question. Why does so much of the world still overlook the people most capable of changing it?" },
    { kind: "quote", quote: "Why does so much of the world still overlook the people most capable of changing it?", context: "The question underneath" },
    { kind: "h", text: "It points in one direction" },
    { kind: "p", text: "The research is broad. Project Drawdown ranked educating girls sixth among the hundred most effective climate solutions in its 2017 edition, ahead of rooftop solar, with roughly 60 gigatons of avoided emissions by 2050. Drawdown divides the combined impact of girls' education and family planning evenly between the two. The United Nations has documented the effect of educating girls across nearly every Sustainable Development Goal, from health and economic growth to governance. World Bank analysis estimates that limiting girls' education costs the global economy trillions of dollars in lost lifetime earnings. A large body of research on organizations also suggests that diverse teams, including those with more women, tend to perform better, though researchers continue to debate the size of that effect." },
    { kind: "p", text: "The pattern is consistent. When a woman is educated and has access to markets, the return to her family, her community, and the planet exceeds what any individual could achieve alone. She reinvests locally, and local reinvestment compounds into regional resilience. This is not charity. It is one of the highest-return investments any society can make." },
    { kind: "h", text: "The distance between knowing and doing" },
    { kind: "p", text: "Despite that evidence, women in developing countries still face institutional and cultural barriers that keep them from reaching their potential. The efforts that exist to open doors are either nearly unreachable or depend on a fragile flow of donations through bootstrapped grassroots organizations." },
    { kind: "p", text: "Those organizations do remarkable work. Institutional failure and bureaucracy have pushed many of them to become fundraisers first and educators second, and a donation-based model is far from self-sustaining. Yet the women they serve gain capabilities from a culturally grounded, bottom-up starting point. That approach avoids imposing a Western template and lets them lead solutions that fit their own environment and culture. It is the part worth protecting and amplifying." },
    { kind: "h", text: "What the forest actually teaches" },
    { kind: "p", text: "In the popular story, the oldest trees are hubs that hold a forest together through vast root systems linked by fungal networks moving resources and messages among hundreds of neighbors. It is a beautiful image, and I have leaned on it for years." },
    { kind: "p", text: "The science has since grown more careful, and the careful version is more instructive. Several recent reviews find that the strongest claims about old trees preferentially passing carbon and warning signals to their offspring through fungal networks are not well supported by field evidence. The evidence does support a different picture. Mycorrhizal fungi are active partners rather than passive plumbing. They forage the soil for nutrients and water, protect roots from pathogens, and trade what they find for carbon that the tree fixes through photosynthesis. Much of the apparent sharing among trees may come from each tree trading with its fungal partners rather than from gifts passed from tree to tree. Researchers have described this exchange as a biological market, a useful metaphor that scientists continue to debate and refine." },
    { kind: "visual", node: <ForestToggle /> },
    { kind: "p", text: "I find the revised picture more compelling, not less. A forest does not thrive because one tree is generous. It thrives because many species, in partnership with their fungi, exchange what each does best, and because diversity and redundancy keep the whole system standing when conditions change. Resilience comes from mutual benefit rather than from a hero at the center." },
    { kind: "h", text: "Leadership as partnership" },
    { kind: "p", text: "That lesson changes how I think about leadership. The most durable leaders are not isolated trunks. They are nodes in networks of exchange who strengthen the people around them and gain strength in return. A woman who is educated, trusted, and connected does more than succeed. She becomes a keystone. She holds a community together, carries knowledge across generations, and links ideas that would otherwise never meet." },
    { kind: "p", text: "When those leaders connect with one another, something larger emerges. Local ideas find overlapping goals, and those overlaps weave communities into a larger web. The water, waste, food, and energy systems that so often compete begin to reinforce one another. The same logic applies to a circular economy in which one community's waste becomes another's resource." },
    { kind: "p", text: "None of that is an altruistic handout or charity. It is market creation. Connect the people doing the work with entrepreneurs, with institutions that carry responsibility mandates, and with financial institutions and education providers seeking long-term vested partners. Knowledge and tool transfer then begins to flow in both directions. Align social and environmental incentives with market incentives, and the result is a mutual win for the planet instead of another externalized cost." },
    { kind: "h", text: "Nurturing the whole canopy" },
    { kind: "p", text: "The goal is not to rescue half the sky. It is to recognize that half the sky already holds up the other half, and to build a world that stops overlooking that fact. When women are educated and empowered at scale, local needs are met and local solutions cascade into global impact for the environment, for society, and for the survival of our species." },
    { kind: "p", text: "The other field notes make the same argument in a different register. The sun is the only electron source outside our planetary boundary. Each other is the largest one inside it. Every network in this essay is a transactive electron market under a different name, and the one we have spent the longest refusing to price is sitting in plain sight." },
    { kind: "p", text: "The forest has known this for hundreds of millions of years. The question is whether we will learn it in time." },
  ],
}

export function TerrestrialNexusesSection() {
  return (
    <div className="space-y-14">
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white/95 via-slate-50/70 to-white/95 p-5 shadow-xl backdrop-blur-xl sm:p-8 dark:border-slate-800/90 dark:from-slate-900/90 dark:via-slate-950/75 dark:to-slate-900/90">
        <div className="space-y-5 border-b border-slate-200/70 pb-6 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-300 bg-cyan-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300">
              Field Note &bull; Essay + Interactive Visual
            </span>
            <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              Education &bull; Networks &bull; Nexus
            </span>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-700 dark:border-cyan-600/40 dark:text-cyan-300">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
                Terrestrial Nexuses
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                A third field note on what a forest teaches about partnership, and on what happens when a network of people begins to exchange what each does best.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <SeriesNav active={3} />
        </div>

        <div className="mt-10 space-y-14">
          <EssayArticle essay={ESSAY_C} />

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              The network, growing
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
          </div>

          <SeedToSphereVisual />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5 border-t border-slate-200/70 pt-6 text-sm font-semibold dark:border-slate-800/70">
          <Link
            href="/professional/musings/electrons-connecting-mental-models#electrons"
            className="text-emerald-700 hover:underline dark:text-emerald-400"
          >
            &larr; 1c · We Are All Trading the Same Electrons
          </Link>
          <Link href="/professional/musings#deep-dives" className="text-cyan-700 hover:underline dark:text-cyan-400">
            All field notes
          </Link>
        </div>
      </div>
    </div>
  )
}
