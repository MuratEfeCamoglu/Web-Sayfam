'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import Reveal from '@/components/Reveal'

const statement =
  'Gerçek bir ihtiyaçtan yola çıkıyorum, ölçülebilir bir hedef koyuyorum ve projeyi testi, belgesi ve ekran görüntüleriyle bitiriyorum. Flutter ile internetsiz çalışan mobil uygulamalar, .NET ve FastAPI ile eşzamanlılığa dayanıklı backend’ler, Python ile veri ve yapay zekâ araçları geliştiriyorum.'

// Words set in the italic serif + accent once lit
const highlight = new Set(['Flutter', '.NET', 'FastAPI', 'Python', 'bitiriyorum.'])

const facts = [
  { label: 'Üniversite', value: 'Balıkesir Üniversitesi' },
  { label: 'Bölüm', value: 'Bilgisayar Mühendisliği · 4. sınıf' },
  { label: 'Mezuniyet', value: '2027' },
  { label: 'Konum', value: 'Aydın, Türkiye' },
  { label: 'Diller', value: 'Türkçe · İngilizce B1 (Cambridge PET)' },
]

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  const accent = highlight.has(word)
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.24em] ${accent ? 'font-serif italic font-normal tracking-normal text-accent' : ''}`}
    >
      {word}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  // Words light up one by one as the paragraph moves through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = statement.split(' ')

  return (
    <section id="hakkimda" data-tone="blue" className="relative py-32 sm:py-48">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <Reveal>
          <p className="eyebrow mb-10">Hakkımda</p>
        </Reveal>

        <p ref={ref} className="font-display font-medium leading-[1.08] tracking-[-0.035em] text-[clamp(1.9rem,4.4vw,4.2rem)] max-w-[22ch] sm:max-w-none">
          {words.map((word, i) => (
            <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>

        <dl className="mt-24 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-line">
          {facts.map(({ label, value }, i) => (
            <motion.div
              key={label}
              className="py-6 pr-6 border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0 lg:pl-6 lg:first:pl-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</dt>
              <dd className="mt-2 font-medium">{value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
