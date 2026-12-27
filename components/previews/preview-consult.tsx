"use client"

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

export type ConsultTheme = {
  ink: string
  paper: string
  accent: string
  muted: string
  surface: string
  field: string
  displayClass?: string
}

export function PreviewConsultDrawer({
  open,
  onClose,
  lead,
  theme,
  title,
}: {
  open: boolean
  onClose: () => void
  lead: LeadPreview
  theme: ConsultTheme
  title: string
}) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const display = theme.displayClass ?? ""

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        type="button"
        className="absolute inset-0"
        style={{ backgroundColor: `${theme.ink}8c` }}
        aria-label="Close consultation drawer"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full max-w-md min-w-0 flex-col overflow-x-hidden overflow-y-auto p-6 shadow-[-20px_0_60px_rgba(8,16,28,0.28)] sm:p-8"
        style={{ backgroundColor: theme.paper, color: theme.ink }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase" style={{ color: theme.accent }}>
              Preview demo
            </p>
            <h2 id={titleId} className={`${display} mt-2 text-3xl tracking-[-0.03em]`}>
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center border text-xl"
            style={{ borderColor: `${theme.ink}26` }}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed" style={{ color: theme.muted }}>
          This drawer is part of the homepage preview. It does not submit to a live booking system. Call{" "}
          <a href={toTelHref(lead.phone)} className="font-semibold underline-offset-4 hover:underline">
            {lead.phone}
          </a>
          {lead.email ? <> or email {lead.legalName ?? lead.businessName} directly.</> : <> to reach {lead.legalName ?? lead.businessName} directly.</>}
        </p>
        <div className="mt-6 min-w-0">
          <PreviewConsultForm lead={lead} theme={theme} />
        </div>
      </div>
    </div>
  )
}

export function PreviewConsultForm({
  lead,
  theme,
  compact = false,
}: {
  lead: LeadPreview
  theme: ConsultTheme
  compact?: boolean
}) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [service, setService] = useState(lead.services[0] ?? "")
  const [note, setNote] = useState("")
  const [ready, setReady] = useState(false)

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Request for ${lead.legalName ?? lead.businessName}`)
    const body = encodeURIComponent(
      [`Name: ${name || "(not given)"}`, `Phone: ${phone || "(not given)"}`, `Service: ${service}`, note ? `Note: ${note}` : ""]
        .filter(Boolean)
        .join("\n"),
    )
    return `mailto:${lead.email}?subject=${subject}&body=${body}`
  }, [lead.businessName, lead.email, lead.legalName, name, note, phone, service])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setReady(true)
  }

  const fieldClass = "box-border min-h-12 w-full min-w-0 max-w-full border px-3 text-base outline-none"

  return (
    <form
      onSubmit={onSubmit}
      className={`w-full min-w-0 max-w-full border p-5 ${compact ? "shadow-[0_16px_40px_rgba(18,32,51,0.06)]" : ""}`}
      style={{ borderColor: `${theme.ink}1a`, backgroundColor: theme.surface, color: theme.ink }}
    >
      <p className="text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: theme.accent }}>
        Preview demo form
      </p>
      <div className="mt-4 grid min-w-0 gap-3">
        <label className="grid min-w-0 gap-1.5 text-sm">
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            style={{ borderColor: `${theme.ink}26`, backgroundColor: theme.field }}
            autoComplete="name"
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Phone
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldClass}
            style={{ borderColor: `${theme.ink}26`, backgroundColor: theme.field }}
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Service
          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={fieldClass}
            style={{ borderColor: `${theme.ink}26`, backgroundColor: theme.field }}
          >
            {lead.services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Note
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            className="box-border w-full min-w-0 max-w-full border px-3 py-2 text-base outline-none"
            style={{ borderColor: `${theme.ink}26`, backgroundColor: theme.field }}
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center px-4 text-sm font-semibold"
        style={{ backgroundColor: theme.ink, color: theme.paper }}
      >
        {lead.email ? "Prepare call or email" : "Prepare a call"}
      </button>
      {ready ? (
        <div
          className="mt-4 border p-4 text-sm leading-relaxed"
          style={{ borderColor: `${theme.accent}66`, backgroundColor: theme.field }}
          role="status"
        >
          <p>This preview does not send the form. Continue with a direct call{lead.email ? " or email" : ""}.</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href={toTelHref(lead.phone)} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
              Call {lead.phone}
            </a>
            {lead.email ? (
              <a href={mailto} className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                Email {lead.email}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  )
}
