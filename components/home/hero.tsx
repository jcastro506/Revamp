"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRef, useState, useSyncExternalStore } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ConceptCompare } from "@/components/concept-compare"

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

const START_YEAR = 2009
const END_YEAR = 2026

export function Hero() {
  const reduce = useReducedMotion()
  // null on the server: render the tall 3D layout, then decide in the browser.
  const webgl = useSyncExternalStore(noSubscribe, hasWebGL, () => null)
  const mode = webgl === null ? "pending" : reduce || !webgl ? "static" : "3d"
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const [year, setYear] = useState(START_YEAR)

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.04) / 0.72))
    setYear(Math.round(START_YEAR + t * (END_YEAR - START_YEAR)))
  })

  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])
  const beforeOpacity = useTransform(scrollYProgress, [0, 0.12, 0.2], [1, 1, 0])
  const afterOpacity = useTransform(scrollYProgress, [0.62, 0.78], [0, 1])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40])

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

  return (
    <section ref={ref} className="relative h-[300vh] md:h-[320vh]" aria-label="Ryvia rebuilds a dated website">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="beam beam-live" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{ background: "radial-gradient(60% 55% at 70% 55%, rgba(255,255,255,0.07), transparent 70%)" }}
        />
        <div className="absolute inset-0">{mode === "3d" ? <RebuildScene progress={scrollYProgress} /> : null}</div>

        <motion.div style={{ y: copyY }} className="relative mx-auto flex h-full max-w-6xl flex-col px-5 pt-24 sm:px-6 [@media(min-aspect-ratio:5/4)]:justify-center [@media(min-aspect-ratio:5/4)]:pt-0">
          <div className="max-w-xl md:max-w-[31rem]">
            <HeroCopy />
          </div>
        </motion.div>

        {/* The year ticks forward as the site rebuilds. */}
        <div className="pointer-events-none absolute right-5 bottom-6 left-5 flex items-end justify-between sm:right-8 sm:left-8 md:bottom-10">
          <div className="font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">
            <motion.span style={{ opacity: beforeOpacity }} className="block">
              A real kind of small-business site
            </motion.span>
            <motion.span style={{ opacity: afterOpacity }} className="-mt-4 block text-white/70">
              Same business. Rebuilt by Ryvia.
            </motion.span>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">Year</div>
            <div className="font-display text-5xl leading-none text-white tabular-nums md:text-6xl">{year}</div>
          </div>
        </div>

        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase">Scroll to rebuild</span>
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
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
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70 backdrop-blur"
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
        className="mt-6 max-w-md text-base leading-relaxed text-white/60 sm:text-lg"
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
