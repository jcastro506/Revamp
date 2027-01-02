export function ExactTelStickyCall({
  tel,
  phone,
  name,
  background,
  foreground,
  accent,
}: {
  tel: string
  phone: string
  name: string
  background: string
  foreground: string
  accent: string
}) {
  return (
    <a
      href={tel}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: background,
        color: foreground,
        boxShadow: `inset 0 3px 0 0 ${accent}`,
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}
