import type { TradeKind } from "@/lib/preview-theme"

/**
 * Hero artwork drawn in SVG and animated in CSS: water moving through copper
 * for plumbers, current running through traces for electricians, and slow
 * ripples for drain and septic. No photos to load, sharp at any size.
 */
export function TradeArt({ kind, glow, className = "" }: { kind: TradeKind; glow: string; className?: string }) {
  if (kind === "electrical") return <Circuit glow={glow} className={className} />
  if (kind === "drain") return <Ripples glow={glow} className={className} />
  return <Pipes glow={glow} className={className} />
}

function Pipes({ glow, className }: { glow: string; className: string }) {
  const runs = [
    "M-20 330 H170 Q220 330 220 280 V170 Q220 120 270 120 H460",
    "M-20 410 H300 Q350 410 350 360 V250 Q350 200 400 200 H460",
    "M90 -20 V60 Q90 110 140 110 H180 Q220 110 220 150",
  ]
  return (
    <svg viewBox="0 0 440 440" className={className} aria-hidden>
      <defs>
        <linearGradient id="copper" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#E9B98A" />
          <stop offset="0.5" stopColor="#B9774A" />
          <stop offset="1" stopColor="#7C4A2C" />
        </linearGradient>
        <radialGradient id="pipeGlow" cx="0.55" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glow} stopOpacity="0.35" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="230" r="210" fill="url(#pipeGlow)" className="art-breathe" />
      {runs.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="30" strokeLinecap="round" transform="translate(4 8)" />
          <path d={d} fill="none" stroke="url(#copper)" strokeWidth="26" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" transform="translate(-3 -6)" />
          <path
            d={d}
            fill="none"
            stroke={glow}
            strokeWidth="8"
            strokeLinecap="round"
            className="art-flow"
            style={{ animationDelay: `${i * -1.3}s`, filter: `drop-shadow(0 0 6px ${glow})` }}
          />
        </g>
      ))}
      {[
        [220, 280],
        [350, 360],
        [220, 150],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 22} y={y - 14} width="44" height="28" rx="6" fill="#C98A5C" />
          <rect x={x - 22} y={y - 14} width="44" height="6" rx="3" fill="#F2CBA3" opacity="0.7" />
        </g>
      ))}
      <g className="art-drip">
        <path d="M400 214 q8 14 0 22 q-8 -8 0 -22z" fill={glow} />
      </g>
    </svg>
  )
}

function Circuit({ glow, className }: { glow: string; className: string }) {
  const traces = [
    "M-10 90 H120 L160 130 H260 L300 90 H450",
    "M-10 220 H90 L130 260 H220",
    "M220 260 H330 L370 220 H450",
    "M-10 350 H160 L200 310 H300 L340 350 H450",
    "M220 -10 V120",
    "M220 300 V450",
  ]
  return (
    <svg viewBox="0 0 440 440" className={className} aria-hidden>
      <defs>
        <radialGradient id="core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glow} stopOpacity="0.9" />
          <stop offset="0.35" stopColor={glow} stopOpacity="0.25" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#fff" opacity="0.14" />
        </pattern>
      </defs>
      <rect width="440" height="440" fill="url(#dots)" />
      {traces.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="3" />
          <path
            d={d}
            fill="none"
            stroke={glow}
            strokeWidth="3.5"
            strokeLinecap="round"
            className="art-current"
            style={{ animationDelay: `${i * -0.7}s`, filter: `drop-shadow(0 0 5px ${glow})` }}
          />
        </g>
      ))}
      <circle cx="220" cy="210" r="170" fill="url(#core)" className="art-breathe" />
      <g transform="translate(220 210)">
        <rect x="-62" y="-62" width="124" height="124" rx="22" fill="#0B0D12" stroke="#fff" strokeOpacity="0.18" />
        {[-40, -20, 0, 20, 40].map((o) => (
          <g key={o}>
            <rect x={o - 3} y="-74" width="6" height="12" rx="2" fill="#fff" opacity="0.35" />
            <rect x={o - 3} y="62" width="6" height="12" rx="2" fill="#fff" opacity="0.35" />
          </g>
        ))}
        <path d="M8 -36 L-20 6 H2 L-8 38 L24 -8 H2 Z" fill={glow} className="art-bolt" style={{ filter: `drop-shadow(0 0 12px ${glow})` }} />
      </g>
      {[
        [120, 90],
        [300, 90],
        [130, 260],
        [370, 220],
        [200, 310],
        [340, 350],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#0B0D12" stroke={glow} strokeWidth="2" />
      ))}
    </svg>
  )
}

function Ripples({ glow, className }: { glow: string; className: string }) {
  return (
    <svg viewBox="0 0 440 440" className={className} aria-hidden>
      <defs>
        <radialGradient id="pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glow} stopOpacity="0.45" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="220" r="200" fill="url(#pool)" className="art-breathe" />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx="220"
          cy="220"
          r="40"
          fill="none"
          stroke={glow}
          strokeWidth="2"
          className="art-ripple"
          style={{ animationDelay: `${i * 1.5}s` }}
        />
      ))}
      <g fill="none" strokeLinecap="round">
        {[
          "M-20 120 C100 80 160 200 220 220",
          "M460 120 C340 80 280 200 220 220",
          "M-20 330 C100 360 160 250 220 220",
          "M460 330 C340 360 280 250 220 220",
        ].map((d, i) => (
          <g key={i}>
            <path d={d} stroke="#fff" strokeOpacity="0.14" strokeWidth="18" />
            <path d={d} stroke={glow} strokeWidth="5" className="art-flow" style={{ animationDelay: `${i * -0.9}s`, filter: `drop-shadow(0 0 6px ${glow})` }} />
          </g>
        ))}
      </g>
      <circle cx="220" cy="220" r="46" fill="#0A0F0C" stroke="#fff" strokeOpacity="0.2" />
      <circle cx="220" cy="220" r="30" fill="none" stroke={glow} strokeWidth="3" strokeDasharray="6 8" className="art-spin" />
    </svg>
  )
}
