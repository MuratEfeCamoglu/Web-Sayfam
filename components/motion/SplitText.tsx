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
  stagger = 0.03,
  inView = false,
}: {
  text: string
  className?: string
  letterClassName?: string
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
        <span key={w} className="inline-block whitespace-nowrap overflow-hidden align-bottom pt-[0.08em] -mt-[0.08em] pb-[0.2em] -mb-[0.2em]" aria-hidden="true">
          {word.split('').map((char) => {
            const i = index++
            return (
              <motion.span
                key={i}
                className={`inline-block ${letterClassName}`}
                variants={{ hidden: { y: '115%' }, show: { y: '0%' } }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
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
