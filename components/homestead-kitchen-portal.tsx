"use client"

import { Fragment, useMemo, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  Sparkles,
  Layers,
  Play,
  Download,
  FileText,
  Calculator,
  Compass,
  Sprout,
  ExternalLink,
  ZoomIn,
  CheckCircle2,
  Atom,
  Eye,
  Maximize2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ASSETS_BASE } from "@/lib/assets"
import { resizedImageUrl } from "@/lib/image-url"

interface HomesteadKitchenPortalProps {
  onJumpToCluster?: (clusterId: string) => void
  focusedCluster?: string | null
  /** Star clusters from the project config, used to build the quick-jump pills. */
  clusters?: { id: string; label: string; group?: string }[]
}

const CHEESE_VIDEO_URL = new URL(
  encodeURI("projects/edible science experiments/Secret_to_Melty_Cheese.mp4"),
  ASSETS_BASE,
).toString()

const CHEESE_INFOGRAPHIC_URL = new URL(
  encodeURI("projects/edible science experiments/DIY melty cheese infographic.png"),
  ASSETS_BASE,
).toString()

// The raw infographic PNG weighs several megabytes, so every on-page use goes
// through Cloudflare's on-the-fly resizer instead.
const CHEESE_INFOGRAPHIC_PREVIEW = resizedImageUrl(CHEESE_INFOGRAPHIC_URL, { width: 1400, quality: 85 })
const CHEESE_INFOGRAPHIC_FULL = resizedImageUrl(CHEESE_INFOGRAPHIC_URL, { width: 2400, quality: 90 })

const CHEESE_PDF_URL = new URL(
  encodeURI("projects/edible science experiments/Cheese_Sauce_Science.pdf"),
  ASSETS_BASE,
).toString()

/** Tooltip notes keyed by cluster id for the quick-jump pills. */
const CLUSTER_DESCS: Record<string, string> = {
  "homestead-highlights": "Four headline homestead photographs",
  "broccoli-2012": "Stanford cotyledons & brassica ontogeny",
  "broccoli-2018-spring": "Spring 2018 rosette development",
  "broccoli-winter-2018-2019": "Overwintered frost-sweetened heads",
  "broccoli-2019-fall": "Autumn vegetative & harvest frames",
  "broccoli-2024-spring": "2024 sprouts & bolting stems",
  "brussel-sprouts": "Spiraling axillary buds & frost-sweetened heads",
  "gai-lan": "Chinese broccoli flowering shoots",
  "kohlrabi": "Swollen bulbous stems & alien geometry",
  "arugula": "Peppery wild-type rosettes",
  "moringa-canopy": "Winged seeds & drumstick tree canopy",
  "purslane-forage": "Succulent omega-3 & wild greens",
  "flavor-bombs-basil": "Sweet Genovese foliage in full sun",
  "flavor-bombs-alliums": "Scapes, bulbs & crisp celery leaves",
  "flavor-bombs-herbs": "Fenugreek, toothache tingling & hardy herbs",
  "shishito": "Glossy pods for high-heat blistering",
  "pollinees-mutualisms": "Solitary bees & hoverfly mutualisms",
  "northern-forays": "Wild polypores & chanterelles",
  "oyster-blocks": "Fruiting oyster blocks on sawdust",
  "king-oyster": "Pleurotus eryngii flushes",
  "sf-magic-gift": "Wild giant run two miles home from the park",
  "kitchen-alchemy": "Sodium citrate & casein emulsions",
}

/** Leading emoji from a cluster label, falling back to a generic marker. */
function clusterIcon(label: string) {
  const match = label.match(/^(\p{Extended_Pictographic}[\uFE0F\u200D]*)\s*/u)
  return match ? match[1] : "✦"
}

/** Cluster label with its leading emoji stripped. */
function clusterName(label: string) {
  return label.replace(/^\p{Extended_Pictographic}[\uFE0F\u200D]*\s*/u, "")
}

