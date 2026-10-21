'use client'

import { motion } from 'framer-motion'

/**
 * Reveals text letter by letter, each letter rising out of a clipped line.
 * Words stay unbroken so wrapping still happens between words.
 */
export default function SplitText({
  text,
  className = '',
  letterClassName = '',
  delay = 0,
  stagger = 0.035,
  inView = false,
}: {
  text: string
  className?: string
  letterClassName?: string // e.g. gradient text, which must be applied per letter
  delay?: number
  stagger?: number
  inView?: boolean // animate when scrolled into view instead of on mount
}) {
  const words = text.split(' ')
  let index = 0

  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: 'show' }

  return (
    <motion.span className={className} aria-label={text} {...trigger}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.22em] -mb-[0.22em]" aria-hidden="true">
          {word.split('').map((char) => {
            const i = index++
            return (
              <motion.span
                key={i}
                className={`inline-block ${letterClassName}`}
                variants={{
                  hidden: { y: '110%', rotate: 8 },
                  show: { y: '0%', rotate: 0 },
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
              >
                {char}
              </motion.span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  )
}
