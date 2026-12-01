/**
 * Section color families shared by the journey timeline, the quick-jump pills
 * and the constellation tab bar, so a viewer can match a milestone to its
 * cluster section (and back) at a glance.
 *
 * Every class string must stay a literal: Tailwind only generates classes it
 * can see at build time, and this file lives inside components/ (a scanned
 * content glob). Group names must match `ProjectStarCluster.group` exactly.
 */
export interface ClusterGroupStyle {
  /** Quick-jump pill in the portal header, resting state. */
  pill: string
  /** Quick-jump pill while its cluster is focused in the sky. */
  pillActive: string
  /** Constellation tab-bar group heading text. */
  heading: string
  /** Heading rule gradient start color (pairs with Tailwind `to-transparent`). */
  rule: string
  /** Cluster card in the tab bar, resting (includes hover states). */
  card: string
  /** Cluster card while selected. */
  cardActive: string
  /** Map pin on a cluster card. */
  icon: string
  /** Location pin inside a timeline milestone. */
  pin: string
  /** Timeline pills: "View photos", the cluster toggle, cluster links. */
  timeline: string
  /** Timeline pills while focused, expanded or jumped-to. */
  timelineActive: string
  /** Timeline node dot. */
  node: string
  /** Milestone card hover/focus tint. */
  milestone: string
  /** Milestone card tint while its cluster is focused in the sky. */
  milestoneFocused: string
  /** Milestone card keyboard focus ring. */
  ring: string
}

/** Ungrouped clusters keep the original site-blue look. */
const DEFAULT_STYLE: ClusterGroupStyle = {
  pill: "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white",
  pillActive: "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-sm shadow-emerald-500/30",
  heading: "text-blue-300/70",
  rule: "from-blue-400/30",
  card: "border-blue-400/10 bg-white/[0.03] hover:border-blue-400/40 hover:bg-blue-500/10",
  cardActive: "border-blue-400/60 bg-blue-500/15 shadow-[0_0_18px_rgba(96,165,250,0.25)]",
  icon: "text-blue-300/70",
  pin: "text-blue-500",
  timeline: "border-blue-400/20 bg-blue-500/10 text-blue-600 dark:text-blue-300",
  timelineActive: "border-blue-400/60 bg-blue-500/20 text-blue-700 dark:text-blue-200",
  node: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]",
  milestone: "hover:bg-blue-500/[0.06] focus-visible:bg-blue-500/[0.06]",
  milestoneFocused: "bg-blue-500/10 shadow-[0_0_0_1px_rgba(96,165,250,0.35)]",
  ring: "focus-visible:ring-blue-400/60",
}

