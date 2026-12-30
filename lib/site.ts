/**
 * Public site identity and the canonical origin.
 *
 * Set NEXT_PUBLIC_SITE_URL (for example https://ryvia.ai) when the production
 * domain should win over the host Vercel assigns. When it is unset, we fall
 * back to the Vercel production domain, then the current deployment host, then
 * localhost — so a custom domain can go live without a code change.
 */
export const SITE_NAME = "Ryvia"

export const CONTACT_EMAIL = "josh@ryvia.ai"

/** Live Stripe checkout links. Customers pay after they approve their preview. */
export const STRIPE_REDESIGN_URL = "https://buy.stripe.com/dRm28rfpW7YF8FD4H04F202"
export const STRIPE_CARE_PLAN_URL = "https://buy.stripe.com/8x228r5Pm7YFbRP2yS4F203"

export const CONTACT_PHONE_DISPLAY = "(631) 335-7603"
export const CONTACT_PHONE_HREF = "tel:+16313357603"

const LOCAL_ORIGIN = "http://localhost:3000"

function toOrigin(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  if (!trimmed) return undefined

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

  try {
    return new URL(withProtocol).origin
  } catch {
    return undefined
  }
}

export function getSiteUrl(): string {
  return (
    toOrigin(process.env.NEXT_PUBLIC_SITE_URL) ||
    toOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    toOrigin(process.env.VERCEL_URL) ||
    LOCAL_ORIGIN
  )
}

/** Open Graph fields that stay intact when a page adds its own title or URL. */
export function pageOpenGraph(input: { title: string; description: string; path?: string }) {
  return {
    title: input.title,
    description: input.description,
    siteName: SITE_NAME,
    type: "website" as const,
    locale: "en_US",
    ...(input.path ? { url: input.path } : {}),
  }
}

/** Twitter card fields that stay intact when a page adds its own title. */
export function pageTwitter(input: { title: string; description: string }) {
  return {
    card: "summary_large_image" as const,
    title: input.title,
    description: input.description,
  }
}
