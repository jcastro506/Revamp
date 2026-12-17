"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRef, useState, useSyncExternalStore } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ConceptCompare } from "@/components/concept-compare"
import type { HeroStatus } from "@/components/three/rebuild-scene"
import { SITE_PAIRS } from "@/lib/site-textures"

const RebuildScene = dynamic(() => import("@/components/three/rebuild-scene"), { ssr: false })

let webglSupport: boolean | undefined

function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement("canvas")
    webglSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    webglSupport = false
  }
  return webglSupport
}

const noSubscribe = () => () => {}

export function Hero() {
  const reduce = useReducedMotion()
  // null on the server: render the 3D layout, then decide in the browser.
  const webgl = useSyncExternalStore(noSubscribe, hasWebGL, () => null)
  const mode = webgl === null ? "pending" : reduce || !webgl ? "static" : "3d"
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: leave } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const [status, setStatus] = useState<HeroStatus>({ index: 0, phase: "old", year: SITE_PAIRS[0].year })
  const copyY = useTransform(leave, [0, 1], [0, -120])
  const copyOpacity = useTransform(leave, [0, 0.7], [1, 0])

  if (mode === "static") {
    return (
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36">
        <div className="beam" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 md:grid-cols-2">
          <HeroCopy />
          <ConceptCompare />
        </div>
      </section>
    )
  }

  const pair = SITE_PAIRS[status.index]

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-label="Ryvia rebuilds dated websites">
      <div className="beam beam-live" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{ background: "radial-gradient(60% 55% at 70% 55%, rgba(255,255,255,0.07), transparent 70%)" }}
      />
      <div className="absolute inset-0">{mode === "3d" ? <RebuildScene leave={leave} onStatus={setStatus} /> : null}</div>

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative mx-auto flex h-full max-w-6xl flex-col px-5 pt-24 sm:px-6 [@media(min-aspect-ratio:5/4)]:justify-center [@media(min-aspect-ratio:5/4)]:pt-0"
      >
        <div className="max-w-xl md:max-w-[31rem]">
          <HeroCopy />
        </div>
      </motion.div>

      {/* What is on screen right now, and the year it is from. */}
      <div className="pointer-events-none absolute right-5 bottom-6 left-5 flex items-end justify-between sm:right-8 sm:left-8 md:bottom-10">
        <div>
          <div className="flex gap-1.5" aria-hidden>
            {SITE_PAIRS.map((p, i) => (
              <span
                key={p.label}
                className={`h-1 rounded-full transition-all duration-500 ${i === status.index ? "w-8 bg-white" : "w-3 bg-white/35"}`}
              />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={`${status.index}-${status.phase === "new"}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="mt-3 text-sm text-white/80"
            >
              {status.phase === "new" ? (
                <>
                  {pair.label}, <span className="text-white">rebuilt by Ryvia</span>
                </>
              ) : (
                <>{pair.label} site, as it looked in {pair.year}</>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/62">Year</div>
          <div className="font-display text-5xl leading-none text-white tabular-nums md:text-6xl">{status.year}</div>
        </div>
      </div>
    </section>
  )
}

function HeroCopy() {
  return (
    <div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        Website studio for local businesses
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-shine mt-6 text-[2.7rem] leading-[0.98] sm:text-6xl [@media(min-aspect-ratio:5/4)]:lg:text-[5rem]"
      >
        Your website should look as good as your work.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 max-w-md text-base leading-relaxed text-white/76 sm:text-lg"
      >
        Ryvia redesigns websites for local businesses. You see your new homepage before you pay, and the price stops at $500.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="mt-9 flex flex-wrap items-center gap-3"
      >
        <Link
          href="/audit"
          className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/85"
        >
          Get your free preview
        </Link>
        <a
          href="#work"
          className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/85 transition hover:border-white/40 hover:text-white"
        >
          See the work
        </a>
      </motion.div>
    </div>
  )
}