const GROUP_STYLES: Record<string, ClusterGroupStyle> = {
  "Homestead Highlights": {
    pill: "border-amber-400/30 bg-amber-500/10 text-amber-100 hover:border-amber-400/60 hover:bg-amber-500/20 hover:text-amber-50",
    pillActive: "border-amber-300/70 bg-amber-500/30 text-amber-50 shadow-sm shadow-amber-500/30",
    heading: "text-amber-300/80",
    rule: "from-amber-400/40",
    card: "border-amber-400/15 bg-white/[0.03] hover:border-amber-400/40 hover:bg-amber-500/10",
    cardActive: "border-amber-400/60 bg-amber-500/15 shadow-[0_0_18px_rgba(245,158,11,0.25)]",
    icon: "text-amber-300/70",
    pin: "text-amber-500",
    timeline: "border-amber-400/25 bg-amber-500/10 text-amber-600 dark:text-amber-300",
    timelineActive: "border-amber-400/60 bg-amber-500/20 text-amber-700 dark:text-amber-200",
    node: "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.45)]",
    milestone: "hover:bg-amber-500/[0.06] focus-visible:bg-amber-500/[0.06]",
    milestoneFocused: "bg-amber-500/10 shadow-[0_0_0_1px_rgba(245,158,11,0.35)]",
    ring: "focus-visible:ring-amber-400/60",
  },
  "The Cruciferous Guild": {
    pill: "border-green-400/30 bg-green-500/10 text-green-100 hover:border-green-400/60 hover:bg-green-500/20 hover:text-green-50",
    pillActive: "border-green-300/70 bg-green-500/30 text-green-50 shadow-sm shadow-green-500/30",
    heading: "text-green-300/80",
    rule: "from-green-400/40",
    card: "border-green-400/15 bg-white/[0.03] hover:border-green-400/40 hover:bg-green-500/10",
    cardActive: "border-green-400/60 bg-green-500/15 shadow-[0_0_18px_rgba(34,197,94,0.25)]",
    icon: "text-green-300/70",
    pin: "text-green-500",
    timeline: "border-green-400/25 bg-green-500/10 text-green-600 dark:text-green-300",
    timelineActive: "border-green-400/60 bg-green-500/20 text-green-700 dark:text-green-200",
    node: "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.45)]",
    milestone: "hover:bg-green-500/[0.06] focus-visible:bg-green-500/[0.06]",
    milestoneFocused: "bg-green-500/10 shadow-[0_0_0_1px_rgba(34,197,94,0.35)]",
    ring: "focus-visible:ring-green-400/60",
  },
  "Companion Plants & Forage": {
    pill: "border-teal-400/30 bg-teal-500/10 text-teal-100 hover:border-teal-400/60 hover:bg-teal-500/20 hover:text-teal-50",
    pillActive: "border-teal-300/70 bg-teal-500/30 text-teal-50 shadow-sm shadow-teal-500/30",
    heading: "text-teal-300/80",
    rule: "from-teal-400/40",
    card: "border-teal-400/15 bg-white/[0.03] hover:border-teal-400/40 hover:bg-teal-500/10",
    cardActive: "border-teal-400/60 bg-teal-500/15 shadow-[0_0_18px_rgba(20,184,166,0.25)]",
    icon: "text-teal-300/70",
    pin: "text-teal-500",
    timeline: "border-teal-400/25 bg-teal-500/10 text-teal-600 dark:text-teal-300",
    timelineActive: "border-teal-400/60 bg-teal-500/20 text-teal-700 dark:text-teal-200",
    node: "bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.45)]",
    milestone: "hover:bg-teal-500/[0.06] focus-visible:bg-teal-500/[0.06]",
    milestoneFocused: "bg-teal-500/10 shadow-[0_0_0_1px_rgba(20,184,166,0.35)]",
    ring: "focus-visible:ring-teal-400/60",
  },
  "Flavor Bombs & Pollinators": {
    pill: "border-rose-400/30 bg-rose-500/10 text-rose-100 hover:border-rose-400/60 hover:bg-rose-500/20 hover:text-rose-50",
    pillActive: "border-rose-300/70 bg-rose-500/30 text-rose-50 shadow-sm shadow-rose-500/30",
    heading: "text-rose-300/80",
    rule: "from-rose-400/40",
    card: "border-rose-400/15 bg-white/[0.03] hover:border-rose-400/40 hover:bg-rose-500/10",
    cardActive: "border-rose-400/60 bg-rose-500/15 shadow-[0_0_18px_rgba(244,63,94,0.25)]",
    icon: "text-rose-300/70",
    pin: "text-rose-500",
    timeline: "border-rose-400/25 bg-rose-500/10 text-rose-600 dark:text-rose-300",
    timelineActive: "border-rose-400/60 bg-rose-500/20 text-rose-700 dark:text-rose-200",
    node: "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.45)]",
    milestone: "hover:bg-rose-500/[0.06] focus-visible:bg-rose-500/[0.06]",
    milestoneFocused: "bg-rose-500/10 shadow-[0_0_0_1px_rgba(244,63,94,0.35)]",
    ring: "focus-visible:ring-rose-400/60",
  },
  "Fungi: Daydreams, Pipedreams & Forays": {
    pill: "border-violet-400/30 bg-violet-500/10 text-violet-100 hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-violet-50",
    pillActive: "border-violet-300/70 bg-violet-500/30 text-violet-50 shadow-sm shadow-violet-500/30",
    heading: "text-violet-300/80",
    rule: "from-violet-400/40",
    card: "border-violet-400/15 bg-white/[0.03] hover:border-violet-400/40 hover:bg-violet-500/10",
    cardActive: "border-violet-400/60 bg-violet-500/15 shadow-[0_0_18px_rgba(139,92,246,0.25)]",
    icon: "text-violet-300/70",
    pin: "text-violet-500",
    timeline: "border-violet-400/25 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    timelineActive: "border-violet-400/60 bg-violet-500/20 text-violet-700 dark:text-violet-200",
    node: "bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.45)]",
    milestone: "hover:bg-violet-500/[0.06] focus-visible:bg-violet-500/[0.06]",
    milestoneFocused: "bg-violet-500/10 shadow-[0_0_0_1px_rgba(139,92,246,0.35)]",
    ring: "focus-visible:ring-violet-400/60",
  },
  "Kitchen Alchemy": {
    pill: "border-sky-400/30 bg-sky-500/10 text-sky-100 hover:border-sky-400/60 hover:bg-sky-500/20 hover:text-sky-50",
    pillActive: "border-sky-300/70 bg-sky-500/30 text-sky-50 shadow-sm shadow-sky-500/30",
    heading: "text-sky-300/80",
    rule: "from-sky-400/40",
    card: "border-sky-400/15 bg-white/[0.03] hover:border-sky-400/40 hover:bg-sky-500/10",
    cardActive: "border-sky-400/60 bg-sky-500/15 shadow-[0_0_18px_rgba(14,165,233,0.25)]",
    icon: "text-sky-300/70",
    pin: "text-sky-500",
    timeline: "border-sky-400/25 bg-sky-500/10 text-sky-600 dark:text-sky-300",
    timelineActive: "border-sky-400/60 bg-sky-500/20 text-sky-700 dark:text-sky-200",
    node: "bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.45)]",
    milestone: "hover:bg-sky-500/[0.06] focus-visible:bg-sky-500/[0.06]",
    milestoneFocused: "bg-sky-500/10 shadow-[0_0_0_1px_rgba(14,165,233,0.35)]",
    ring: "focus-visible:ring-sky-400/60",
  },
}

/** Tone for a cluster section, falling back to site blue when ungrouped. */
export function groupStyle(group?: string | null): ClusterGroupStyle {
  if (!group) return DEFAULT_STYLE
  return GROUP_STYLES[group] ?? DEFAULT_STYLE
}

/** Leading emoji from a cluster label, falling back to a generic marker. */
export function clusterIcon(label: string): string {
  const match = label.match(/^(\p{Extended_Pictographic}[\uFE0F\u200D]*)\s*/u)
  return match ? match[1] : "✦"
}

/** Cluster label with its leading emoji stripped. */
export function clusterName(label: string): string {
  return label.replace(/^\p{Extended_Pictographic}[\uFE0F\u200D]*\s*/u, "")
}
