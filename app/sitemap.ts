import type { MetadataRoute } from "next"
import { getPreviewSlugs } from "@/lib/previews"
import { getSiteUrl } from "@/lib/site"

const PUBLIC_PATHS = ["/", "/audit", "/privacy"]

/** Pilot previews stay out of the sitemap. They are noindex and unlisted. */
export default function sitemap(): MetadataRoute.Sitemap {
  const hidden = new Set(getPreviewSlugs().map((slug) => `/preview/${slug}`))
  const origin = getSiteUrl()

  return PUBLIC_PATHS.filter((path) => !hidden.has(path)).map((path) => ({
    url: path === "/" ? origin : `${origin}${path}`,
    changeFrequency: path === "/" ? "weekly" : "yearly",
    priority: path === "/" ? 1 : 0.4,
  }))
}
