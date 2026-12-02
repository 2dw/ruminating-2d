import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3"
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

function getMediaType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() || ""
  if (["jpg", "jpeg", "png", "webp", "avif", "heic"].includes(ext)) return "image"
  if (ext === "gif") return "animation"
  if (["mp4", "webm", "mov"].includes(ext)) return "video"
  if (["pdf"].includes(ext)) return "document"
  if (["docx", "doc", "txt", "md", "rtf"].includes(ext)) return "text"
  if (["pptx", "ppt"].includes(ext)) return "slide"
  if (["svg"].includes(ext)) return "image"
  return "unknown"
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const prefix = searchParams.get("prefix") || "photography/"
    const includeText = searchParams.get("includeText") === "true"
    // Root-only listings return just the files sitting directly in the folder,
    // skipping every subfolder — used for the default "overview" sky of
    // clustered projects (the headline images in the parent folder).
    const rootOnly = searchParams.get("rootOnly") === "1"

    console.log(`[Photos API] Requested prefix: ${prefix}`)

    const allContents: { Key?: string; LastModified?: Date; Size?: number }[] = []
    let continuationToken: string | undefined

    // R2/S3 returns max 1000 objects per request — page through all of them
    do {
      const command = new ListObjectsV2Command({
        Bucket: process.env.R2_BUCKET_NAME,
        Prefix: prefix,
        // Delimiter stops the listing at this folder's level: nested objects
        // come back as CommonPrefixes instead of Contents, so only direct
        // children are returned.
        Delimiter: rootOnly ? "/" : undefined,
        ContinuationToken: continuationToken,
      })

      const response = await s3Client.send(command)
      allContents.push(...(response.Contents || []))
      continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined
    } while (continuationToken)

    const files = allContents
      .filter((obj) => {
        const key = obj.Key?.toLowerCase() || ""
        return (
          key.endsWith(".webp") ||
          key.endsWith(".jpg") ||
          key.endsWith(".jpeg") ||
          key.endsWith(".png") ||
          key.endsWith(".avif") ||
          key.endsWith(".heic") ||
          key.endsWith(".gif") ||
          key.endsWith(".mp4") ||
          key.endsWith(".webm") ||
          key.endsWith(".mov") ||
          key.endsWith(".pdf") ||
          (includeText && (
            key.endsWith(".docx") ||
            key.endsWith(".doc") ||
            key.endsWith(".txt") ||
            key.endsWith(".md") ||
            key.endsWith(".rtf") ||
            key.endsWith(".pptx") ||
            key.endsWith(".ppt")
          )) ||
          key.endsWith(".svg")
        )
      })
      .map((obj) => {
        const filename = obj.Key?.split("/").pop() || ""
        const encodedKey = encodeURI(obj.Key || "")
        const url = new URL(encodedKey, ASSETS_BASE).toString()
        const mediaType = getMediaType(filename)

        return {
          key: obj.Key,
          name: filename,
          url,
          mediaType,
          lastModified: obj.LastModified,
          size: obj.Size,
        }
      })
      .sort((a, b) => {
        // Sort by numeric prefix if present, otherwise by date
        const numA = parseInt(a.name.match(/^\d+/)?.[0] || "9999")
        const numB = parseInt(b.name.match(/^\d+/)?.[0] || "9999")
        if (numA !== numB) return numA - numB
        const dateA = a.lastModified?.getTime() || 0
        const dateB = b.lastModified?.getTime() || 0
        return dateB - dateA
      })

    console.log(`[Photos API] Found ${files.length} files`)

    return Response.json(
      {
        success: true,
        photos: files,
        count: files.length,
      },
      {
        headers: {
          // Cache for 5 minutes in CDN/browser, serve stale for 60s while revalidating.
          // R2 listings rarely change between sessions; this removes the biggest latency spike.
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
        },
      },
    )
  } catch (error) {
    console.error("Error fetching photos from R2:", error)
    return Response.json(
      {
        success: false,
        error: "Failed to fetch photos",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
