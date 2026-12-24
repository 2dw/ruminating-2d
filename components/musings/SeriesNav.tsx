"use client"

import Link from "next/link"

/**
 * The four pieces of the series, in reading order: 1a, 1b and 1c live as
 * tabs on the Electrons page, piece 2 is the Terrestrial Nexuses page.
 * With onSelect the strip drives the tabs (role=tablist); without it, it
 * renders plain links so piece 2 can jump back to any essay by hash.
 */

export const PIECES = [
  {
    id: "unfinished",
    label: "1a · The Unfinished Future",
    short: "The Unfinished Future",
    href: "/professional/musings/electrons-connecting-mental-models#unfinished",
  },
  {
    id: "nature",
    label: "1b · Nature Already Proved It",
    short: "Nature Already Proved It",
    href: "/professional/musings/electrons-connecting-mental-models#nature",
  },
  {
    id: "electrons",
    label: "1c · We Are All Trading the Same Electrons",
    short: "We Are All Trading the Same Electrons",
    href: "/professional/musings/electrons-connecting-mental-models#electrons",
  },
  {
    id: "terrestrial",
    label: "2 · Terrestrial Nexuses",
    short: "Terrestrial Nexuses",
    href: "/professional/musings/terrestrial-nexuses",
  },
]

const chip = (active: boolean) =>
  `rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
    active
      ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950"
      : "border-emerald-500/60 text-emerald-800 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
  }`

export function SeriesNav({ active, onSelect }: { active: number; onSelect?: (i: number) => void }) {
  if (onSelect) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label="Pieces of the series" className="flex flex-wrap gap-3">
          {PIECES.slice(0, 3).map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`essay-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`essay-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => onSelect(i)}
              className={chip(active === i)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <Link href={PIECES[3].href} className={chip(active === 3)}>
          {PIECES[3].label}
        </Link>
      </div>
    )
  }

  return (
    <nav aria-label="Pieces of the series" className="flex flex-wrap gap-3">
      {PIECES.map((p, i) =>
        i === active ? (
          <span key={p.id} aria-current="page" className={chip(true)}>
            {p.label}
          </span>
        ) : (
          <Link key={p.id} href={p.href} className={chip(false)}>
            {p.label}
          </Link>
        )
      )}
    </nav>
  )
}
