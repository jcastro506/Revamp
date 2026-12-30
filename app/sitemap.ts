import type { MetadataRoute } from "next"
import { DEMOS } from "@/lib/demos"
import { getSiteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl()

  return [
    {
      url: origin,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${origin}/audit`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${origin}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...DEMOS.map((demo) => ({
      url: `${origin}/work/${demo.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
