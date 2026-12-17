"use client"

import { useSyncExternalStore } from "react"

let supported: boolean | undefined

function check() {
  if (supported !== undefined) return supported
  try {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const c = document.createElement("canvas")
    supported = !reduce && Boolean(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    supported = false
  }
  return supported
}

const noop = () => () => {}

/** True in a browser that can draw WebGL and hasn't asked for less motion. */
export function use3D() {
  return useSyncExternalStore(noop, check, () => false)
}
