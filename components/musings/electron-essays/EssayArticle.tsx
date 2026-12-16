import { Compass } from "lucide-react"
import { EssayPullQuote } from "@/components/musings/EssayPullQuote"

/**
 * Shared renderer for the field note essays.
 * Blocks keep the prose in plain order so the copy is easy to proofread and
 * to lift into a sibling draft without touching markup.
 */

export type EssayBlock =
  | { kind: "p"; text: string }
  | { kind: "quote"; quote: string; context: string }

export interface EssayCopy {
  id: string
  kicker: string
  title: string
  subtitle: string
  accent: "green" | "emerald" | "amber" | "cyan"
  blocks: EssayBlock[]
}

export function EssayArticle({ essay }: { essay: EssayCopy }) {
  return (
    <article id={essay.id} className="scroll-mt-24 space-y-6">
      <div className="mx-auto max-w-3xl space-y-3 text-center">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          <Compass className="h-3.5 w-3.5" />
          {essay.kicker}
        </span>
        <h3 className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
          {essay.title}
        </h3>
        <p className="font-serif text-sm italic text-slate-600 sm:text-base dark:text-slate-400">
          {essay.subtitle}
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-5 font-serif text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
        {essay.blocks.map((block, i) =>
          block.kind === "p" ? (
            <p key={i}>{block.text}</p>
          ) : (
            <EssayPullQuote
              key={i}
              quote={block.quote}
              context={block.context}
              accent={essay.accent}
              align="left"
            />
          ),
        )}
      </div>
    </article>
  )
}
