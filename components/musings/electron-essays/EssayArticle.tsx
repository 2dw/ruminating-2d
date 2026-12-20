import type { ReactNode } from "react"
import { Compass } from "lucide-react"
import { EssayPullQuote } from "@/components/musings/EssayPullQuote"

/**
 * Shared renderer for the field note essays.
 * Blocks keep the prose in plain order so the copy is easy to proofread, and
 * visuals can be dropped between paragraphs without touching the markup.
 */

export type EssayBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string; kicker?: string }
  | { kind: "quote"; quote: string; context: string }
  | { kind: "list"; items: { title: string; body: string }[] }
  | { kind: "visual"; node: ReactNode }

const KICKER_COLOR: Record<EssayCopy["accent"], string> = {
  green: "text-green-600 dark:text-green-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  amber: "text-amber-700 dark:text-amber-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
}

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
        <p className="font-serif text-sm italic text-slate-600 sm:text-base dark:text-slate-400">{essay.subtitle}</p>
      </div>

      <div className="mx-auto max-w-3xl space-y-5 font-serif text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
        {essay.blocks.map((block, i) => {
          switch (block.kind) {
            case "p":
              return <p key={i}>{block.text}</p>
            case "h":
              return (
                <div key={i}>
                  {block.kicker && (
                    <p className={`pt-6 font-mono text-xs uppercase tracking-wider ${KICKER_COLOR[essay.accent]}`}>
                      {block.kicker}
                    </p>
                  )}
                  <h4 className={`${block.kicker ? "mt-1" : "pt-6"} font-serif text-xl font-bold text-slate-900 sm:text-2xl dark:text-white`}>
                    {block.text}
                  </h4>
                </div>
              )
            case "quote":
              return (
                <EssayPullQuote key={i} quote={block.quote} context={block.context} accent={essay.accent} align="left" />
              )
            case "list":
              return (
                <ul key={i} className="space-y-3 border-l-2 border-slate-200 pl-5 dark:border-slate-800">
                  {block.items.map((it) => (
                    <li key={it.title}>
                      <strong className="text-slate-900 dark:text-white">{it.title}.</strong> {it.body}
                    </li>
                  ))}
                </ul>
              )
            case "visual":
              return (
                <div key={i} className="not-prose font-sans">
                  {block.node}
                </div>
              )
          }
        })}
      </div>
    </article>
  )
}
