'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom cursor: a white disc in difference blend mode, so it inverts whatever tone it is over.
 * Over links/buttons it swells; over elements with data-cursor="..." it becomes an accent badge with that label.
 */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [down, setDown] = useState(false)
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
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', press)
    window.addEventListener('mouseup', release)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', press)
      window.removeEventListener('mouseup', release)
    }
  }, [x, y])

  if (!enabled) return null

  const size = label ? 0 : hover ? 64 : 14

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-white mix-blend-difference"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size, scale: down ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      />
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-accent text-onaccent flex items-center justify-center"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: label ? 92 : 0, height: label ? 92 : 0, opacity: label ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        {label && <span className="font-mono text-[11px] font-semibold uppercase tracking-widest">{label}</span>}
      </motion.div>
    </div>
  )
}
