"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { TradeArt } from "@/components/preview/trade-art"
import { monogram, previewTheme, shortName } from "@/lib/preview-theme"
import { getPreview } from "@/lib/previews"
import { showcaseEntries, type ShowcaseEntry } from "@/lib/showcase"

function MiniSite({ entry }: { entry: ShowcaseEntry }) {
  const preview = getPreview(entry.slug)
  if (!preview) return null
  const theme = previewTheme(preview)
  const serif = theme.kind !== "electrical"
  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-[18px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
      style={{ background: theme.paper }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md text-[8px] font-bold text-white" style={{ background: theme.ink }}>
            {monogram(preview.businessName)}
          </span>
          <span className="truncate text-[11px] font-semibold text-black/85">{shortName(preview.businessName)}</span>
        </span>
        <span className="rounded-full px-2.5 py-1 text-[9px] font-medium text-white" style={{ background: theme.ink }}>
          {preview.phone}
        </span>
      </div>
      <div
        className="relative mx-2 flex flex-1 flex-col overflow-hidden rounded-[14px] p-4 text-white"
        style={{ background: `radial-gradient(120% 90% at 90% 30%, ${theme.glow}38, transparent 55%), ${theme.ink}` }}
      >
        <TradeArt kind={theme.kind} glow={theme.glow} className="absolute -right-10 -bottom-8 w-[70%] opacity-90" />
        <span className="relative w-fit rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[8px] text-white/85">
          {preview.location}
        </span>
        <p
          className={`relative mt-3 max-w-[85%] text-[22px] leading-[1.02] text-balance ${
            serif ? "[font-family:var(--font-preview),serif]" : "font-semibold tracking-[-0.04em]"
          }`}
        >
          {preview.tagline}
        </p>
        <span
          className="relative mt-auto w-fit rounded-full px-3 py-1.5 text-[9px] font-semibold text-black"
          style={{ background: theme.glow }}
        >
          {preview.primaryCta}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-2">
        {preview.services.slice(0, 3).map((s) => (
          <div key={s} className="truncate rounded-lg bg-white px-2 py-2 text-[8px] text-black/70">
            {s}
          </div>
        ))}
      </div>
    </div>
  )
}

function CardFace({ entry }: { entry: ShowcaseEntry }) {
  return (
    <a
      href={`/preview/${entry.slug}`}
      target="_blank"
      rel="noopener"
      className="group block h-full"
      aria-label={`Open the ${entry.name} homepage in a new tab`}
    >
      <div className="h-[300px] transition-transform duration-500 group-hover:-translate-y-1.5 sm:h-[370px]">
        <MiniSite entry={entry} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-white/90">{entry.name}</span>
        <span className="shrink-0 text-white/70 transition group-hover:translate-x-0.5 group-hover:text-white">Open ↗</span>
      </div>
    </a>
  )
}

/**
 * The work, as a carousel in real 3D space that turns as you scroll.
 * Phones get a plain swipe row: faster, and easier with a thumb.
 */
export function WorkRing() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const spin = useSpring(useTransform(scrollYProgress, [0, 1], [18, -318]), { stiffness: 80, damping: 22, mass: 0.6 })
  const count = showcaseEntries.length
  const step = 360 / count

  return (
    <>
      {/* Desktop: the ring */}
      <div ref={ref} className={`relative hidden md:block ${reduce ? "" : "h-[260vh]"}`}>
        <div className={`${reduce ? "" : "sticky top-0"} flex h-[100svh] items-center justify-center overflow-hidden`}>
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-white/[0.05] blur-3xl"
          />
          <div className="[perspective:2200px]">
            <motion.div
              className="relative h-[430px] w-[340px] [transform-style:preserve-3d]"
              style={{ rotateY: reduce ? 0 : spin, rotateX: -6 }}
            >
              {showcaseEntries.map((entry, i) => (
                <div
                  key={entry.id}
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * step}deg) translateZ(600px)` }}
                >
                  <CardFace entry={entry} />
                </div>
              ))}
            </motion.div>
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent"
            aria-hidden
          />
        </div>
      </div>

      {/* Phone: a swipe row */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:hidden [scrollbar-width:none]">
        {showcaseEntries.map((entry) => (
          <div key={entry.id} className="w-[78vw] shrink-0 snap-center">
            <CardFace entry={entry} />
          </div>
        ))}
      </div>
    </>
  )
}