export function HomesteadKitchenPortal({
  onJumpToCluster,
  focusedCluster,
  clusters = [],
}: HomesteadKitchenPortalProps) {
  // Living ecosystem notes lead: cultivation is the heart of this project and
  // must never hide behind the kitchen experiments.
  const [activeTab, setActiveTab] = useState<"video" | "infographic" | "biology">("biology")
  const [cheeseWeight, setCheeseWeight] = useState<number>(200)
  const [showLightbox, setShowLightbox] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // Cluster pills bucketed by group so each foray reads as its own labelled run.
  const pillGroups = useMemo(() => {
    if (clusters.length === 0) return [] as [string, typeof clusters][]
    const groups = new Map<string, typeof clusters>()
    for (const cl of clusters) {
      const key = cl.group ?? ""
      const bucket = groups.get(key)
      if (bucket) bucket.push(cl)
      else groups.set(key, [cl])
    }
    return Array.from(groups.entries())
  }, [clusters])

  // Chelation ratio calculations (standard food science: ~93% liquid, ~3.0% sodium citrate)
  const liquidVolume = Math.round(cheeseWeight * 0.93)
  const citrateWeight = (cheeseWeight * 0.03).toFixed(1)

  return (
    <section className="mb-16 mt-8">
      {/* Portal Header */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-900/40 bg-gradient-to-br from-slate-950 via-[#0a1512] to-slate-900 p-6 text-slate-100 shadow-2xl sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800/30 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 items-center rounded-full bg-emerald-500/10 px-2.5 text-[11px] font-semibold tracking-wider text-emerald-400 border border-emerald-500/20">
                  <Sprout className="mr-1.5 h-3.5 w-3.5" />
                  LIVING GUILD & LABORATORY BENCH
                </span>
                <span className="text-xs font-mono text-slate-400">PERMACULTURE ↔ BIOPHYSICS</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl font-serif">
                Mad Scientist&apos;s Homesteading Lab
              </h2>
              <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
                Growing food as a systems practice: Stanford Farm brassica ontogeny, drought-resilient moringa and
                succulent purslane, wild fungal forays and indoor fruiting blocks, then the kitchen bench where sodium
                citrate chelation turns stubborn curds into silky emulsions.
              </p>
            </div>

            {/* Stage Selector Tabs: cultivation leads, kitchen follows */}
            <div className="flex flex-wrap items-center rounded-xl bg-slate-900/80 p-1 border border-slate-700/60 shadow-inner">
              <button
                type="button"
                onClick={() => setActiveTab("biology")}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200",
                  activeTab === "biology"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60",
                )}
              >
                <Sprout className="h-3 w-3" />
                Garden Guild Notes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("video")}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200",
                  activeTab === "video"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60",
                )}
              >
                <Play className="h-3 w-3" />
                Lab Bench & Chelation
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("infographic")}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200",
                  activeTab === "infographic"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60",
                )}
              >
                <Layers className="h-3 w-3" />
                Infographic & Ratio Bench
              </button>
            </div>
          </div>

          {/* Quick-Jump Cluster Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1">
            <span className="text-[11px] font-mono text-slate-400 mr-1 flex items-center gap-1">
              <Compass className="h-3 w-3 text-emerald-400" />
              CONSTELLATION EPOCHS:
            </span>
            {pillGroups.map(([groupLabel, groupClusters], groupIndex) => (
              <Fragment key={groupLabel || "ungrouped"}>
                {groupIndex > 0 && (
                  <span className="h-4 w-px bg-slate-700/70" aria-hidden="true" />
                )}
                {groupClusters.map((cl) => {
                  const isSelected = focusedCluster === cl.id
                  const desc = CLUSTER_DESCS[cl.id]
                  return (
                    <button
                      key={cl.id}
                      type="button"
                      onClick={() => onJumpToCluster?.(cl.id)}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-all border",
                        isSelected
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-sm shadow-emerald-500/30"
                          : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white",
                      )}
                      title={desc ? `${groupLabel} · ${desc}` : groupLabel}
                    >
                      <span>{clusterIcon(cl.label)}</span>
                      <span className="font-medium">{clusterName(cl.label)}</span>
                    </button>
                  )
                })}
              </Fragment>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {/* TAB 1: Lab Video & Molecular Chelation */}
              {activeTab === "video" && (
                <motion.div
                  key="video-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Video Player Card */}
                  <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-xl">
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                      <video
                        src={CHEESE_VIDEO_URL}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                        poster={CHEESE_INFOGRAPHIC_PREVIEW}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        Live Experiment Video: Secret_to_Melty_Cheese.mp4
                      </span>
                      <a
                        href={CHEESE_PDF_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <FileText className="h-3 w-3" />
                        Download PDF Whitepaper
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>

                  {/* Chelation Biochemistry Panel */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-emerald-900/30 bg-slate-900/60 p-5 shadow-xl">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-emerald-400 tracking-wider">
                          CASEIN MICELLE DECONSTRUCTION
                        </span>
                        <Atom className="h-4 w-4 text-emerald-400 animate-spin-slow" />
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-white">
                        The Calcium Chelation Mechanism
                      </h3>
                      <div className="mt-3 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                        <p>
                          <strong className="text-white font-medium">Why Aged Cheese Breaks:</strong> Hard cheeses like sharp cheddar or gruyere bind casein proteins with rigid ionic <code className="text-emerald-300 bg-slate-800/80 px-1 py-0.5 rounded">Ca²⁺</code> phosphate bridges. Heating releases trapped milk fats, but the clumped proteins fail to hold water, causing greasy oil slicks and rubbery curdling.
                        </p>
                        <p>
                          <strong className="text-white font-medium">The Sodium Citrate Swapping:</strong> Trinatrium citrate (<code className="text-emerald-300 bg-slate-800/80 px-1 py-0.5 rounded">Na₃C₆H₅O₇</code>) acts as a powerful calcium chelator. It plucks away <code className="text-emerald-300 bg-slate-800/80 px-1 py-0.5 rounded">Ca²⁺</code> ions and swaps in monovalent <code className="text-emerald-300 bg-slate-800/80 px-1 py-0.5 rounded">Na⁺</code> ions.
                        </p>
                        <p>
                          <strong className="text-white font-medium">Spontaneous Emulsion:</strong> Liberated casein proteins uncoil and expose hydrophilic heads and lipophilic tails, functioning as natural surfactant amphiphiles that suspend melted fats and liquids in a glossy, silky fluid that never splits.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="font-medium text-emerald-300 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          Macro-Friendly Adaptations
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">HIGH-PROTEIN</span>
                      </div>
                      <p className="mt-1 text-slate-400 text-[11px] leading-normal">
                        Using sodium citrate enables creamy sauces from low-fat cheeses, Greek yogurt, or ultra-filtered cottage cheese curd without requiring heavy roux, butter, or flour starches.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: DIY Infographic & Dynamic Calculator */}
              {activeTab === "infographic" && (
                <motion.div
                  key="infographic-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Infographic Visual Card */}
                  <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-3 shadow-xl">
                    <div
                      className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl bg-slate-900"
                      onClick={() => setShowLightbox(true)}
                    >
                      <Image
                        src={CHEESE_INFOGRAPHIC_PREVIEW}
                        alt="DIY Melty Cheese Infographic"
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                        <span className="flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-2 text-xs font-medium text-white shadow-lg">
                          <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
                          Click to Expand Infographic
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between px-1 text-xs text-slate-400">
                      <span>DIY Melty Cheese Infographic & Chelation Protocol</span>
                      <button
                        type="button"
                        onClick={() => setShowLightbox(true)}
                        className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                      >
                        <ZoomIn className="h-3 w-3" />
                        Full Screen
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Ratio Calculator */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-emerald-900/30 bg-slate-900/60 p-5 shadow-xl">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-emerald-400 tracking-wider">
                          PRECISION MEASUREMENT BENCH
                        </span>
                        <Calculator className="h-4 w-4 text-emerald-400" />
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-white">
                        Cheese Sauce Ratio Calculator
                      </h3>
                      <p className="mt-1 text-xs text-slate-300">
                        Adjust target cheese weight to compute the stoichiometric sodium citrate chelation ratio.
                      </p>

                      <div className="mt-4 space-y-4">
                        <div>
                          <div className="flex justify-between text-xs font-medium text-slate-200 mb-1">
                            <span>Target Cheese Weight:</span>
                            <span className="text-emerald-300 font-mono text-sm">{cheeseWeight} g</span>
                          </div>
                          <input
                            type="range"
                            min="50"
                            max="800"
                            step="25"
                            value={cheeseWeight}
                            onChange={(e) => setCheeseWeight(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                            <span>50g (single snack)</span>
                            <span>400g (party dip)</span>
                            <span>800g (big batch)</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                            <span className="text-[10px] font-mono text-slate-400 uppercase">Liquid (Water/Beer/Milk)</span>
                            <div className="mt-1 text-lg font-bold text-white font-mono">{liquidVolume} mL</div>
                            <span className="text-[10px] text-emerald-400">93% by weight</span>
                          </div>
                          <div className="rounded-xl border border-emerald-800/40 bg-emerald-950/30 p-3">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase">Sodium Citrate</span>
                            <div className="mt-1 text-lg font-bold text-emerald-200 font-mono">{citrateWeight} g</div>
                            <span className="text-[10px] text-emerald-400">3.0% chelation dose</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
                      <div className="font-medium text-slate-200 flex items-center gap-1.5 mb-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        Three-Step Procedure
                      </div>
                      <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-400">
                        <li>Dissolve sodium citrate completely in hot liquid over medium-low heat.</li>
                        <li>Gradually add grated cheese in small handfuls, whisking continuously.</li>
                        <li>Maintain heat below simmer (~150°F / 65°C) until glossy and unified.</li>
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: Living Ecosystem & Agronomy Notes */}
              {activeTab === "biology" && (
                <motion.div
                  key="biology-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {/* Fungi Card */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg hover:border-emerald-800/50 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="text-xl">🍄</span>
                      <h4 className="text-sm font-semibold text-white">Fungi & Lignin Degradation</h4>
                    </div>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      *Pleurotus ostreatus* and *eryngii* deploy manganese peroxidases to crack tough lignin polymers in agricultural waste. Cultivated from sawdust blocks and kitchen terrariums to harvest protein-dense flushes.
                    </p>
                    <div className="mt-3 text-[10px] font-mono text-emerald-400/90 border-t border-slate-800 pt-2">
                      SUBSTRATE: HYDRATED LIGNOCELLULOSE
                    </div>
                  </div>

                  {/* Brassica Card */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg hover:border-emerald-800/50 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="text-xl">🥦</span>
                      <h4 className="text-sm font-semibold text-white">Brassica Ontogeny & Glucosinolates</h4>
                    </div>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      Tracking developmental morphology from 2012 Stanford Campus Farm cotyledons through multi-year winter broccoli and spiraling brussels sprouts. Cold weather concentrates cellular sugars to protect foliage.
                    </p>
                    <div className="mt-3 text-[10px] font-mono text-emerald-400/90 border-t border-slate-800 pt-2">
                      PHYTOCHEMISTRY: SULFORAPHANE KINETICS
                    </div>
                  </div>

                  {/* Moringa Card */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg hover:border-emerald-800/50 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="text-xl">🌿</span>
                      <h4 className="text-sm font-semibold text-white">Moringa Oleifera Adaptation</h4>
                    </div>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      Germinated from distinctive three-winged seeds, the &apos;miracle tree&apos; produces complete proteins containing all essential amino acids. Taproots act as subterranean water reservoirs for extreme drought tolerance.
                    </p>
                    <div className="mt-3 text-[10px] font-mono text-emerald-400/90 border-t border-slate-800 pt-2">
                      CRUDE PROTEIN: 27% BY DRY LEAF WEIGHT
                    </div>
                  </div>

                  {/* Purslane & Herbs Card */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg hover:border-emerald-800/50 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="text-xl">🥗</span>
                      <h4 className="text-sm font-semibold text-white">Purslane & Companion Aromatics</h4>
                    </div>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      *Portulaca oleracea* possesses exceptional dual C4/CAM photosynthetic adaptability and the highest plant alpha-linolenic acid (ALA) concentration. Grown alongside electric toothache plant (spilanthol) and native pollinators.
                    </p>
                    <div className="mt-3 text-[10px] font-mono text-emerald-400/90 border-t border-slate-800 pt-2">
                      BIOACTIVE: OMEGA-3 & SPILANTHOL BUZZ
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Infographic */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLightbox(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl bg-slate-950 p-2 shadow-2xl">
              <button
                type="button"
                onClick={() => setShowLightbox(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/90 p-2 text-white hover:bg-slate-800 transition-colors"
                aria-label="Close Lightbox"
              >
                ✕
              </button>
              <div className="relative h-[80vh] w-[85vw] max-w-4xl">
                <Image
                  src={CHEESE_INFOGRAPHIC_FULL}
                  alt="DIY Melty Cheese Infographic Lightbox"
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
