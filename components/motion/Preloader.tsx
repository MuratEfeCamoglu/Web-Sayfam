'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Total time the intro stays up; the hero waits for this (see INTRO_DELAY)
const DURATION = 1300

// The curtain is made of stacked tone bands that lift one after another — a preview of the palette
const bands = ['#3b54ff', '#d4ff3a', '#ff6a3d']

/** Counts 0 → 100, then lifts away in colored bands. */
export default function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / DURATION, 1)
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) frame = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 120)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="fixed inset-0 z-[100] pointer-events-none" exit={{ opacity: 1 }} transition={{ duration: 1.1 }} aria-hidden="true">
          {/* Bands underneath the main panel, revealed as it lifts */}
          {bands.map((color, i) => (
            <motion.div
              key={color}
              className="absolute inset-0"
              style={{ backgroundColor: color, zIndex: bands.length - i }}
              initial={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.08 * (i + 1) }}
            />
          ))}
          <motion.div
            className="absolute inset-0 z-10 bg-[#0e0e10] text-[#f2f0eb] flex flex-col justify-between p-6 sm:p-10"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d8d93]">
              <span>Murat Efe Çamoğlu</span>
              <span>Portfolyo · 2026</span>
            </div>
            <div className="flex items-end justify-between gap-6">
              <motion.p
                className="font-display font-medium tracking-tight leading-none text-[clamp(2.2rem,6vw,5rem)]"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Merhaba<span className="font-serif italic text-[#d4ff3a]">.</span>
              </motion.p>
              <span className="font-display font-medium tracking-tighter leading-none tabular-nums text-[clamp(4rem,14vw,12rem)]">
                {count}
              </span>
            </div>
            <div className="absolute left-0 bottom-0 h-px bg-[#d4ff3a]" style={{ width: `${count}%` }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const INTRO_DELAY = (DURATION + 500) / 1000
