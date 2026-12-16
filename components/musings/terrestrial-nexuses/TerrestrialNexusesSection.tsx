import { Feather } from "lucide-react"
import { EssayArticle, type EssayCopy } from "@/components/musings/electron-essays/EssayArticle"
import { SeedToSphereVisual } from "@/components/musings/electron-essays/SeedToSphereVisual"

/**
 * Child page content for /professional/musings/terrestrial-nexuses.
 *
 * Converted from an old business pitch into a pure thought piece:
 * no platform language, no asks, no "mother trees" phrasing.
 * The interactive visual is inspired by section 2 of the original
 * pitch (network growth from a single seed outward) and nothing else.
 */

const ESSAY_C: EssayCopy = {
  id: "half-a-species",
  kicker: "Field Note Three",
  title: "Terrestrial Nexuses",
  subtitle: "Half a species as untapped potential energy, and what a network does when it starts converting it",
  accent: "cyan",
  blocks: [
    {
      kind: "p",
      text: "Across all age groups, cultures and continents, my role models share one ability: to envision a world where the goal was never just GDP, but harmony with each other and with the environment. Wangari Maathai took her education and her resources back to Kenya and started a green belt movement that reforested an ecosystem and empowered generations of women to follow her into the fight against inequality and climate injustice across a continent. Greta Thunberg, Malala Yousafzai, Melinda Gates, the same instinct at different scales: aim the work at the whole system, not the quarter.",
    },
    {
      kind: "p",
      text: "The research on this stopped being controversial decades ago. When a woman is educated and empowered, the returns that accrue to her family, her community and the planet are quantifiably larger than what any individual could achieve alone. Project Drawdown ranks female education and access to resources second only to food production and waste as a lever on climate. The United Nations finds the same effect rippling across virtually every sustainable development goal, environmental, social, institutional health and governance. The World Bank puts the cost of not educating and resourcing women at trillions of dollars of foregone global development.",
    },
    {
      kind: "quote",
      quote:
        "The argument that growth must be the focal point to lift all boats ignores the fact that we have already been paying, for generations, for the boats we left at the dock.",
      context: "Brass tacks",
    },
    {
      kind: "p",
      text: "So the honest picture is this. Half a species is constantly in an uphill battle against obstacles that inhibit its ability to reach its full potential and add more value to the planet than the sum of its parts. The efforts already doing that work are either almost unreachable for the women who need them, walled off behind institutional and cultural barriers, or dependent on a piecemeal drip of donations through bootstrapped grassroots campaigns. Well intended, not self sustaining. Institutional failure and bureaucracy forced community organizers to become fundraising charities.",
    },
    {
      kind: "p",
      text: "And yet the solutions that actually hold are bottom up, culturally sensitive and non prescriptive, led by the women living the problem in their own environment and culture. They are not asking for a westernized template. They are asking for the same things any operator needs: capital, tools, mentorship, and a market that will meet them as partners instead of beneficiaries.",
    },
    {
      kind: "p",
      text: "Picture that movement growing instead of grinding. Each person starts with an idea measured in a real environmental or social goal. Mentorship, technology and financial resources push it outward, and leadership grows with it. As the network widens it discovers overlaps between goals, and those overlaps interconnect communities until the water, waste, food and energy nexus starts to close and the circular economy stops being a slogan. Keep widening and it becomes a global network of people who have invested in the planet as an interconnected community, espousing social equality and environmental justice.",
    },
    {
      kind: "quote",
      quote:
        "None of that is an altruistic handout. It is market creation, run the same way every healthy nexus runs: coopetition inside a shared equilibrium.",
      context: "Input side",
    },
    {
      kind: "p",
      text: "None of it is charity either. Connect the people doing the work with the entrepreneurs, the institutions carrying responsibility mandates, the financial institutions and the education providers who are looking for long term vested partners, and knowledge and tool transfer starts flowing in both directions. Organically nurturing and unleashing that intelligence and capability is not a handout; it has a butterfly effect, solving local needs that cascade into global impact for the environment, society and the survival of our species at large. Align social and environmental incentives with market incentives, and you get a mutual win for the planet instead of another externalized cost.",
    },
    {
      kind: "p",
      text: "This is the same argument as the other two field notes, wearing different clothes. The sun is the only electron source outside our planetary boundary. Each other is the largest one inside it. Every network in this essay is a transactive electron market under a different name, and the one we have spent the longest refusing to price in is sitting in plain sight: half a species that was never given the exchange.",
    },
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
                The third field note: the machine from essay two has an input side, and this is what it looks
                like when the network starts converting what was always sitting in the cabin.
              </p>
            </div>
          </div>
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
      </div>
    </div>
  )
}
