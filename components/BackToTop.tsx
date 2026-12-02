'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Floating "back to top" button with a ring that fills as the page is read. Appears after 600px. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 600))

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#hero"
          aria-label="Sayfanın başına dön"
          className="group fixed bottom-5 right-5 z-[65] w-12 h-12 rounded-full bg-fg text-bg grid place-items-center"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <svg className="absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
            <motion.circle cx="30" cy="30" r="28" fill="none" stroke="var(--accent)" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={17} className="group-hover:-translate-y-0.5 transition-transform" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
