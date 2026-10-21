'use client'

import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'

/** Counts up from 0 to `to` the first time it scrolls into view. */
export default function Counter({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })

  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals).replace('.', ',') + suffix
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  )
}
