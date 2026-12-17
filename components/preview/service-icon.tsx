/** A small line icon picked from the words in a service name. */
export function ServiceIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const n = name.toLowerCase()
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  let path: React.ReactNode
  if (/heater|thaw|frozen|furnace/.test(n)) {
    path = <path {...p} d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1 2.5 2 3 0-3 0-5 1-7.5Z" />
  } else if (/generator|electrical|wiring|panel|outlet|interior|exterior|residential|commercial/.test(n)) {
    path = <path {...p} d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z" />
  } else if (/light/.test(n)) {
    path = <path {...p} d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
  } else if (/emergency|24\/7|same day/.test(n)) {
    path = (
      <g {...p}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l3 2M9 2h6" />
      </g>
    )
  } else if (/video|inspection|camera|certif|occupancy/.test(n)) {
    path = (
      <g {...p}>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
      </g>
    )
  } else if (/drain|sewer|jet|grease|septic|sump/.test(n)) {
    path = (
      <g {...p}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7a5 5 0 1 1-5 5M12 10a2 2 0 1 1-2 2" />
      </g>
    )
  } else if (/remodel|bath|fixture|faucet|toilet/.test(n)) {
    path = <path {...p} d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3ZM6 12V6a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2" />
  } else if (/excavat|construction/.test(n)) {
    path = <path {...p} d="M3 20h18M5 20v-6l5-3 4 3v6M14 9l3-5 4 2-2 5" />
  } else {
    path = <path {...p} d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3 18l3 3 6.3-6.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {path}
    </svg>
  )
}
