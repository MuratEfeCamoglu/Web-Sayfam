'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { ArrowUp } from 'lucide-react'

/**
 * Floating "Back to Top" button with a ring that fills as the page is read.
 * Appears after scrolling down 600px.
 */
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
          className="fixed bottom-5 right-5 z-[65] w-14 h-14 rounded-full bg-deep/80 backdrop-blur border border-white/10 flex items-center justify-center hover:text-sky transition-colors"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
            <motion.circle cx="28" cy="28" r="26" fill="none" stroke="#13B9FD" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
