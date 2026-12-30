"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export function ConceptCompare() {
  const frameRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(46)
  const [dragging, setDragging] = useState(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(94, Math.max(6, next)))
  }, [])

  useEffect(() => {
    if (!dragging) return
    const move = (event: MouseEvent | TouchEvent) => {
      const clientX = "touches" in event ? event.touches[0]?.clientX : event.clientX
      if (clientX == null) return
      updateFromClientX(clientX)
    }
    const stop = () => setDragging(false)
    window.addEventListener("mousemove", move)
    window.addEventListener("touchmove", move, { passive: false })
    window.addEventListener("mouseup", stop)
    window.addEventListener("touchend", stop)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("touchmove", move)
      window.removeEventListener("mouseup", stop)
      window.removeEventListener("touchend", stop)
    }
  }, [dragging, updateFromClientX])

  return (
    <figure className="w-full">
      <div className="mb-3 flex items-center justify-between gap-3">
        <figcaption className="text-[11px] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">
          Before · Sample Redesign Concept
        </figcaption>
        <p className="text-[11px] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">After</p>
      </div>
      <div
        ref={frameRef}
        className="relative aspect-[5/4] w-full touch-none overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white text-[13px] select-none sm:aspect-[16/11] sm:text-[15px]"
        onPointerDown={(event) => {
          setDragging(true)
          updateFromClientX(event.clientX)
        }}
      >
        <AfterMock />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <BeforeMock />
        </div>
        <div
          className="absolute inset-y-0 z-20 w-px bg-[#0A0A0B]"
          style={{ left: `${position}%` }}
        >
          <button
            type="button"
            role="slider"
            aria-label="Drag to compare the sample redesign"
            aria-valuemin={6}
            aria-valuemax={94}
            aria-valuenow={Math.round(position)}
            className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E3] bg-white text-[#0A0A0B] shadow-[0_8px_24px_rgba(10,10,11,0.12)]"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") setPosition((value) => Math.max(6, value - 4))
              if (event.key === "ArrowRight") setPosition((value) => Math.min(94, value + 4))
            }}
          >
            <span className="text-[10px] tracking-widest">||</span>
          </button>
        </div>
      </div>
    </figure>
  )
}

function BeforeMock() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#cfcfcf] text-[#111]" aria-hidden="true">
      <div className="absolute inset-y-0 left-0 flex w-[46%] flex-col overflow-hidden bg-[#e8e8e8] [font-family:Georgia,'Times_New_Roman',serif]">
        <div className="bg-[#003399] px-[7%] py-[6%] text-white">
          <div className="text-[0.62em] tracking-wide">WELCOME TO OUR WEBSITE</div>
          <div className="mt-1 text-[1.05em] leading-tight font-bold">HARBOR &amp; MAIN PLUMBING</div>
          <div className="mt-1 text-[0.58em]">Best viewed at 800×600</div>
        </div>
        <div className="flex flex-wrap gap-x-[0.6em] bg-[#000080] px-[7%] py-[0.45em] text-[0.62em] text-[#9cf] underline">
          <span>Home</span>
          <span>About</span>
          <span>Coupons</span>
          <span>Links</span>
        </div>
        <div className="m-[7%] border border-[#999] bg-[#fff8dc] p-[8%] text-[0.68em] leading-snug">
          <div className="font-bold text-[#c00]">CLICK HERE!!!</div>
          <p className="mt-2">Ask about our special this month.</p>
          <div className="mt-3 border border-[#666] bg-[#ddd] px-2 py-1 text-center">Enter site</div>
          <p className="mt-3 text-[#666]">You are visitor 000184</p>
        </div>
        <div className="mt-auto bg-[#003399] px-[7%] py-[0.55em] text-center text-[0.55em] text-white">
          Phone is in the yellow pages
        </div>
      </div>
      <div className="absolute inset-y-0 right-0 w-[54%] p-[6%] [font-family:Georgia,'Times_New_Roman',serif] text-[0.78em] leading-relaxed">
        <p className="font-bold text-[#c00]">We do all kinds of plumbing!!!!</p>
        <p className="mt-[0.6em]">
          Thank you for visiting. Please look around our pages and call the office if you can find the number.
        </p>
      </div>
    </div>
  )
}

function AfterMock() {
  return (
    <div className="absolute inset-0 flex overflow-hidden bg-[#F7F6F3] text-[#0A0A0B]" aria-hidden="true">
      <div className="flex w-[46%] flex-col justify-between border-r border-[#E5E5E3] bg-white p-[6%]">
        <div className="text-[0.68em] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">Services</div>
        <div className="space-y-[0.7em] text-[0.92em] leading-tight">
          {["Leaks and bursts", "Water heaters", "Slow drains"].map((item) => (
            <div key={item} className="border-b border-[#E5E5E3] pb-[0.7em]">
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="flex w-[54%] flex-col justify-between p-[7%]">
        <div>
          <div className="text-[0.68em] font-medium tracking-[0.16em] text-[#1E3A8A] uppercase">Harbor &amp; Main</div>
          <div className="mt-[0.45em] font-display text-[2em] leading-[1.02] tracking-[-0.03em]">
            On site the same day.
          </div>
        </div>
        <div className="rounded-full bg-[#0A0A0B] px-[0.8em] py-[0.7em] text-center text-[0.85em] font-medium text-white">
          (631) 555-0142
        </div>
      </div>
    </div>
  )
}
