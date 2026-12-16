"use client"

import Link from "next/link"
import { ArrowLeft, Cpu } from "lucide-react"
import { ElectronEssaysSection } from "@/components/musings/electron-essays/ElectronEssaysSection"

export default function ElectronsConnectingMentalModelsPage() {
  return (
    <div className="min-h-screen bg-[#f8fcff] pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white">
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header & Back Navigation */}
          <div className="flex items-start gap-3 sm:gap-4">
            <Link
              href="/professional/musings"
              className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-emerald-700 transition-colors hover:bg-emerald-50 sm:h-10 sm:w-10 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
              aria-label="Back to mission musings"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 shadow-sm sm:h-14 sm:w-14 sm:rounded-3xl dark:bg-cyan-900/60 dark:text-cyan-300">
              <Cpu className="h-5 w-5 sm:h-7 sm:w-7" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
                  Electrons Connecting Mental Models
                </h1>
                <span className="rounded-full border border-cyan-300 bg-cyan-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-800 dark:border-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                  Field Notes I &amp; II
                </span>
              </div>
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                Two essays on the claim underneath everything else I think about: one distributed grammar runs
                on electrons across mycelium, grids, data networks and neurons, and every failure mode is the
                same failure mode.
              </p>
            </div>
          </div>

          <ElectronEssaysSection />

          {/* Back link */}
          <div className="text-center">
            <Link
              href="/professional/musings"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Mission Musings
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
