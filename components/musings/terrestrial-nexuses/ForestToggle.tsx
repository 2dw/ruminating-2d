"use client"

import { useState } from "react"

/**
 * Popular story versus evidence, drawn honestly: the popular version bridges
 * the trees through a fungal network; the evidence version shows each tree
 * trading with the fungi around its own roots, with no tree-to-tree bridge.
 */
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
      <svg viewBox="0 0 300 168" className="mt-2 h-auto w-full" role="img" aria-label="Popular hub-tree story versus what the evidence supports">
        {/* the two trees, always present */}
        <g className="fill-emerald-600 dark:fill-emerald-400">
          <rect x="46" y="44" width="8" height="36" rx="2" />
          <circle cx="50" cy="38" r="24" opacity="0.85" />
          <rect x="246" y="54" width="8" height="24" rx="2" />
          <circle cx="250" cy="48" r="15" opacity="0.85" />
        </g>
        {/* roots into the soil */}
        <g className="stroke-emerald-700/70 dark:stroke-emerald-500/70" strokeWidth="1.6" fill="none">
          <path d="M50 80 L42 94 M50 80 L58 94 M50 80 L50 96" />
          <path d="M250 78 L244 90 M250 78 L256 90 M250 78 L250 92" />
        </g>
        {/* soil line */}
        <line x1="16" y1="88" x2="284" y2="88" strokeDasharray="3 5" className="stroke-slate-300 dark:stroke-slate-600" />

        {!evidence ? (
          /* popular story: one fungal bridge carrying everything tree to tree */
          <g className="transition-opacity duration-500" style={{ opacity: 1 }}>
            <g className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" fill="none">
              <path d="M62 96 Q150 128 238 96" />
              <path d="M84 104 Q100 116 96 126" strokeWidth="1.2" />
              <path d="M132 116 Q142 128 136 138" strokeWidth="1.2" />
              <path d="M170 117 Q182 127 178 138" strokeWidth="1.2" />
              <path d="M214 105 Q226 116 222 126" strokeWidth="1.2" />
            </g>
            <text x="150" y="146" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-300">
              fungal network
            </text>
            <line x1="96" y1="108" x2="204" y2="108" strokeWidth="2.5" strokeDasharray="7 6" className="animate-[flow-dash_1.4s_linear_infinite] stroke-amber-500" />
            <polygon points="204,104 212,108 204,112" className="fill-amber-500" />
            <text x="150" y="100" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              carbon and warnings &rarr;
            </text>
          </g>
        ) : (
          /* evidence: two separate exchanges, no bridge between the trees */
          <g className="transition-opacity duration-500" style={{ opacity: 1 }}>
            {/* each tree's own fan of hyphae */}
            <g className="stroke-emerald-600/80 dark:stroke-emerald-400/80" strokeWidth="1.4" fill="none">
              <path d="M50 96 Q44 112 30 122 M50 96 Q52 116 44 132 M50 96 Q58 112 62 128 M50 96 Q66 108 76 118 M50 96 Q36 106 24 104" />
              <path d="M250 92 Q246 106 236 114 M250 92 Q252 110 248 124 M250 92 Q258 106 264 120 M250 92 Q266 104 276 112 M250 92 Q238 102 228 100" />
            </g>
            {/* the two separate trades */}
            <g strokeWidth="2" fill="none">
              <line x1="58" y1="94" x2="70" y2="112" className="stroke-amber-500" markerEnd="url(#ft-arrow)" />
              <line x1="74" y1="116" x2="62" y2="100" className="stroke-emerald-600 dark:stroke-emerald-400" markerEnd="url(#ft-arrow-em)" />
              <line x1="242" y1="92" x2="230" y2="110" className="stroke-amber-500" markerEnd="url(#ft-arrow)" />
              <line x1="226" y1="114" x2="238" y2="98" className="stroke-emerald-600 dark:stroke-emerald-400" markerEnd="url(#ft-arrow-em)" />
            </g>
            <text x="70" y="146" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              trades with its own soil fungi
            </text>
            <text x="230" y="146" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              trades with its own soil fungi
            </text>
          </g>
        )}

        <defs>
          <marker id="ft-arrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="#f59e0b" />
          </marker>
          <marker id="ft-arrow-em" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="#059669" />
          </marker>
        </defs>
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
          ? "Each tree trades carbon for nutrients and water with the fungi around its own roots. What looks like sharing between trees may come from these separate exchanges."
          : "The popular story is that an old tree sends resources and warnings directly to its seedlings through the fungal network."}
      </p>
    </div>
  )
}
