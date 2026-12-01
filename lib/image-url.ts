import { ASSETS_BASE } from "@/lib/assets"

/**
 * Cloudflare Image Resizing helpers.
 *
 * Every R2 asset lives behind the custom domain in `ASSETS_BASE`
 * (`https://assets.trudie.dpdns.org`), which is Cloudflare-proxied, so we can
 * request on-the-fly resized variants instead of shipping multi-megabyte
 * originals to the browser. A 3.5 MB JPG becomes a ~2 KB AVIF at thumbnail
 * width, which is the single biggest loading win available on this site.
 *
 * Always build asset URLs from `ASSETS_BASE` (via `assetUrl()`), never a
 * hardcoded `pub-*.r2.dev` bucket URL, because only the custom domain is
 * proxied through Cloudflare and therefore able to resize.
 */

/** Shared breakpoint set so the CDN can cache one variant per size. */
export const IMAGE_WIDTHS = {
  /** Constellation star circles. */
  star: 160,
  /** Grid thumbnails, album cards, carousel previews. */
  thumb: 480,
  /** Card/cover previews. */
  card: 800,
  /** In-page content and lightbox. */
  full: 1600,
} as const

export interface ImageSizeOptions {
  /** Target width in pixels. */
  width?: number
  /** JPEG/AVIF quality, 1-100. */
  quality?: number
  /** Skip resizing entirely and return the original URL. */
  original?: boolean
}

/**
 * Build a Cloudflare-resized variant URL for an asset on `ASSETS_BASE`.
 *
 * Non-`assets.trudie.dpdns.org` URLs (external images, local `/public`
 * files, data URIs) are returned untouched so they keep working.
 *
 * `format=auto` lets Cloudflare serve AVIF/WebP to browsers that accept
 * them and fall back to JPEG otherwise.
 */
export function resizedImageUrl(url: string, options?: ImageSizeOptions): string
export function resizedImageUrl(
  url: string | null | undefined,
  options?: ImageSizeOptions,
): string | undefined
export function resizedImageUrl(
  url: string | null | undefined,
  { width = IMAGE_WIDTHS.full, quality = 82, original = false }: ImageSizeOptions = {},
): string | undefined {
  if (!url || original) return url ?? undefined

  // Only resize assets served from our Cloudflare-proxied custom domain.
  const origin = ASSETS_BASE.replace(/\/$/, "")
  if (!url.startsWith(`${origin}/`)) return url

  const path = url.slice(origin.length + 1)
  // Guard against a URL that is already a resized variant.
  if (path.startsWith("cdn-cgi/image/")) return url

  // Keep any cache-busting query string (e.g. `?v=<lastModified>`) on the variant.
  const queryIndex = path.indexOf("?")
  const barePath = queryIndex === -1 ? path : path.slice(0, queryIndex)
  const query = queryIndex === -1 ? "" : path.slice(queryIndex)

  return `${origin}/cdn-cgi/image/width=${width},quality=${quality},format=auto/${barePath}${query}`
}

/** Thumbnail variant for grid cards and constellation stars. */
export function thumbUrl(url: string, width?: number, quality?: number): string
export function thumbUrl(
  url: string | null | undefined,
  width?: number,
  quality?: number,
): string | undefined
export function thumbUrl(
  url: string | null | undefined,
  width: number = IMAGE_WIDTHS.star,
  quality: number = 72,
) {
  return resizedImageUrl(url, { width, quality })
}

/** Larger variant for lightboxes and full-bleed views. */
export function fullImageUrl(url: string, width?: number): string
export function fullImageUrl(url: string | null | undefined, width?: number): string | undefined
export function fullImageUrl(url: string | null | undefined, width: number = IMAGE_WIDTHS.full) {
  return resizedImageUrl(url, { width })
}
