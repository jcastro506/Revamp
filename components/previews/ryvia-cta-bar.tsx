"use client"

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from "react"

const STORAGE_PREFIX = "ryvia-preview-cta:"
const JOSH_TEL = "tel:+16313357603"
const JOSH_SMS = "sms:+16313357603"
const JOSH_MAIL = "mailto:josh@ryvia.ai"

export type RyviaCtaBarProps = {
  slug: string
  businessName: string
  accent?: string
  background?: string
  text?: string
}

function storageKey(slug: string) {
  return `${STORAGE_PREFIX}${slug}`
}

function readDismissed(slug: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey(slug)) === "1"
  } catch {
    return false
  }
}

function writeDismissed(slug: string) {
  try {
    window.sessionStorage.setItem(storageKey(slug), "1")
  } catch {
    // Storage can be blocked; dismissing still hides the bar for this view.
  }
}

function subscribeNoop() {
  return () => {}
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", onStoreChange)
  return () => media.removeEventListener("change", onStoreChange)
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function subscribeMobile(onStoreChange: () => void) {
  const media = window.matchMedia("(max-width: 767px)")
  media.addEventListener("change", onStoreChange)
  return () => media.removeEventListener("change", onStoreChange)
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches
}

function getServerFalse() {
  return false
}

function getClientTrue() {
  return true
}

function measureBusinessCallOffset(): number {
  if (window.innerWidth >= 768) return 0

  const viewportBottom = window.innerHeight
  let offset = 0
  const nodes = document.body.querySelectorAll<HTMLElement>("a, div, nav, footer, section")

  for (const el of nodes) {
    if (el.closest("[data-ryvia-cta]")) continue
    const style = window.getComputedStyle(el)
    if (style.position !== "fixed") continue
    if (style.display === "none" || style.visibility === "hidden") continue
    const rect = el.getBoundingClientRect()
    if (rect.height < 40 || rect.height > 180) continue
    if (rect.width < window.innerWidth * 0.7) continue
    if (rect.bottom < viewportBottom - 6) continue
    offset = Math.max(offset, Math.round(viewportBottom - rect.top))
  }

  return offset
}

function encodeQueryValue(value: string) {
  return encodeURIComponent(value).replace(/'/g, "%27")
}

function buildHrefs(businessName: string) {
  const smsBody = `Hi Josh, I saw the demo site for ${businessName}`
  const mailSubject = `Yes, I'm interested: ${businessName} demo`
  const mailBody = `Hi Josh, I saw the demo site you made for ${businessName} and I'm interested. Please reach out.`

  return {
    call: JOSH_TEL,
    text: `${JOSH_SMS}?&body=${encodeQueryValue(smsBody)}`,
    email: `${JOSH_MAIL}?subject=${encodeQueryValue(mailSubject)}&body=${encodeQueryValue(mailBody)}`,
  }
}

export function RyviaCtaBar({ slug, businessName, accent, background, text }: RyviaCtaBarProps) {
  const titleId = useId()
  const barRef = useRef<HTMLElement>(null)
  const isClient = useSyncExternalStore(subscribeNoop, getClientTrue, getServerFalse)
  const storedDismissed = useSyncExternalStore(subscribeNoop, () => readDismissed(slug), getServerFalse)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, getServerFalse)
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerFalse)
  const [manuallyDismissed, setManuallyDismissed] = useState(false)
  const [shown, setShown] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [callOffset, setCallOffset] = useState(0)
  const [barHeight, setBarHeight] = useState(168)
  const compact = isMobile && !expanded
  const dismissed = manuallyDismissed || storedDismissed
  const hrefs = buildHrefs(businessName)

  useEffect(() => {
    if (!isClient || dismissed) return

    const reveal = () => setShown(true)
    if (reducedMotion) {
      const frame = window.requestAnimationFrame(reveal)
      return () => window.cancelAnimationFrame(frame)
    }

    const timer = window.setTimeout(reveal, 1100)
    const onScroll = () => {
      if (window.scrollY > 48) reveal()
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    const frame = window.requestAnimationFrame(onScroll)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("scroll", onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [isClient, dismissed, reducedMotion])

  useEffect(() => {
    if (!isClient || dismissed) return

    const sync = () => {
      setCallOffset(measureBusinessCallOffset())
      const height = barRef.current?.getBoundingClientRect().height
      if (height) setBarHeight(Math.ceil(height))
    }

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync)
    if (barRef.current && observer) observer.observe(barRef.current)
    window.addEventListener("resize", sync)
    window.addEventListener("orientationchange", sync)
    const frame = window.requestAnimationFrame(sync)

    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", sync)
      window.removeEventListener("orientationchange", sync)
      window.cancelAnimationFrame(frame)
    }
  }, [isClient, dismissed, shown, expanded, compact])

  const dismiss = () => {
    writeDismissed(slug)
    setManuallyDismissed(true)
    setShown(false)
  }

  const ink = text?.trim() || "#161513"
  const paper = background?.trim() || "rgba(255, 252, 247, 0.94)"
  const line = accent?.trim() || "#2A2723"
  const stacked = callOffset > 0
  const spacerHeight = dismissed ? 0 : barHeight + (stacked ? 16 : 20)

  const surface: CSSProperties = {
    background: paper,
    color: ink,
    borderColor: "rgba(22, 21, 19, 0.14)",
    boxShadow: "0 18px 40px -24px rgba(16, 14, 12, 0.55)",
  }

  return (
    <>
      <div
        aria-hidden
        className="ryvia-cta-spacer"
        data-ryvia-cta-spacer=""
        style={{ height: dismissed ? 0 : spacerHeight }}
      />
      <style>{`
        .ryvia-cta-spacer {
          pointer-events: none;
        }
        .ryvia-cta-bar {
          position: fixed;
          z-index: 45;
          width: min(21.5rem, calc(100vw - 24px));
          margin-left: auto;
          border: 1px solid rgba(22, 21, 19, 0.14);
          border-radius: 18px;
          padding: 10px 12px 10px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .ryvia-cta-bar::before {
          content: "";
          display: block;
          height: 3px;
          margin: -10px -12px 8px;
          border-radius: 18px 18px 0 0;
          background: ${line};
        }
        .ryvia-cta-kicker {
          margin: 0;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: ${ink};
        }
        .ryvia-cta-title {
          margin: 2px 0 0;
          padding-right: 40px;
          font-size: 1.05rem;
          line-height: 1.25;
          font-weight: 600;
          letter-spacing: -0.03em;
          color: ${ink};
        }
        .ryvia-cta-copy {
          margin: 4px 0 0;
          font-size: 12.5px;
          line-height: 1.4;
          color: ${ink};
        }
        .ryvia-cta-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 8px;
        }
        .ryvia-cta-actions a {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 0 12px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.02em;
          text-decoration: none;
          text-align: center;
        }
        .ryvia-cta-call,
        .ryvia-cta-text {
          border: 1px solid rgba(22, 21, 19, 0.22);
          background: #fff;
          color: ${ink};
        }
        .ryvia-cta-interest {
          grid-column: 1 / -1;
          background: #161513;
          color: #f7f4ee;
        }
        .ryvia-cta-close {
          position: absolute;
          top: 8px;
          right: 6px;
          display: inline-flex;
          height: 44px;
          width: 44px;
          align-items: center;
          justify-content: center;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: ${ink};
          cursor: pointer;
          font-size: 22px;
          line-height: 1;
        }
        .ryvia-cta-expand {
          display: none;
        }
        .ryvia-cta-bar a:focus-visible,
        .ryvia-cta-close:focus-visible,
        .ryvia-cta-expand:focus-visible {
          outline: 2px solid #161513;
          outline-offset: 2px;
        }
        @media (max-width: 767px) {
          .ryvia-cta-bar {
            left: 12px;
            right: 12px;
            width: auto;
            margin: 0;
          }
          .ryvia-cta-bar[data-compact="true"] {
            padding: 8px 52px 8px 12px;
            border-radius: 999px;
          }
          .ryvia-cta-bar[data-compact="true"]::before {
            display: none;
          }
          .ryvia-cta-bar[data-compact="true"] .ryvia-cta-kicker,
          .ryvia-cta-bar[data-compact="true"] .ryvia-cta-actions {
            display: none;
          }
          .ryvia-cta-bar[data-compact="true"] .ryvia-cta-title {
            margin: 0;
            padding-right: 0;
            font-size: 0.95rem;
          }
          .ryvia-cta-bar[data-compact="true"] .ryvia-cta-copy {
            margin: 1px 0 0;
            font-size: 12px;
          }
          .ryvia-cta-bar[data-compact="true"] .ryvia-cta-close {
            top: 50%;
            right: 4px;
            transform: translateY(-50%);
          }
          .ryvia-cta-expand {
            display: inline-flex;
            width: 100%;
            min-height: 44px;
            align-items: center;
            justify-content: flex-start;
            border: 0;
            background: transparent;
            color: inherit;
            padding: 0;
            text-align: left;
            cursor: pointer;
          }
          .ryvia-cta-expand .ryvia-cta-title,
          .ryvia-cta-expand .ryvia-cta-copy {
            display: block;
          }
          .ryvia-cta-bar:not([data-compact="true"]) .ryvia-cta-expand {
            display: none;
          }
        }
        @media (min-width: 768px) {
          .ryvia-cta-bar {
            left: auto;
            right: max(16px, env(safe-area-inset-right, 0px));
            bottom: max(16px, env(safe-area-inset-bottom, 0px)) !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ryvia-cta-bar {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
      {isClient && !dismissed ? (
        <aside
          ref={barRef}
          data-ryvia-cta=""
          data-compact={compact ? "true" : "false"}
          aria-labelledby={titleId}
          className="ryvia-cta-bar"
          style={{
            ...surface,
            bottom: stacked
              ? callOffset + 8
              : "max(12px, env(safe-area-inset-bottom, 0px))",
            opacity: shown ? 1 : 0,
            transform: shown || reducedMotion ? "translateY(0)" : "translateY(10px)",
            pointerEvents: shown ? "auto" : "none",
            transition: reducedMotion ? "none" : "opacity 280ms ease, transform 280ms ease",
          }}
        >
          <p className="ryvia-cta-kicker">Ryvia</p>
          {compact ? (
            <button
              type="button"
              className="ryvia-cta-expand"
              aria-expanded="false"
              aria-controls={`${titleId}-actions`}
              onClick={() => setExpanded(true)}
            >
              <span>
                <span id={titleId} className="ryvia-cta-title">
                  Like it? Make it yours.
                </span>
                <span className="ryvia-cta-copy">This is a demo by Ryvia.</span>
              </span>
            </button>
          ) : (
            <>
              <h2 id={titleId} className="ryvia-cta-title">
                Like it? Make it yours.
              </h2>
              <p className="ryvia-cta-copy">This is a demo by Ryvia.</p>
            </>
          )}
          <button type="button" className="ryvia-cta-close" onClick={dismiss} aria-label="Dismiss Ryvia demo bar">
            <span aria-hidden>×</span>
          </button>
          <div id={`${titleId}-actions`} className="ryvia-cta-actions" hidden={compact}>
            <a className="ryvia-cta-call" href={hrefs.call}>
              Call Josh
            </a>
            <a className="ryvia-cta-text" href={hrefs.text}>
              Text Josh
            </a>
            <a className="ryvia-cta-interest" href={hrefs.email}>
              Yes, I&apos;m interested
            </a>
          </div>
        </aside>
      ) : null}
    </>
  )
}
