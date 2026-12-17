"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BeforeAfterSlider } from "./before-after-slider";
import { showcaseEntries } from "@/lib/showcase";

export function RedesignShowcase() {
  const [active, setActive] = useState(0);
  const current = showcaseEntries[active];

  if (!current) return null;

  const phase = current.kind === "concept" ? "sample redesign concept" : "redesign";

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Redesign examples">
        {showcaseEntries.map((ex, i) => (
          <button
            key={ex.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
              i === active
                ? "bg-white text-black"
                : "bg-white/5 text-gray-300 ring-1 ring-white/10 hover:bg-white/10"
            }`}
          >
            {ex.tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <BeforeAfterSlider
            beforeSrc={current.before}
            afterSrc={current.after}
            beforeAlt={`${current.name} website before the ${phase}`}
            afterAlt={`${current.name} website after the ${phase}`}
          />

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div>
              <div className="text-lg font-bold">{current.name}</div>
              <div className="text-sm text-gray-400">
                Drag the handle to reveal the transformation
              </div>
            </div>
            {current.kind === "concept" ? (
              <div className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 ring-1 ring-white/15">
                Sample Redesign Concept
              </div>
            ) : current.result ? (
              <div className="rounded-full bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400 ring-1 ring-green-500/20">
                {current.result}
              </div>
            ) : null}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
