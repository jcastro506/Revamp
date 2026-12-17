"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { getPreview } from "@/lib/previews"
import { showcaseEntries, type ShowcaseEntry } from "@/lib/showcase"

function MiniSite({ entry }: { entry: ShowcaseEntry }) {
  const preview = getPreview(entry.slug)
  const accent = preview?.accent ?? "#111"
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[14px] bg-[#F6F3ED] text-[#111] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 bg-[#E9E5DD] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-2 truncate rounded-full bg-white px-3 py-0.5 text-[9px] text-[#666]">ryvia.ai/preview/{entry.slug}</span>
      </div>
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="truncate text-[11px] font-semibold tracking-tight">{entry.name}</span>
        <span className="rounded-full px-2.5 py-1 text-[9px] font-medium text-white" style={{ background: accent }}>
          {preview?.phone ?? "Call now"}
        </span>
      </div>
      <div className="px-5 pt-6">
        <p className="text-[8px] font-semibold tracking-[0.18em] uppercase" style={{ color: accent }}>
          {entry.trade} · {entry.location}
        </p>
        <p className="mt-2 font-display text-[26px] leading-[1.02] tracking-[-0.02em] text-balance">{preview?.tagline}</p>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-1.5 p-4">
        {(preview?.services ?? []).slice(0, 4).map((s) => (
          <div key={s} className="truncate rounded-md bg-white px-2.5 py-2 text-[9px] text-[#333]">
            {s}
          </div>
        ))}
      </div>
    </div>
  )
}

function CardFace({ entry }: { entry: ShowcaseEntry }) {
  return (
    <Link href={`/preview/${entry.slug}`} className="group block h-full" aria-label={`Open the ${entry.name} homepage concept`}>
      <div className="h-[300px] transition-transform duration-500 group-hover:-translate-y-1.5 sm:h-[370px]">
        <MiniSite entry={entry} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-white/85">{entry.name}</span>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
          {entry.kind === "concept" ? "Sample concept" : "Client"}
        </span>
      </div>
    </Link>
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
          <p className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-[0.22em] text-white/40 uppercase">
            Sample redesign concepts · Scroll to turn · Click to open
          </p>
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
