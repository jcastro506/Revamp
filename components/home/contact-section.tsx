"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/lib/site"

const field =
  "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-2.5 text-[15px] text-white outline-none transition placeholder-transparent focus:border-white/40 focus:bg-white/[0.05]"
const floatLabel =
  "pointer-events-none absolute top-2 left-4 text-[11px] text-white/45 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-focus:top-2 peer-focus:text-[11px]"

type Status = "idle" | "sending" | "sent" | "error"

export function ContactSection() {
  const startedAt = useRef(Date.now())
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState("")

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = Object.fromEntries(form.entries()) as Record<string, string>
    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      setError("Add your name, email and a short message.")
      return
    }
    setError(null)
    setStatus("sending")
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, kind: "contact", elapsedMs: Date.now() - startedAt.current }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || "That didn’t send.")
      }
      setSentTo(body.email)
      setStatus("sent")
    } catch (err) {
      setStatus("error")
      setError(
        `${err instanceof Error ? err.message : "That didn’t send."} You can email ${CONTACT_EMAIL} directly instead.`,
      )
    }
  }

  return (
    <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-white/45 uppercase">Contact</p>
        <h2 className="text-shine mt-5 text-5xl leading-[1.02] sm:text-6xl">Talk to the person who builds it.</h2>
        <p className="mt-6 max-w-sm text-base leading-relaxed text-white/55">
          A question, a quote, or a site you want a second opinion on. It comes straight to my inbox, and I answer it myself.
        </p>
        <div className="mt-10 space-y-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 transition hover:border-white/30 hover:bg-white/[0.03]"
          >
            <span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">Email</span>
              <span className="mt-1 block text-white/90">{CONTACT_EMAIL}</span>
            </span>
            <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-white">→</span>
          </a>
          <a
            href={CONTACT_PHONE_HREF}
            className="group flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 transition hover:border-white/30 hover:bg-white/[0.03]"
          >
            <span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">Call or text</span>
              <span className="mt-1 block text-white/90">{CONTACT_PHONE_DISPLAY}</span>
            </span>
            <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-white">→</span>
          </a>
        </div>
      </div>

      <div className="card relative overflow-hidden p-6 sm:p-9">
        <AnimatePresence mode="wait" initial={false}>
          {status === "sent" ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[420px] flex-col items-start justify-center"
              role="status"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                <svg viewBox="0 0 16 16" className="h-5 w-5" aria-hidden>
                  <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </div>
              <h3 className="text-shine mt-6 text-4xl">Got it. Thank you.</h3>
              <p className="mt-3 max-w-sm text-white/55">
                Your message is in my inbox. I’ll reply to <span className="text-white/85">{sentTo}</span>, usually within a day.
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -8 }} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="relative block">
                  <input name="name" autoComplete="name" placeholder="Your name" className={field} maxLength={120} required />
                  <span className={floatLabel}>Your name</span>
                </label>
                <label className="relative block">
                  <input name="businessName" autoComplete="organization" placeholder="Business" className={field} maxLength={160} />
                  <span className={floatLabel}>Business</span>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="relative block">
                  <input name="email" type="email" autoComplete="email" placeholder="Email" className={field} maxLength={200} required />
                  <span className={floatLabel}>Email</span>
                </label>
                <label className="relative block">
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Phone (optional)" className={field} maxLength={40} />
                  <span className={floatLabel}>Phone (optional)</span>
                </label>
              </div>
              <label className="relative block">
                <input name="websiteUrl" type="url" placeholder="Current website (optional)" className={field} maxLength={300} />
                <span className={floatLabel}>Current website (optional)</span>
              </label>
              <label className="relative block">
                <textarea
                  name="message"
                  rows={5}
                  placeholder="What can I help with?"
                  className={`${field} resize-none`}
                  maxLength={4000}
                  required
                />
                <span className={floatLabel}>What can I help with?</span>
              </label>
              {/* Left empty by people; bots fill it in. */}
              <div className="absolute -left-[9999px]" aria-hidden>
                <label>
                  Company website
                  <input name="company_site" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {error ? (
                <p className="text-sm text-[#ff8a8a]" role="alert">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative w-full overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition hover:bg-white/90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="text-center text-xs text-white/35">Goes straight to {CONTACT_EMAIL}. Never sold, never added to a list.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
