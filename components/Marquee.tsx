'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Two tech strips between the hero and the projects: they loop on their own and are also
// pushed sideways by the scroll, in opposite directions.
const rowA = ['Flutter', 'Dart', 'Riverpod', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker']
const rowB = ['Python', 'FastAPI', 'pandas', 'scikit-learn', 'Gemini', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase']

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items] // duplicated so the -50% loop is seamless
  return (
    <ul className="flex shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12 animate-marquee" style={reverse ? { animationDirection: 'reverse' } : undefined}>
      {loop.map((item, i) => (
        <li key={i} className="flex items-center gap-8 sm:gap-12 whitespace-nowrap text-[clamp(2.4rem,6vw,5.5rem)] leading-none">
          <span className={i % 2 ? 'font-serif italic' : 'font-display font-medium tracking-[-0.04em]'}>{item}</span>
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-accent shrink-0" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const xA = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const xB = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])

  return (
    <section ref={ref} data-tone="ink" aria-label="Kullandığım teknolojiler" className="py-16 sm:py-24 space-y-4 sm:space-y-6 overflow-hidden">
      <motion.div style={{ x: xA }} className="flex">
        <Row items={rowA} />
      </motion.div>
      <motion.div style={{ x: xB }} className="flex text-muted">
        <Row items={rowB} reverse />
      </motion.div>
    </section>
  )
}
