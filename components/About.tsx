'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import Reveal from '@/components/Reveal'

const statement =
  'Gerçek bir ihtiyaçtan yola çıkıyorum, ölçülebilir bir hedef koyuyorum ve projeyi testi, belgesi ve ekran görüntüleriyle bitiriyorum. Flutter ile internetsiz çalışan mobil uygulamalar, .NET ve FastAPI ile eşzamanlılığa dayanıklı backend’ler, Python ile veri ve yapay zekâ araçları geliştiriyorum.'

// Words that get the accent color once lit
const highlight = new Set(['Flutter', '.NET', 'FastAPI', 'Python', 'bitiriyorum.'])

const facts = [
  { label: 'Üniversite', value: 'Balıkesir Üniversitesi' },
  { label: 'Bölüm', value: 'Bilgisayar Mühendisliği · 4. sınıf' },
  { label: 'Mezuniyet', value: '2027' },
  { label: 'Konum', value: 'Aydın, Türkiye' },
  { label: 'Diller', value: 'Türkçe · İngilizce B1 (Cambridge PET)' },
]

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span style={{ opacity, y }} className={`inline-block mr-[0.25em] ${highlight.has(word) ? 'text-sky' : ''}`}>
      {word}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  // Words light up one by one as the paragraph moves through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = statement.split(' ')

  return (
    <section id="hakkimda" className="relative py-28 sm:py-40 overflow-hidden">
      <div className="absolute -left-40 top-20 w-[480px] h-[480px] rounded-full bg-flutter/25 blur-[140px] -z-10" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky mb-8">Hakkımda</p>
        </Reveal>

        <p
          ref={ref}
          className="font-display font-bold leading-[1.15] tracking-tight text-[clamp(1.7rem,4vw,3.6rem)] max-w-6xl"
        >
          {words.map((word, i) => (
            <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>

        <dl className="mt-20 grid sm:grid-cols-2 lg:grid-cols-5 gap-px rounded-3xl overflow-hidden bg-white/10 border border-white/10">
          {facts.map(({ label, value }, i) => (
            <motion.div
              key={label}
              className="bg-night p-6 hover:bg-deep transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-mist">{label}</dt>
              <dd className="mt-2 font-semibold">{value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
