import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3"
import { creativeProjectOverrides } from "@/config/creative-projects"
import { ASSETS_BASE } from "@/lib/assets"

export const dynamic = "force-dynamic"

const s3Client = new S3Client({
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
  },
  endpoint: process.env.R2_ENDPOINT,
})

function toTitle(path: string) {
  return path
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
}

function toId(path: string) {
  return path.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export async function GET() {
  try {
    const projectPaths = new Set<string>()
    let continuationToken: string | undefined

    // R2/S3 returns max 1000 objects per request — page through all of them
    do {
      const command = new ListObjectsV2Command({
        Bucket: process.env.R2_BUCKET_NAME,
        Prefix: "projects/",
        ContinuationToken: continuationToken,
      })

      const response = await s3Client.send(command)

      ;(response.Contents || []).forEach((obj) => {
        const key = obj.Key
        if (!key?.startsWith("projects/")) return
        const projectPath = key.replace("projects/", "").split("/")[0]
        if (projectPath) projectPaths.add(projectPath)
      })

      continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined
    } while (continuationToken)

    // Earmark ignored paths that have been merged into combined umbrella projects
    const IGNORED_AUTO_PROJECTS = new Set([
      "homestead",
      "edible-science-experiments",
      "edible science experiments",
    ])

    const filteredProjectPaths = Array.from(projectPaths).filter((projectPath) => {
      const id = toId(projectPath)
      return !IGNORED_AUTO_PROJECTS.has(id) && !IGNORED_AUTO_PROJECTS.has(projectPath.toLowerCase())
    })

    const projects = filteredProjectPaths
      .sort()
      .map((projectPath) => {
        const id = toId(projectPath)
        const title = toTitle(projectPath)
        const override = creativeProjectOverrides[id] ?? creativeProjectOverrides[projectPath]
        const displayTitle = override?.title ?? title

        let coverUrl = "/creative-project-fallback.svg"
        if (override?.cover) {
          if (override.cover.startsWith("http") || override.cover.startsWith("/")) {
            coverUrl = override.cover
          } else {
            const encodedKey = encodeURI(`projects/${projectPath}/${override.cover}`)
            coverUrl = new URL(encodedKey, ASSETS_BASE).toString()
          }
        }

        return {
          id,
          title: displayTitle,
          subtitle: override?.subtitle ?? "Creative Project",
          description: override?.description ?? `A creative project collection from ${displayTitle}.`,
          prefix: `projects/${projectPath}/`,
          cover: coverUrl,
          previewFit: override?.previewFit ?? "cover",
        }
      })

    // Inject combined umbrella project: Mad Scientist's Homesteading Endeavors
    const umbrellaId = "mad-scientists-homesteading-endeavors"
    const umbrellaOverride = creativeProjectOverrides[umbrellaId]
    const umbrellaCover = umbrellaOverride?.cover?.startsWith("http")
      ? umbrellaOverride.cover
      : new URL(
          encodeURI("projects/edible science experiments/DIY melty cheese infographic.png"),
          ASSETS_BASE,
        ).toString()

    projects.push({
      id: umbrellaId,
      title: umbrellaOverride?.title ?? "Mad scientist's homesteading endeavors: kitchen alchemy, cultivation and forage",
      subtitle: umbrellaOverride?.subtitle ?? "From casein molecular gastronomy to oyster flushes, Stanford brassicas & moringa",
      description:
        umbrellaOverride?.description ??
        "Bridging food chemistry and regenerative botany: from sodium citrate casein cheese emulsification to California forest forays, fruiting oyster blocks, Stanford campus farm crucifers, and drought-resilient moringa.",
      prefix: "projects/homestead/",
      cover: umbrellaCover,
      previewFit: umbrellaOverride?.previewFit ?? "contain",
    })

    // Sort alphabetically by title
    projects.sort((a, b) => a.title.localeCompare(b.title))

    return Response.json(
      {
        success: true,
        projects,
        count: projects.length,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    )
  } catch (error) {
    console.error("Error fetching creative projects from R2:", error)
    return Response.json(
      {
        success: false,
        error: "Failed to fetch creative projects",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
