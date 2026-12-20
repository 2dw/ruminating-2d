"use client"

import { useState } from "react"

export function ForestToggle() {
  const [evidence, setEvidence] = useState(false)
  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
      active
        ? "border-cyan-700 bg-cyan-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
        : "border-cyan-600/60 text-cyan-800 hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-950/40"
    }`
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-950/50">
      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
        Interactive &bull; The story and the evidence
      </p>
      <svg viewBox="0 0 300 150" className="mt-2 h-auto w-full" role="img" aria-label="Popular hub-tree story versus what the evidence supports">
        <g className="fill-emerald-600 dark:fill-emerald-400">
          <rect x={46} y={44} width={8} height={36} rx={2} />
          <circle cx={50} cy={38} r={24} opacity={0.85} />
          <rect x={246} y={54} width={8} height={24} rx={2} />
          <circle cx={250} cy={48} r={15} opacity={0.85} />
        </g>
        {!evidence ? (
          <>
            <line x1={92} y1={70} x2={208} y2={70} strokeWidth={3} className="stroke-amber-500" />
            <text x={150} y={60} textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">
              carbon and warnings &rarr;
            </text>
          </>
        ) : (
          <>
            <ellipse cx={150} cy={112} rx={42} ry={16} className="fill-amber-500" opacity={0.9} />
            <text x={150} y={116} textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
              fungal partner
            </text>
            <path d="M62 80 Q100 118 112 110" fill="none" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
            <path d="M112 100 Q95 88 76 82" fill="none" strokeWidth={2.5} className="stroke-amber-500" />
            <path d="M238 84 Q200 118 188 110" fill="none" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
            <path d="M188 100 Q205 88 224 84" fill="none" strokeWidth={2.5} className="stroke-amber-500" />
            <text x={150} y={143} textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">
              carbon &harr; nutrients and water
            </text>
          </>
        )}
      </svg>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <button type="button" aria-pressed={!evidence} onClick={() => setEvidence(false)} className={pill(!evidence)}>
          The popular story
        </button>
        <button type="button" aria-pressed={evidence} onClick={() => setEvidence(true)} className={pill(evidence)}>
          What the evidence supports
        </button>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {evidence
          ? "Each tree trades carbon for nutrients and water with its fungal partners. Apparent sharing may come from these exchanges."
          : "The popular story: an old tree sends resources and warnings directly to its seedlings through the fungal network."}
      </p>
    </div>
  )
}
