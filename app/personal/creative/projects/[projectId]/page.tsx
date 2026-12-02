"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, FolderKanban, Sparkles, Target, Tags as TagsIcon, Star, MapPin, Building2, ChevronDown, ChevronRight } from "lucide-react"
import { useParams, useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { LazyProjectConstellation } from "@/components/lazy-project-constellation"
import { MissionTweedyPortal } from "@/components/mission-tweedy-portal"
import { EarningADollarPortal } from "@/components/earning-a-dollar-portal"
import { HomesteadKitchenPortal } from "@/components/homestead-kitchen-portal"
import { clusterIcon, clusterName, groupStyle } from "@/components/cluster-colors"
import { LazyUnderConstruction } from "@/components/lazy-under-construction"
import { getCreativeProjectConfig, type CreativeProjectConfig, type ProjectStarCluster } from "@/config/creative-projects"
import { UNDER_CONSTRUCTION_PROJECTS } from "@/config/under-construction"
import { useProjects } from "@/contexts/projects-context"
import { cn } from "@/lib/utils"

/** Stable empty list so configs without star clusters never retrigger fetches. */
const EMPTY_STAR_CLUSTERS: ProjectStarCluster[] = []

const US_FLAG_STARS = (() => {
  const rows = [6, 5, 6, 5, 6, 5, 6, 5, 6]
  const cantonWidth = 12
  const cantonHeight = (20 / 13) * 7
  return rows.flatMap((count, row) => {
    const cy = (cantonHeight / (rows.length + 1)) * (row + 1)
    const start = count === 6 ? 1.1 : 2.0
    const end = count === 6 ? cantonWidth - 1.1 : cantonWidth - 2.0
    return Array.from({ length: count }, (_, i) => ({
      cx: start + ((end - start) * i) / (count - 1),
      cy,
    }))
  })
})()

function UsFlagSvg() {
  const stripeHeight = 20 / 13
  return (
    <svg
      className="h-3 w-4"
      viewBox="0 0 30 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          y={i * stripeHeight}
          width="30"
          height={stripeHeight}
          fill={i % 2 === 0 ? "#B22234" : "#FFFFFF"}
        />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {US_FLAG_STARS.map((star, i) => (
        <circle key={i} cx={star.cx} cy={star.cy} r="0.4" fill="#FFFFFF" />
      ))}
    </svg>
  )
}

export default function CreativeProjectPage() {
  const router = useRouter()
  const params = useParams()
  const rawProjectId = Array.isArray(params?.projectId) ? params.projectId[0] : params?.projectId
  const isAlias = rawProjectId === "homestead" || rawProjectId === "edible-science-experiments"
  const projectId = isAlias ? "mad-scientists-homesteading-endeavors" : rawProjectId
  const { projects, loading } = useProjects()

  useEffect(() => {
    if (isAlias) {
      router.replace("/personal/creative/projects/mad-scientists-homesteading-endeavors")
    }
  }, [isAlias, router])

  const project = useMemo(
    () => (projectId ? projects.find((item) => item.id === projectId) : undefined),
    [projectId, projects],
  )

  const projectConfig: CreativeProjectConfig | undefined = useMemo(
    () => (projectId ? getCreativeProjectConfig(projectId) : undefined),
    [projectId],
  )

  const title = projectConfig?.title ?? project?.title ?? "Project Not Found"
  const tags = projectConfig?.tags ?? []
  const description = projectConfig?.description ?? ""
  const inspiration = projectConfig?.inspiration
  const mission = projectConfig?.mission
  const milestones = projectConfig?.milestones ?? []
  const subprojects = projectConfig?.subprojects ?? []
  const starClusters = projectConfig?.starClusters ?? EMPTY_STAR_CLUSTERS
  const [expandedSub, setExpandedSub] = useState<string | null>(null)
  // Which rooftop the sky is focused on. Driven by the cluster labels in the
  // sky and by the journey milestones above it.
  const [focusedCluster, setFocusedCluster] = useState<string | null>(null)
  // Timeline milestone (index) whose section cluster list is expanded.
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null)
  const constellationRef = useRef<HTMLDivElement>(null)

  // Resolve each star cluster against the project's own R2 prefix so the
  // parent path only ever lives in one place (the auto-discovered prefix).
  // If a cluster specifies its own full prefix, use it directly.
  const resolvedClusters = useMemo(
    () =>
      project
        ? starClusters.map((cluster) => ({
            id: cluster.id,
            label: cluster.label,
            date: cluster.date,
            detail: cluster.detail,
            story: cluster.story,
            group: cluster.group,
            mediaFilter: cluster.mediaFilter,
            prefix: cluster.prefix
              ? cluster.prefix
              : cluster.folder
              ? `${project.prefix}${cluster.folder}/`
              : project.prefix,
          }))
        : [],
    [project, starClusters],
  )

  // Clicking a journey milestone focuses its rooftop in the sky and brings the
  // photos into view.
  const jumpToCluster = (clusterId: string) => {
    setFocusedCluster((prev) => (prev === clusterId ? null : clusterId))
    constellationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // If this project is flagged as under construction, show placeholder and stop
  if (projectId && UNDER_CONSTRUCTION_PROJECTS.has(projectId)) {
    return (
      <div
        suppressHydrationWarning
        className="min-h-screen bg-[#f8fcff] pb-16 pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white"
      >
        <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/personal/creative")}
              className="text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-950/40"
              aria-label="Back to creative projects"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
          <LazyUnderConstruction />
        </main>
      </div>
    )
  }

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen bg-[#f8fcff] pb-16 pt-24 text-[#0e0f11] transition-colors duration-500 dark:bg-[#0a1015] dark:text-white"
    >
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="flex items-start gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/personal/creative")}
              className="mt-1 text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-950/40"
              aria-label="Back to creative projects"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              <FolderKanban className="h-7 w-7" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-4xl font-serif font-bold text-slate-900 dark:text-white">
                {loading ? "Creative Project" : title}
              </h1>
              {tags.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <TagsIcon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white/60 px-3 py-0.5 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {description && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              )}
            </div>
          </div>

          {inspiration && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border border-amber-200/60 bg-amber-50/50 p-8 dark:border-amber-800/40 dark:bg-amber-950/20"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                    Inspiration
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {inspiration.narrative}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {mission && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-3xl border border-emerald-200/60 bg-emerald-50/50 p-8 dark:border-emerald-800/40 dark:bg-emerald-950/20"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                    Mission
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {mission.narrative}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Custom Interactive Creative Portals */}
          {projectId === "mission-tweedy" && project && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <MissionTweedyPortal prefix={project.prefix} />
            </motion.div>
          )}

          {projectId === "earning-a-dollar" && project && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <EarningADollarPortal prefix={project.prefix} />
            </motion.div>
          )}

          {projectId === "mad-scientists-homesteading-endeavors" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <HomesteadKitchenPortal
                onJumpToCluster={jumpToCluster}
                focusedCluster={focusedCluster}
                clusters={resolvedClusters}
              />
            </motion.div>
          )}

          {milestones.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-3xl border border-slate-200 bg-white/95 p-8 dark:border-slate-800 dark:bg-slate-950/80"
            >
              <div className="mb-8 text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-xs font-medium tracking-wider text-blue-700 uppercase dark:text-blue-300">
                  <Star className="h-3 w-3" />
                  The Journey
                  <Star className="h-3 w-3" />
                </span>
              </div>

              <div className="relative">
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200 dark:from-blue-800 dark:via-blue-500 dark:to-blue-800" />

                {milestones.map((milestone, index) => {
                  const isLeft = index % 2 === 0
                  // A milestone pointing at one of this project's rooftops
                  // becomes a jump target for the star sky below.
                  const jumpTarget =
                    milestone.clusterId &&
                    resolvedClusters.some((cluster) => cluster.id === milestone.clusterId)
                      ? milestone.clusterId
                      : null
                  const isFocused = jumpTarget !== null && focusedCluster === jumpTarget
                  // The milestone's cluster names its section, which drives the
                  // expandable cluster list and the shared section color.
                  const sectionCluster = jumpTarget
                    ? resolvedClusters.find((cluster) => cluster.id === jumpTarget)
                    : undefined
                  const sectionGroup = sectionCluster?.group
                  const tone = groupStyle(sectionGroup)
                  const sectionClusters = sectionGroup
                    ? resolvedClusters.filter((cluster) => cluster.group === sectionGroup)
                    : []
                  const showClusterLinks = sectionClusters.length > 1
                  const isExpanded = expandedMilestone === index

                  const milestoneBody = (
                    <>
                      {milestone.location ? (
                        <span className={cn("group/pin relative inline-flex items-center gap-1 text-xs font-medium tracking-wider", tone.pin)}>
                          <Building2 className="h-3.5 w-3.5" />
                          {milestone.flag === "cn" && (
                            <svg className="h-3 w-4" viewBox="0 0 30 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <rect width="30" height="20" rx="1" fill="#DE2910" />
                              <g transform="translate(15,10)">
                                <g fill="white">
                                  <ellipse cx="0" cy="-5" rx="1.8" ry="4" transform="rotate(0)" />
                                  <ellipse cx="0" cy="-5" rx="1.8" ry="4" transform="rotate(72)" />
                                  <ellipse cx="0" cy="-5" rx="1.8" ry="4" transform="rotate(144)" />
                                  <ellipse cx="0" cy="-5" rx="1.8" ry="4" transform="rotate(216)" />
                                  <ellipse cx="0" cy="-5" rx="1.8" ry="4" transform="rotate(288)" />
                                </g>
                                <circle cx="0" cy="0" r="1.5" fill="#DE2910" />
                              </g>
                            </svg>
                          )}
                          {milestone.flag === "us" && <UsFlagSvg />}
                          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1 text-[11px] text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/pin:opacity-100">
                            {milestone.location}
                          </span>
                        </span>
                      ) : (
                        <span className={cn("inline-flex items-center gap-1 text-xs font-medium tracking-wider", tone.pin)}>
                          <MapPin className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <h3 className="mt-1 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {milestone.description}
                      </p>
                    </>
                  )

                  return (
                    <div key={index} className="relative mb-10 last:mb-0">
                      <div className={`flex items-start ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
                        <div className={`w-1/2 ${isLeft ? "pr-8 text-right" : "pl-8 text-left"}`}>
                          {jumpTarget ? (
                            <button
                              type="button"
                              onClick={() => jumpToCluster(jumpTarget)}
                              className={cn(
                                "-mx-2 w-full cursor-pointer rounded-2xl px-2 py-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2",
                                tone.ring,
                                isLeft && "text-right",
                                isFocused ? tone.milestoneFocused : tone.milestone,
                              )}
                            >
                              {milestoneBody}
                            </button>
                          ) : (
                            milestoneBody
                          )}
                          {jumpTarget && (
                            <div className={cn("mt-3 flex flex-wrap items-center gap-2", isLeft ? "justify-end" : "justify-start")}>
                              {/* One control does both jobs: it jumps to the
                                  section's photos and folds its cluster links
                                  out underneath, so no separate cluster toggle
                                  has to occupy the timeline. */}
                              <button
                                type="button"
                                onClick={() => {
                                  jumpToCluster(jumpTarget)
                                  if (showClusterLinks) {
                                    setExpandedMilestone(isExpanded ? null : index)
                                  }
                                }}
                                aria-expanded={showClusterLinks ? isExpanded : undefined}
                                aria-controls={showClusterLinks ? `milestone-links-${index}` : undefined}
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide transition-colors duration-200",
                                  isFocused ? tone.timelineActive : tone.timeline,
                                )}
                              >
                                View photos
                                {showClusterLinks ? (
                                  <ChevronDown className={cn("h-3 w-3 transition-transform duration-200", isExpanded && "rotate-180")} />
                                ) : (
                                  <ArrowRight className="h-3 w-3" />
                                )}
                              </button>
                              {showClusterLinks && (
                                <span
                                  className={cn(
                                    "inline-flex items-center rounded-full border border-dashed px-2.5 py-1 text-[11px] font-medium tracking-wide",
                                    tone.timeline,
                                  )}
                                >
                                  {sectionClusters.length} clusters
                                </span>
                              )}
                            </div>
                          )}
                          {jumpTarget && isExpanded && (
                            <div
                              id={`milestone-links-${index}`}
                              className={cn("mt-2 flex flex-wrap gap-1.5", isLeft ? "justify-end" : "justify-start")}
                            >
                              {sectionClusters.map((cluster) => (
                                <button
                                  key={cluster.id}
                                  type="button"
                                  onClick={() => {
                                    jumpToCluster(cluster.id)
                                    setExpandedMilestone(null)
                                  }}
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-tight transition-colors duration-200",
                                    focusedCluster === cluster.id ? tone.timelineActive : tone.timeline,
                                  )}
                                >
                                  <span aria-hidden="true">{clusterIcon(cluster.label)}</span>
                                  {clusterName(cluster.label)}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex shrink-0 items-start justify-center" style={{ width: "32px" }}>
                          <div className={cn("relative z-10 mt-1.5 flex h-6 w-6 items-center justify-center rounded-full", tone.node)}>
                            <div className="h-2 w-2 rounded-full bg-white" />
                          </div>
                        </div>

                        <div className="w-1/2" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Star clusters: photos grouped by location and ordered by date */}
          {resolvedClusters.length > 0 && project && (
            <motion.div
              ref={constellationRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="space-y-4 scroll-mt-24"
            >
              <div>
                <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                  {projectConfig?.clusterSectionTitle ?? "The Journey in Photos"}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {projectConfig?.clusterSectionSubtitle ??
                    `Every star is a photo from one of ${resolvedClusters.length} stages, grouped by sequence and ordered by date. Jump to a stage from a milestone above, select one below to expand it, or click any star to open it.`}
                </p>
              </div>
              <LazyProjectConstellation
                prefix={project.prefix}
                clusters={resolvedClusters}
                captions={projectConfig?.captions}
                focusedCluster={focusedCluster}
                onFocusedClusterChange={setFocusedCluster}
                noMediaMessage={projectConfig?.clusterEmptyMessage ?? "No photos yet"}
              />
            </motion.div>
          )}

          {/* Subprojects section */}
          {subprojects.length > 0 && project && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                Collection
              </h2>
              {subprojects.map((sub) => {
                const isExpanded = expandedSub === sub.id
                const subPrefix = `${project.prefix}${sub.id}/`
                return (
                  <div
                    key={sub.id}
                    className="rounded-3xl border border-slate-200 bg-white/95 overflow-hidden dark:border-slate-800 dark:bg-slate-950/80"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedSub(isExpanded ? null : sub.id)}
                      className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/50"
                    >
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                          {sub.title}
                        </h3>
                        {sub.summary && (
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {sub.summary}
                          </p>
                        )}
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
                      )}
                    </button>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-slate-100 dark:border-slate-800"
                      >
                        <div className="p-6">
                          {sub.journey && (
                            <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                              {sub.journey}
                            </p>
                          )}
                          <LazyProjectConstellation
                            prefix={subPrefix}
                            mediaPrefix={sub.mediaPrefix}
                            mediaFilter={sub.mediaFilter}
                            noMediaMessage={`No media in ${sub.title} yet`}
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                )
              })}
            </motion.div>
          )}

          {/* Main project constellation (only for projects without subprojects or star clusters) */}
          {project && subprojects.length === 0 && resolvedClusters.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <LazyProjectConstellation prefix={project.prefix} captions={projectConfig?.captions} />
            </motion.div>
          )}

          {/* PLACEHOLDER: Replace this UnderConstruction component with actual content when ready */}
          {!projectConfig && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <LazyUnderConstruction />
            </motion.div>
          )}
          {/* END PLACEHOLDER */}
        </motion.div>
      </main>
    </div>
  )
}
