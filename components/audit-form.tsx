"use client"

import { useState } from "react"
import Link from "next/link"
import { getPreview } from "@/lib/previews"

const BUSINESS_TYPES = [
  "Home services",
  "Restaurant",
  "Dental or medical",
  "Retail",
  "Professional services",
  "Other",
]

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/55 focus:border-white/40"

export function AuditForm({ previewRef = "" }: { previewRef?: string }) {
  const ref = previewRef.trim()
  const preview = ref ? getPreview(ref) : undefined
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    websiteUrl: "",
    businessType: "",
    message: "",
  })

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    setError(null)
    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Add your name and email so we can send the preview.")
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ...(ref ? { ref } : {}),
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || "Submission failed.")
      }
      setIsSubmitted(true)
      window.scrollTo(0, 0)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="card px-6 py-16 text-center sm:px-10">
        <p className="text-[11px] font-medium tracking-[0.18em] text-white/76 uppercase">Received</p>
        <h2 className="mt-4 font-display text-4xl font-normal tracking-[-0.03em]">We have it.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/74">
          The preview goes to <span className="text-white">{formData.email}</span>. Expect it within two days.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium text-black">
          Back home
        </Link>
      </div>
    )
  }

  return (
    <form
      className="card p-6 sm:p-10"
      onSubmit={(event) => {
        event.preventDefault()
        void handleSubmit()
      }}
    >
      {preview ? (
        <p className="mb-8 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-white/80">
          You came from the homepage concept for <span className="font-medium text-white">{preview.businessName}</span>.
          Tell us about yours.
        </p>
      ) : null}

      <div className="space-y-6">
        <div>
          <label htmlFor="lead-name" className="mb-2 block text-sm font-medium">
            Your name
          </label>
          <input
            id="lead-name"
            required
            className={inputClass}
            value={formData.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Jordan Hale"
            autoComplete="name"
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              id="lead-email"
              type="email"
              required
              className={inputClass}
              value={formData.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@yourbusiness.com"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="lead-phone" className="mb-2 block text-sm font-medium">
              Phone
            </label>
            <input
              id="lead-phone"
              type="tel"
              className={inputClass}
              value={formData.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="(555) 010-0142"
              autoComplete="tel"
            />
          </div>
        </div>
        <div>
          <label htmlFor="lead-business" className="mb-2 block text-sm font-medium">
            Business name
          </label>
          <input
            id="lead-business"
            className={inputClass}
            value={formData.businessName}
            onChange={(event) => updateField("businessName", event.target.value)}
            placeholder="Harbor & Main Plumbing"
          />
        </div>
        <div>
          <label htmlFor="lead-website" className="mb-2 block text-sm font-medium">
            Current website <span className="font-normal text-white/62">if you have one</span>
          </label>
          <input
            id="lead-website"
            type="url"
            className={inputClass}
            value={formData.websiteUrl}
            onChange={(event) => updateField("websiteUrl", event.target.value)}
            placeholder="https://"
          />
        </div>
        <fieldset>
          <legend className="mb-3 text-sm font-medium">What kind of business is it?</legend>
          <div className="grid grid-cols-2 gap-2">
            {BUSINESS_TYPES.map((type) => {
              const selected = formData.businessType === type
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateField("businessType", type)}
                  className={`rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
                    selected
                      ? "border-white bg-white text-black"
                      : "border-white/10 bg-white/[0.02] text-white/80 hover:border-white/40"
                  }`}
                  aria-pressed={selected}
                >
                  {type}
                </button>
              )
            })}
          </div>
        </fieldset>
        <div>
          <label htmlFor="lead-message" className="mb-2 block text-sm font-medium">
            Anything we should know <span className="font-normal text-white/62">optional</span>
          </label>
          <textarea
            id="lead-message"
            rows={4}
            className={`${inputClass} resize-none`}
            value={formData.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="What is wrong with the current site, or what the new one has to do."
          />
        </div>
        {error ? <p className="text-sm text-[#ff8a8a]">{error}</p> : null}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/85 disabled:opacity-50"
        >
          {isSubmitting ? "Sending…" : "Request my preview"}
        </button>
        <p className="text-center text-xs leading-relaxed text-white/62">
          This goes straight to Ryvia. We use it to build your preview, and we do not sell the address.
        </p>
      </div>
    </form>
  )
}
