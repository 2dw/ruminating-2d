import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import { SectionGate } from "@/components/section-gate"
import { TerrestrialNexusesSection } from "@/components/musings/terrestrial-nexuses/TerrestrialNexusesSection"

export const metadata: Metadata = {
  title: "Terrestrial Nexuses | Trudie Wang",
  description: "What the forest knows about women, partnership, and the networks that hold living systems together.",
}

export default function Page() {
  return (
    <SectionGate path="/professional/musings">
      <div className="min-h-screen bg-[#f8fcff] pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white">
        <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/professional/musings#deep-dives"
            className="mb-6 inline-flex items-center gap-2 rounded-md px-2 py-1 font-mono text-xs text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Seeding Networks
          </Link>
          <TerrestrialNexusesSection />
        </main>
      </div>
    </SectionGate>
  )
}
