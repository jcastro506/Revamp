import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { SITE_NAME } from "@/lib/site"

export const ogImageAlt = `${SITE_NAME} | Website redesigns for local businesses`
export const ogImageSize = { width: 1200, height: 630 }
export const ogImageContentType = "image/png"

export async function createOgImage() {
  const [serif, sans, sansMedium] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/Geist-Medium.ttf")),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#f0f0f0",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.06) 46%, rgba(255,255,255,0.12) 49%, rgba(255,255,255,0.04) 53%, transparent 62%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1.5px solid rgba(255,255,255,0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Geist",
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.04em",
            }}
          >
            R
          </div>
          <div
            style={{
              fontFamily: "Geist",
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.03em",
            }}
          >
            {SITE_NAME}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: "Instrument Serif",
              fontSize: 84,
              lineHeight: 0.96,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              maxWidth: 920,
            }}
          >
            Website redesigns for local businesses
          </div>
          <div
            style={{
              fontFamily: "Geist",
              fontSize: 28,
              color: "rgba(255,255,255,0.72)",
              letterSpacing: "-0.02em",
            }}
          >
            A custom homepage preview before you pay anything.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Geist",
            fontSize: 22,
            color: "rgba(255,255,255,0.62)",
          }}
        >
          <div>ryvia.ai</div>
          <div>$300, one time</div>
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Geist", data: sans, style: "normal", weight: 400 },
        { name: "Geist", data: sansMedium, style: "normal", weight: 500 },
      ],
    },
  )
}
