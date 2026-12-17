"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { CLIENTS, DEMOS, type ClientSite, type Demo } from "@/lib/demos"

function ClientFace({ client }: { client: ClientSite }) {
  return (
    <a href={client.url} target="_blank" rel="noopener" className="group block h-full" aria-label={`Open ${client.name}, a live client site, in a new tab`}>
      <div className="relative h-[300px] overflow-hidden rounded-[18px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/25 transition-transform duration-500 group-hover:-translate-y-1.5 sm:h-[370px]">
        <Image src={client.image} alt={`${client.name} homepage`} fill sizes="340px" className="object-cover object-left" />
        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-black shadow-lg">Client · Live site</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-white/90">
          {client.kind} <span className="text-white/60">· {client.name}</span>
        </span>
        <span className="shrink-0 text-white/70 transition group-hover:translate-x-0.5 group-hover:text-white">Visit ↗</span>
      </div>
    </a>
  )
}

function CardFace({ demo }: { demo: Demo }) {
  const { Poster } = demo
  return (
    <a
      href={`/work/${demo.slug}`}
      target="_blank"
      rel="noopener"
      className="group block h-full"
      aria-label={`Open the ${demo.kind.toLowerCase()} demo site, ${demo.name}, in a new tab`}
    >
      <div className="h-[300px] overflow-hidden rounded-[18px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15 transition-transform duration-500 group-hover:-translate-y-1.5 sm:h-[370px]">
        <Poster />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-white/90">
          {demo.kind} <span className="text-white/60">· {demo.name}</span>
        </span>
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
  const spin = useSpring(useTransform(scrollYProgress, [0, 1], [10, -(360 - 360 / (DEMOS.length + CLIENTS.length)) - 10]), { stiffness: 80, damping: 22, mass: 0.6 })
  const count = DEMOS.length + CLIENTS.length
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
              {CLIENTS.map((client, i) => (
                <div
                  key={client.url}
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * step}deg) translateZ(640px)` }}
                >
                  <ClientFace client={client} />
                </div>
              ))}
              {DEMOS.map((demo, i) => (
                <div
                  key={demo.slug}
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${(i + CLIENTS.length) * step}deg) translateZ(640px)` }}
                >
                  <CardFace demo={demo} />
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
        {CLIENTS.map((client) => (
          <div key={client.url} className="w-[78vw] shrink-0 snap-center">
            <ClientFace client={client} />
          </div>
        ))}
        {DEMOS.map((demo) => (
          <div key={demo.slug} className="w-[78vw] shrink-0 snap-center">
            <CardFace demo={demo} />
          </div>
        ))}
      </div>
    </>
  )
}
