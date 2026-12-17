import { NextResponse } from "next/server"
import { Resend } from "resend"
import { getPreview, sanitizePreviewRef } from "@/lib/previews"
import { CONTACT_EMAIL, getSiteUrl, SITE_NAME } from "@/lib/site"

// Where leads are delivered
const TO_EMAIL = CONTACT_EMAIL
// Resend's shared sender works with no domain setup. Once a Ryvia sending
// domain is verified in Resend, swap this for a branded address on that domain.
const FROM_EMAIL = `${SITE_NAME} Leads <onboarding@resend.dev>`

type LeadPayload = {
  name?: string
  email?: string
  phone?: string
  businessName?: string
  websiteUrl?: string
  businessType?: string
  message?: string
  ref?: string
  /** "contact" for the homepage contact form; absent for preview requests. */
  kind?: string
  /** Honeypot: people never see this field. */
  company_site?: string
  elapsedMs?: number
}

const MAX_FIELD = 4000

function clip(value: unknown, max = 300) {
  if (typeof value !== "string") return ""
  const text = value.trim().slice(0, max)
  // Single-line fields must not carry line breaks into an email subject.
  return max < MAX_FIELD ? text.replace(/[\r\n]+/g, " ") : text
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email is not configured. Missing RESEND_API_KEY." },
        { status: 500 },
      )
    }

    const resend = new Resend(apiKey)

    const data = (await request.json()) as LeadPayload

    // Bots fill the hidden field or submit faster than a person can type.
    // Tell them it worked and send nothing.
    if (clip(data.company_site) || (typeof data.elapsedMs === "number" && data.elapsedMs < 2500)) {
      return NextResponse.json({ ok: true })
    }

    const isContact = data.kind === "contact"
    const name = clip(data.name, 120)
    const email = clip(data.email, 200)

    // Minimal server-side validation
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      )
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 })
    }

    const ref = sanitizePreviewRef(data.ref)
    const preview = ref ? getPreview(ref) : undefined
    const previewLabel = ref ? (preview ? `${ref} — ${preview.businessName}` : ref) : null

    const business = clip(data.businessName, 160)
    const message = clip(data.message, MAX_FIELD)
    if (isContact && !message) {
      return NextResponse.json({ error: "Add a short message." }, { status: 400 })
    }

    const rows: [string, string][] = [
      ["Name", name],
      ["Email", email],
      ["Phone", clip(data.phone, 40) || "—"],
      ["Business", business || "—"],
      ["Current website", clip(data.websiteUrl) || "—"],
      ...(isContact ? [] : ([["Business type", clip(data.businessType, 80) || "—"]] as [string, string][])),
      [isContact ? "Message" : "What they want", message || "—"],
    ]

    if (previewLabel) {
      rows.push(["Preview reference", previewLabel])
    }

    const html = `
      <div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#111">
        <h2 style="margin:0 0 4px">${isContact ? "New message from the website" : "New redesign preview request"}</h2>
        <p style="margin:0 0 20px;color:#666">Submitted from ${escapeHtml(getSiteUrl())}</p>
        <table style="width:100%;border-collapse:collapse">
          ${rows
            .map(
              ([label, value]) => `
            <tr>
              <td style="padding:10px 12px;border:1px solid #eee;background:#fafafa;font-weight:600;width:150px;vertical-align:top">${escapeHtml(
                label,
              )}</td>
              <td style="padding:10px 12px;border:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td>
            </tr>`,
            )
            .join("")}
        </table>
      </div>
    `

    const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n")

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: isContact
        ? `New message from ${business || name}`
        : `New redesign request — ${business || name}${ref ? ` · preview ${ref}` : ""}`,
      html,
      text,
    })

    if (error) {
      console.error("[lead] Resend error:", error)
      return NextResponse.json({ error: "Could not send your request. Please try again." }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[lead] route error:", err)
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
  }
}
