"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react"

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  return reduced
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: "div" | "section" | "article" | "li" | "header" | "footer"
}) {
  const ref = useRef<HTMLElement | null>(null)
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(true)
  const [instant, setInstant] = useState(false)

  useIsoLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    if (reduced) {
      setInstant(false)
      setVisible(true)
      return
    }

    const rect = node.getBoundingClientRect()
    const alreadyInView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (alreadyInView) {
      setInstant(false)
      setVisible(true)
      return
    }

    setInstant(true)
    setVisible(false)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInstant(false)
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  const style = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties

  return (
    <Tag
      ref={ref as never}
      className={`preview-reveal ${visible || reduced ? "is-in" : ""} ${instant ? "is-prep" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  )
}

export function useScrollProgress(enabled: boolean) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!enabled) {
      setProgress(0)
      return
    }

    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [enabled])

  return progress
}

export function useParallax(ref: RefObject<HTMLElement | null>, enabled: boolean, strength = 18) {
  useEffect(() => {
    const node = ref.current
    if (!node || !enabled) {
      if (node) node.style.transform = "translate3d(0,0,0)"
      return
    }

    let frame = 0
    const update = () => {
      const rect = node.getBoundingClientRect()
      const view = window.innerHeight || 1
      const offset = ((rect.top + rect.height / 2 - view / 2) / view) * strength
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      node.style.transform = "translate3d(0,0,0)"
    }
  }, [enabled, ref, strength])
}
