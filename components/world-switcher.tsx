"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Briefcase, Palette } from "lucide-react"

import { cn } from "@/lib/utils"

interface WorldSwitcherProps {
  /** Accent matching the surrounding section header (green for Professional, sky for Personal). */
  accent?: "green" | "sky"
}

/**
 * The two top-level worlds of this portfolio. Lives in the sticky section
 * headers so a visitor deep inside a subpage (a single creative project, an
 * album, an essay) can always see that both the Professional and the Personal
 * sections exist and jump between them in one tap.
 */
const worlds = [
  {
    href: "/professional",
    label: "Professional",
    title: "Professional Repertoire",
    icon: <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    href: "/personal",
    label: "Personal",
    title: "Mind Wanderings",
    icon: <Palette className="h-3.5 w-3.5" aria-hidden="true" />,
  },
]

export function WorldSwitcher({ accent = "sky" }: WorldSwitcherProps) {
  const pathname = usePathname() || "/"

  return (
    <nav
      aria-label="Portfolio sections"
      className="flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white/70 p-1 shadow-sm dark:border-slate-800 dark:bg-slate-950/70"
    >
      {worlds.map((world) => {
        const active = pathname === world.href || pathname.startsWith(`${world.href}/`)
        return (
          <Link
            key={world.href}
            href={world.href}
            title={world.title}
            aria-label={world.title}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-200",
              active
                ? accent === "green"
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white",
            )}
          >
            {world.icon}
            <span className="hidden sm:inline">{world.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
