'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Total time the intro curtain stays up; the hero waits for this (see INTRO_DELAY)
const DURATION = 1300

/** Counts 0 → 100 over the name, then lifts away like a curtain. */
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
        <motion.div
          className="fixed inset-0 z-[100] bg-night flex flex-col justify-between p-6 sm:p-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.12em] text-mist">
            <span>Murat Efe Çamoğlu</span>
            <span>Portfolyo · 2026</span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <motion.p
              className="font-display font-extrabold text-snow leading-none text-[clamp(2.4rem,7vw,6rem)]"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Yükleniyor
            </motion.p>
            <span className="font-display font-extrabold text-sky leading-none tabular-nums text-[clamp(4rem,14vw,12rem)]">
              {count}
            </span>
          </div>
          <div className="absolute left-0 bottom-0 h-1 bg-sky" style={{ width: `${count}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const INTRO_DELAY = (DURATION + 500) / 1000
