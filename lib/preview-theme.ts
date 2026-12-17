import type { BusinessPreview } from "@/lib/previews"

export type TradeKind = "plumbing" | "electrical" | "drain"

export type PreviewTheme = {
  kind: TradeKind
  /** The business's own dark brand color. */
  ink: string
  /** A bright companion color for glows, buttons and live lines. */
  glow: string
  /** Warm paper for the light sections. */
  paper: string
}

export function tradeKind(preview: BusinessPreview): TradeKind {
  const trade = preview.trade.toLowerCase()
  if (trade.includes("electric")) return "electrical"
  if (trade.includes("drain") || trade.includes("septic")) return "drain"
  return "plumbing"
}

const GLOW: Record<TradeKind, string> = {
  plumbing: "#6FD3F2",
  electrical: "#FFC24B",
  drain: "#8FE0B5",
}

const PAPER: Record<TradeKind, string> = {
  plumbing: "#F4F6F7",
  electrical: "#F6F4EF",
  drain: "#F3F5F1",
}

export function previewTheme(preview: BusinessPreview): PreviewTheme {
  const kind = tradeKind(preview)
  return { kind, ink: preview.accent, glow: GLOW[kind], paper: PAPER[kind] }
}

/** "Great Lakes Electrical Contracting, Inc." -> "Great Lakes Electrical" */
export function shortName(name: string): string {
  const trimmed = name.replace(/,?\s*(inc\.?|corp\.?|llc)$/i, "").replace(/\s+contracting$/i, "")
  return trimmed
}

export function monogram(name: string) {
  const words = name.split(/\s+/).filter((word) => !/^(and|&|the|of|inc\.?|corp\.?)$/i.test(word))
  return (words.slice(0, 2).map((word) => word[0] ?? "").join("") || "R").toUpperCase()
}
