"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const STEPS = [
  {
    n: "01",
    title: "Send the site you have",
    body: "The form takes about thirty seconds. A link is enough. No site yet? Say so.",
    time: "30 seconds",
  },
  {
    n: "02",
    title: "See your new homepage",
    body: "We design a real preview of your homepage and send you the link. You don’t pay to see it.",
    time: "Before you pay",
  },
  {
    n: "03",
    title: "Approve it, and we launch",
    body: "Like it? We build the rest and put it live on your domain. Capped at $500. No retainer.",
    time: "One to three weeks",
  },
]

export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] })
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <ol ref={ref} className="relative space-y-20 pl-10 md:space-y-28 md:pl-16">
      <div className="absolute top-2 bottom-2 left-[5px] w-px bg-white/10 md:left-[7px]" aria-hidden>
        <motion.div style={{ height: fill }} className="w-px bg-gradient-to-b from-white via-white to-white/30" />
      </div>
      {STEPS.map((step) => (
        <Step key={step.n} step={step} />
      ))}
    </ol>
  )
}

function Step({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <motion.li
      initial={{ opacity: 0.25 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-40% 0px -40% 0px" }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <span className="absolute top-3 -left-10 h-[11px] w-[11px] rounded-full border border-white/40 bg-black md:-left-16 md:h-[15px] md:w-[15px]" />
      <div className="font-mono text-xs tracking-[0.2em] text-white/40">STEP {step.n}</div>
      <h3 className="text-shine mt-3 text-4xl leading-tight sm:text-5xl">{step.title}</h3>
      <p className="mt-4 max-w-md text-base leading-relaxed text-white/55">{step.body}</p>
      <p className="mt-5 inline-flex rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
        {step.time}
      </p>
    </motion.li>
  )
}
