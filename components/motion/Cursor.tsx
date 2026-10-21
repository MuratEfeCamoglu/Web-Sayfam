'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom cursor: a small dot that tracks exactly and a ring that trails with a spring.
 * Over links/buttons the ring grows; over elements with data-cursor="..." it shows that label.
 */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as HTMLElement
      const labelled = el.closest('[data-cursor]') as HTMLElement | null
      setLabel(labelled?.dataset.cursor ?? null)
      setHover(!!el.closest('a, button'))
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null

  const size = label ? 96 : hover ? 56 : 32

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <motion.div
        className="absolute top-0 left-0 rounded-full border border-sky/70 flex items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          backgroundColor: label ? 'rgba(19,185,253,1)' : 'rgba(19,185,253,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        {label && (
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-night">{label}</span>
        )}
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-snow"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: label ? 0 : 1 }}
      />
    </div>
  )
}
